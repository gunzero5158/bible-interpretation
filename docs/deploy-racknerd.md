# 微光圣言 · RackNerd 1GB VPS + Cloudflare 橙云部署指南

本指南针对 **RackNerd 1GB KVM VPS**（3 TB / 6 TB 月流量）+ **Cloudflare 橙云** 场景编写，已特别解决 **1GB 内存编译 OOM**、**SSE 流式输出防缓冲**、**防止恶意刷爆 Gemini API** 与 **海外合规托管** 四个核心问题。

---

## 一、 部署架构概览

```text
用户浏览器 ──HTTPS──▶ Cloudflare 橙云（缓存静态资源 + WAF /api/ 限流 + 隐藏源站 IP）
                            │
                            ▼ Origin Certificate (Full Strict)
                      RackNerd VPS (443)
                      Caddy / Nginx（flush_interval -1 / proxy_buffering off）
                            │
                            ▼ 127.0.0.1:5000
                  Node.js Standalone (systemd 常驻，内存 ~150MB)
                            │
                            ▼
                 Google Gemini API (gemini-3.5-flash-lite)
```

---

## 二、 在 RackNerd VPS 上初始化环境

SSH 登录你的 RackNerd VPS（推荐 Ubuntu 22.04 / 24.04 或 Debian 12）：

```bash
# 1. 拉取项目代码到 /opt/bible-interpretation
sudo mkdir -p /opt/bible-interpretation
sudo git clone https://github.com/gunzero5158/bible-interpretation.git /opt/bible-interpretation
cd /opt/bible-interpretation

# 2. 执行一键初始化（自动创建 2GB Swap + 安装 Node.js 22 LTS + Caddy + 配置防火墙）
sudo bash deploy/racknerd-setup.sh
```

> **为什么一定要 2GB Swap？**
> 1GB 内存运行生产服务（`~150MB`）非常宽裕，但执行 `next build` 编译打包时峰值内存可能突破 1GB。初始化脚本会自动创建并永久挂载 `/swapfile`（2GB），彻底避免编译被系统 Kill。

---

## 三、 配置环境变量与构建独立运行包

1. **创建 `.env.local`**（切勿提交到 Git）：

```bash
sudo tee /opt/bible-interpretation/.env.local > /dev/null <<'EOF'
AI_PROVIDER=gemini
GEMINI_API_KEY=你的Gemini密钥
GEMINI_MODEL=gemini-3.5-flash-lite

# 可选：OpenAI 兼容兜底
OPENAI_API_KEY=
OPENAI_BASE_URL=https://api.openai.com/v1
OPENAI_MODEL=gpt-4o-mini

# 可选：海外自愿支持渠道（留空则弹窗友好提示“整理中”）
NEXT_PUBLIC_BUY_ME_A_COFFEE_URL=
NEXT_PUBLIC_KOFI_URL=
NEXT_PUBLIC_PAYPAL_URL=
EOF
```

2. **安装依赖并构建 Standalone 轻量化产物**：

```bash
cd /opt/bible-interpretation
sudo npm ci --no-audit --no-fund
sudo NEXT_STANDALONE=1 npm run build

# Standalone 模式需手动把 static 与 public 拷入运行目录
sudo cp -r .next/static .next/standalone/.next/
sudo cp -r public .next/standalone/
sudo chown -R www-data:www-data /opt/bible-interpretation
```

---

## 四、 配置 systemd 常驻与健康检查

```bash
sudo cp /opt/bible-interpretation/deploy/bible-interpretation.service /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable --now bible-interpretation

# 检查服务状态与健康检查端点
sudo systemctl status bible-interpretation --no-pager
curl -s http://127.0.0.1:5000/api/health
```

期望返回类似：
```json
{"status":"ok","service":"light-of-the-word","provider":"gemini","model":"gemini-3.5-flash-lite","timestamp":"..."}
```

---

## 五、 配置 Cloudflare 橙云（关键 4 步）

### 1. DNS 解析开启橙云
- 在 Cloudflare DNS 添加 `A` 记录（`@` 与 `www` 指向你的 RackNerd VPS 公网 IP），确保云朵图标为 **橙色（Proxied）**。

### 2. 配置 SSL/TLS 为 `Full (Strict)` + Origin Certificate
- 进入 Cloudflare 控制台 → **SSL/TLS** → **Overview**：选择 **Full (Strict)**。
- 进入 **SSL/TLS** → **Origin Server** → **Create Certificate**（默认 15 年有效期），保存公钥和私钥到 VPS：
  ```bash
  sudo mkdir -p /etc/caddy/certs
  # 分别把 Certificate 贴入 /etc/caddy/certs/origin.pem，Private Key 贴入 /etc/caddy/certs/origin.key
  sudo chmod 600 /etc/caddy/certs/origin.key
  ```
- 应用 `Caddyfile` 并重载（将 `your-domain.com` 换成你的域名）：
  ```bash
  sudo cp /opt/bible-interpretation/deploy/Caddyfile.example /etc/caddy/Caddyfile
  sudo sed -i 's/your-domain.com/你的域名/g' /etc/caddy/Caddyfile
  sudo systemctl reload caddy
  ```
  *(如习惯使用 Nginx，可参考 [nginx.conf.example](../deploy/nginx.conf.example)，已预设 `proxy_buffering off` 保证 SSE 逐字吐字。)*

### 3. 设置缓存规则（千万别缓存 `/api/*`）
- 进入 Cloudflare → **Caching** → **Cache Rules**，创建两条轻量规则：
  - **Rule 1（绕过接口缓存）**：`URI Path` `starts with` `/api/` → **Eligible for cache: Bypass cache**。
  - **Rule 2（缓存 Next 静态资源，省源站流量）**：`URI Path` `starts with` `/_next/static/` → **Eligible for cache**。

### 4. 配置 WAF 限流（保护你的 Gemini 额度，必配）
免费站点最怕恶意脚本狂刷 AI 接口，在 Cloudflare 免费版即可配 1 条 **Rate limiting rule**（**Security** → **WAF** → **Rate limiting rules**）：
- **Rule name**: `Protect AI API`
- **If incoming requests match**: `(http.request.uri.path starts_with "/api/interpret" or http.request.uri.path starts_with "/api/counsel" or http.request.uri.path starts_with "/api/daily-verse")`
- **Characteristics**: `IP`
- **Requests**: `15` requests per `1 minute`（或根据自己流量调整为 `10` 次/分钟）
- **Action**: `Block`（持续 1 分钟）
- 顺手在 **Security** → **Bots** 打开 **Bot Fight Mode**。

---

## 六、 日常更新发布命令

以后本地改完推上 GitHub 后，登录 VPS 执行以下几行即可无缝更新：

```bash
cd /opt/bible-interpretation
sudo git pull --ff-only
sudo npm ci --no-audit --no-fund
sudo NEXT_STANDALONE=1 npm run build
sudo cp -r .next/static .next/standalone/.next/
sudo cp -r public .next/standalone/
sudo chown -R www-data:www-data /opt/bible-interpretation
sudo systemctl restart bible-interpretation
curl -s http://127.0.0.1:5000/api/health
```

## 七、 常见排障

- **网页流式回复半天才整段蹦出来**：检查反代是否开启缓冲——Caddy 需保留 `flush_interval -1`，Nginx 需在 `/api/` 段保留 `proxy_buffering off`。
- **更新了 `.env.local` 中的 `NEXT_PUBLIC_*` 支持链接没生效**：注意 `NEXT_PUBLIC_*` 属于编译期变量，修改支持链接后需要重新执行一次 `NEXT_STANDALONE=1 npm run build` 并拷贝静态资源、重启服务；修改 `GEMINI_API_KEY` 则只需 `sudo systemctl restart bible-interpretation`。
- **查看实时日志**：`sudo journalctl -u bible-interpretation -f`。
