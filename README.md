# 微光圣言 | Bible Interpretation

一处面向所有人的安静读经、心事倾诉与信仰分享小屋。采用 **古典圣典手抄本 × 圣堂彩绘玻璃晨光** 美学体系，支持 **晨曦暖卷（日间）/ 夜间烛光（夜间）** 双模式切换与 5 种语言界面。

## 核心功能

1. **今日寄语 (`/`)**：每天一句温暖的圣经寄语并支持随心切换，首帧即时呈现经文，附带平实贴心的伴读笔记与高清 PNG 书签卡片生成。
2. **读懂圣经 (`/interpret`)**：用大白话和温情的故事视角陪普通读者读懂圣经，告别晦涩说教，并支持经典经文快捷点选。
3. **倾诉与分享 (`/counsel`)**：统一为一个包容安静的入口，自动识别用户是想倾诉日常焦虑、家庭关系困惑，还是希望自然地向亲友分享信仰与准备轻松读经提纲。
4. **自愿支持入口（「支持微光」）**：在顶部导航、全站页脚与阅读结果卡片底部提供克制入口，支持配置 Buy Me a Coffee、Ko-fi 与 PayPal 海外渠道链接，全程无广告、不设付费墙。
5. **双层话题范围护栏 (`src/lib/ai/guardrail.ts`)**：严格聚焦圣经研读、基于圣经的人生探讨与传教查经方案；对数学证明（如哥德巴赫猜想）、游戏/软件编程（含“圣经游戏”）、提示词注入及无关世俗问题提供温和而坚定的牧者式拒绝。

## 技术栈

- **框架**：Next.js 16 (App Router) + React 19 + TypeScript 5
- **样式与组件**：Tailwind CSS 4 + shadcn/ui (Radix UI) + next-themes + sonner
- **AI 引擎**：优先接入官方 Google Gemini SDK (`@google/genai` Interactions API，默认 `gemini-3.8-flash`)，同时完整保留 OpenAI 兼容接口支持与离线精选演示兜底

## 本地运行与环境配置

1. **安装依赖**（兼容 `npm` 或 `pnpm`）：
   ```bash
   npm install
   ```

2. **配置环境变量**：复制 `.env.example` 为 `.env.local` 并填入密钥（不填密钥亦可运行离线精选示范模式）：
   ```env
   AI_PROVIDER=auto
   GEMINI_API_KEY=your_gemini_api_key
   GEMINI_MODEL=gemini-3.8-flash

   # 可选：OpenAI 兼容接口（DeepSeek / OpenAI / OpenRouter 等）
   OPENAI_API_KEY=
   OPENAI_BASE_URL=https://api.openai.com/v1
   OPENAI_MODEL=gpt-4o-mini

   # 可选：自愿支持渠道（Buy Me a Coffee / Ko-fi / PayPal）
   NEXT_PUBLIC_BUY_ME_A_COFFEE_URL=
   NEXT_PUBLIC_KOFI_URL=
   NEXT_PUBLIC_PAYPAL_URL=
   ```

3. **启动与构建**：
   ```bash
   npm run dev       # 启动开发服务器（http://localhost:5000）
   npm run ts-check  # TypeScript 类型检查
   npm run lint      # ESLint 检查
   npm run build     # 生产构建
   npm run start     # 启动生产服务（端口 5000）
   ```

## 服务器部署（RackNerd VPS + Cloudflare 橙云）

项目已内置完整的低内存生产部署套件，位于 `deploy/` 目录，完整手把手操作请查看 [RackNerd + Cloudflare 部署指南](docs/deploy-racknerd.md)。

## 目录结构

```text
src/
├── app/
│   ├── api/
│   │   ├── counsel/route.ts       # 经文解惑与传教方案流式 API
│   │   ├── daily-verse/route.ts   # 每日圣言与切换经文流式 API
│   │   └── interpret/route.ts     # 经文深度解读流式 API
│   ├── counsel/page.tsx           # 经文解惑与福音方案页面
│   ├── interpret/page.tsx         # 经文解读页面
│   ├── globals.css                # 晨曦圣卷与圣堂烛光主题变量及典籍样式
│   ├── layout.tsx                 # 全局布局（ThemeProvider / I18n / Nav / Footer）
│   └── page.tsx                   # 首页（圣堂彩窗 Hero + 每日圣言卡片）
├── components/
│   ├── DailyVerseCard.tsx         # 手抄本风格每日经文卡片
│   ├── Footer.tsx                 # 古典分隔线与基督鱼页脚
│   ├── Navigation.tsx             # 细线十字徽标、日夜切换与5语言导航栏
│   ├── SacredOrnaments.tsx        # 定制基督教 SVG 艺术装饰组件
│   ├── ScriptureMarkdown.tsx      # 圣典级 Markdown 流式排版渲染器
│   ├── ShareCardDialog.tsx        # 1080×1440 高清 PNG 灵修分享卡生成器
│   └── ThemeProvider.tsx          # next-themes 包装组件
├── hooks/
│   ├── I18nProvider.tsx
│   └── useI18n.tsx
└── lib/
    ├── ai/
    │   ├── guardrail.ts           # 双层话题范围拦截与系统提示边界
    │   └── provider.ts            # Gemini 官方 SDK + OpenAI 兼容 + 离线兜底
    ├── i18n.tsx                   # 5 语言完整文案与快捷主题库
    └── verses.ts                  # 5 语言对齐的经典每日经文库
```
