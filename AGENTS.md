# 圣经解读网站 (Bible Interpretation Website)

## 项目概述

为基督徒打造的圣经学习平台，提供每日经文推荐、经文解读和经文解惑服务。

## 技术栈

- **Framework**: Next.js 16 (App Router)
- **Core**: React 19
- **Language**: TypeScript 5
- **UI Components**: shadcn/ui (基于 Radix UI)
- **Styling**: Tailwind CSS 4
- **AI Integration**: coze-coding-dev-sdk (LLM 流式输出)

## 主要功能

### 1. 每日经文推荐
- 每天自动刷新一条精选经文
- AI 深度解读
- 流式输出展示

### 2. 经文解读
- 用户输入圣经经文
- AI 提供深度解读
- 支持复制和分享

### 3. 经文解惑
- 用户描述困惑或问题
- AI 从圣经中寻找答案
- 温暖、安慰的回应风格

## 国际化支持

支持 5 种语言自动切换：
- 简体中文 (zh-CN)
- 繁体中文 (zh-TW)
- 英语 (en)
- 日语 (ja)
- 韩语 (ko)

## 目录结构

```
src/
├── app/
│   ├── api/
│   │   ├── daily-verse/     # 每日经文 API
│   │   ├── interpret/        # 经文解读 API
│   │   └── counsel/          # 经文解惑 API
│   ├── counsel/              # 经文解惑页面
│   ├── interpret/            # 经文解读页面
│   ├── globals.css           # 全局样式
│   ├── layout.tsx            # 根布局
│   └── page.tsx              # 首页
├── components/
│   ├── Footer.tsx            # 页脚组件
│   ├── Navigation.tsx        # 导航组件
│   ├── DailyVerseCard.tsx    # 每日经文卡片
│   └── ui/                   # shadcn/ui 组件库
├── hooks/
│   ├── useI18n.tsx           # 国际化 hook
│   └── I18nProvider.tsx      # 国际化 Provider
└── lib/
    ├── i18n.tsx              # 翻译文本
    └── utils.ts              # 工具函数
```

## 开发命令

```bash
pnpm install     # 安装依赖
pnpm dev         # 开发环境 (端口 5000)
pnpm build       # 构建生产版本
pnpm start       # 启动生产服务
```

## 环境变量

项目使用以下环境变量（已内置于沙箱）：
- `COZE_PROJECT_ENV`: 开发/生产环境
- `DEPLOY_RUN_PORT`: 服务端口 (5000)
- `COZE_PROJECT_DOMAIN_DEFAULT`: 公网域名

## 设计风格

采用温暖的琥珀色调，符合基督教传统美学：
- 主色调: Amber/Gold (象征神圣与光明)
- 衬线字体用于经文展示
- 简洁、庄重、充满盼望的视觉风格
