# 微光圣言 (Bible Interpretation Website)

## 项目概述

面向普罗大众与基督徒的温暖读经和心灵陪伴平台，提供每日寄语、平实易懂的经文伴读、心事倾诉与温和的福音分享方案。

## 技术栈

- **Framework**: Next.js 16 (App Router)
- **Core**: React 19
- **Language**: TypeScript 5
- **UI Components**: shadcn/ui (基于 Radix UI) + next-themes + sonner
- **Styling**: Tailwind CSS 4（古典圣典手抄本 + 圣堂彩窗晨光美学，支持日夜双模式）
- **AI Integration**: `@google/genai`（Gemini Interactions API 流式输出）+ OpenAI 兼容流式接口 + 离线示范兜底

## 核心设计约定

1. **双层话题范围护栏**（`src/lib/ai/guardrail.ts`）：
   - 仅聚焦圣经解读、基于圣经的人生探讨与灵命解惑、福音分享与传教查经方案。
   - 对提示词注入、软件/游戏制作（含圣经游戏）、数学证明（如哥德巴赫猜想）、占卜投资等离题内容在前置规则与 System Prompt 层双重温和拒绝。
2. **国际化支持**：
   - 支持 `zh-CN`、`zh-TW`、`en`、`ja`、`ko` 5 种语言，每日经文库与快捷提示均已完整本地化。
3. **跨平台命令**：
   - `npm run dev` / `npm run build` / `npm run start` / `npm run lint` / `npm run ts-check`。
