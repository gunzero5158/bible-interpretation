# 圣经解读网站优化与「微光圣言」升级总结（v0.3.0）

## 一、 基督教美学与日夜双模式（方案 A + B 融合）

1. **色彩、字体与 Banner 明暗联动**（`src/app/globals.css`）
   - **日间「晨曦暖卷」（Light）**：羊皮纸象牙米白底色（`#f8f4eb`）、温润晨曦暖金顶部 Banner（`#f3ead7` 搭彩窗淡光晕）、胡桃墨褐正文（`#241b14`）、圣殿古铜金主色（`#94641d`）与礼仪朱砂红点缀（`#853131`）。
   - **夜间「夜间烛光」（Dark）**：圣殿夜蓝黑底色（`#0e131e`）、深邃圣堂夜蓝 Banner（`#0b1220` 搭柔金烛光）、烛光象牙白正文（`#f2ece0`）与柔金主色（`#d6ab56`）。
   - **典籍字体**：引入 `Cormorant Garamond`（展示衬线）、`Noto Serif SC`（正文衬线）与 `Plus Jakarta Sans`（UI 标签），并实现 `.manuscript-frame` 双线金框与 `.scripture-dropcap` 首字下沉。

2. **面向普罗大众的温暖文案重塑**
   - 确立站名 **「微光圣言」**，将全站 5 种语言文案、每日伴读提示、解经/倾诉/分享按钮、以及护栏拒绝语从严肃生硬的“神学院告示风”全面改写为平实、亲切、无说教压力的友人陪伴口吻，并将护栏提醒图标由警报盾牌替换为温和的羽毛图标。

2. **定制基督教 SVG 艺术装饰与分享能力**
   - `src/components/SacredOrnaments.tsx`：提供细线光芒十字圣徽 `SacredCrossEmblem`、12 瓣玫瑰窗水印 `RoseWindowBackdrop`、圣典分隔饰带 `GothicArchDivider`、手抄本四角金饰 `ManuscriptCorners`、基督鱼尾记 `IchthysMark`。
   - `src/components/ShareCardDialog.tsx`：基于 HTML5 Canvas 原生绘制 1080×1440 高清 PNG 灵修分享卡片，支持“晨曦羊皮纸”与“圣堂夜蓝金”双样式切换、图片下载与文本复制。
   - `src/components/ScriptureMarkdown.tsx`：流式友好的圣典 Markdown 渲染器，优雅呈现标题、列表与经文竖线引文框。

## 二、 AI 双引擎与严格范围护栏

1. **Gemini 官方为主 + OpenAI 兼容 + 离线兜底**（`src/lib/ai/provider.ts`）
   - 接入官方 `@google/genai` SDK 的 `interactions.create({ stream: true, store: false })`，默认使用 `gemini-3.8-flash`，支持通过 `.env.local` 自由切换或配置兼容 OpenAI `/chat/completions` 接口的任意模型；未配置密钥时自动流式输出多语言精选示范内容。
2. **双层话题范围限制**（`src/lib/ai/guardrail.ts`）
   - **第一层（规则预检）**：精准识别并温和拒绝提示词注入、软件/游戏制作（含“做个圣经游戏”等）、纯数学证明（如“证明哥德巴赫猜想”）以及占卜/股票投资等离题请求，同时避免误杀程序员或游戏从业者基于信仰的真实生活困惑。
   - **第二层（System Prompt 边界）**：所有用户输入型接口均注入严格领域边界，要求拒绝离题提问时不给出任何部分解题步骤或代码。

## 三、 功能完善与工程修复

- **跨平台化与依赖瘦身**：移除 `coze-coding-dev-sdk`、`aws-sdk`、`supabase`、`drizzle-orm`、`recharts`、`react-dev-inspector` 与 Linux 专用 `bash ./scripts/*.sh` 调用，改为 Windows/Linux 通用 `next dev/build/start -p 5000`；移除 `preinstall` 强锁，支持 `npm` 与 `pnpm`。
- **结构与首帧体验修复**：修复 `I18nProvider.tsx` / `useI18n.tsx` 导入路径，将 `Navigation` 与 `Footer` 提升至 `layout.tsx` 统一管理（遵守 ESLint 禁用 `<head>` 规则）；`daily-verse` API 首帧即推送经文与主题徽章，支持换一节经文与一键跳转深度解读。
- **5 语言对齐**：建立 `src/lib/verses.ts` 多语言公版经典经文库，修正 `src/lib/i18n.tsx` 和 `counsel` 接口中日文/韩文原本混杂的错字，并实现全站界面文案 100% 国际化。

## 四、 「倾诉与分享」合一与海外三渠道「支持微光」（v0.3.0）

- **合并 `/counsel` 双按钮**：移除「说说心里话 / 把温暖传出去」切换栏，保留统一输入框与 4 条混合快捷示例；`/api/counsel` 升级为自适应情景陪伴，自动识别情绪倾诉与福音分享场景。
- **三处克制支持入口**：通过 `src/components/SupportDialog.tsx` 与 `src/lib/support.ts`，在顶部导航、全站页脚卡片与结果页底部提供柔和「支持微光」入口，集成 **Buy Me a Coffee / Ko-fi / PayPal**（由 `NEXT_PUBLIC_*` 环境变量配置，未配置时友好提示而不产生死链）。

## 五、 更名「微光圣言」与 RackNerd 1GB VPS + Cloudflare 橙云部署准备（v0.4.0）

- **品牌更名**：将 5 种语言品牌名称统一调整为 `微光圣言`（繁：`微光聖言`、英：`Light of the Word`、日：`微光聖言`、韩：`작은 빛의 말씀`），突出「以微光传递神之圣言」的谦卑与敬虔。
- **低内存生产适配**：`next.config.ts` 支持 `NEXT_STANDALONE=1` 独立构建，3 个 SSE 接口统一添加 `X-Accel-Buffering: no` 防止 Nginx 缓冲流式输出，并新增 `/api/health` 健康检查端点。
- **部署套件与文档**：新增 `deploy/racknerd-setup.sh`（自动配 2GB Swap + Node 22 + Caddy）、`deploy/bible-interpretation.service`、`deploy/Caddyfile.example`、`deploy/nginx.conf.example` 及详细指南 `docs/deploy-racknerd.md`。
