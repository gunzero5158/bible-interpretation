#!/usr/bin/env bash
set -Eeuo pipefail

# RackNerd 1GB KVM VPS initialization script (Ubuntu 22.04/24.04 or Debian 12)
# Usage: sudo bash deploy/racknerd-setup.sh

APP_DIR="/opt/bible-interpretation"
SWAP_SIZE="2G"

if [[ "$(id -u)" -ne 0 ]]; then
  echo "请使用 root 或 sudo 运行此脚本: sudo bash deploy/racknerd-setup.sh"
  exit 1
fi

echo "=== 1/5 更新系统基础软件 ==="
apt-get update -y
apt-get install -y curl git ca-certificates gnupg ufw

echo "=== 2/5 检查并配置 ${SWAP_SIZE} Swap（防止 1GB 内存构建 OOM）==="
if ! swapon --show | grep -q "/swapfile"; then
  if [[ ! -f /swapfile ]]; then
    fallocate -l "${SWAP_SIZE}" /swapfile || dd if=/dev/zero of=/swapfile bs=1M count=2048
    chmod 600 /swapfile
    mkswap /swapfile
  fi
  swapon /swapfile
  if ! grep -q "^/swapfile " /etc/fstab; then
    echo "/swapfile none swap sw 0 0" >> /etc/fstab
  fi
  sysctl -w vm.swappiness=10
  if ! grep -q "^vm.swappiness=" /etc/sysctl.conf; then
    echo "vm.swappiness=10" >> /etc/sysctl.conf
  fi
  echo "已启用 ${SWAP_SIZE} Swap。"
else
  echo "检测到已有 Swap，跳过创建。"
fi

echo "=== 3/5 安装 Node.js 22 LTS ==="
if ! command -v node >/dev/null 2>&1 || [[ "$(node -v | sed 's/v//' | cut -d. -f1)" -lt 20 ]]; then
  curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
  apt-get install -y nodejs
fi
echo "Node 版本: $(node -v), npm 版本: $(npm -v)"

echo "=== 4/5 安装 Caddy 反向代理（默认推荐，对 SSE 流式输出天然友好）==="
# 如更习惯使用 Nginx，可跳过或卸载 Caddy 并改用 deploy/nginx.conf.example
if ! command -v caddy >/dev/null 2>&1; then
  apt-get install -y debian-keyring debian-archive-keyring apt-transport-https
  curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/gpg.key' | gpg --dearmor -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
  curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt' | tee /etc/apt/sources.list.d/caddy-stable.list >/dev/null
  apt-get update -y
  apt-get install -y caddy
fi

echo "=== 5/5 配置防火墙与运行目录 ==="
mkdir -p "${APP_DIR}"
chown -R www-data:www-data "${APP_DIR}"

ufw allow OpenSSH
ufw allow 80/tcp
ufw allow 443/tcp
ufw --force enable

echo "初始化完成！请继续按 docs/deploy-racknerd.md 拉取代码并构建。"
