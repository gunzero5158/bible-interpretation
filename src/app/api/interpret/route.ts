import { NextRequest, NextResponse } from "next/server";
import { LLMClient, Config, HeaderUtils } from "coze-coding-dev-sdk";

const languagePrompts: Record<string, string> = {
  'zh-CN': '请用简体中文回复。',
  'zh-TW': '請用繁體中文回覆。',
  'en': 'Please respond in English.',
  'ja': '日本語でお答えください。',
  'ko': '한국어로 답변해 주세요.',
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { verse, lang } = body;

    if (!verse || typeof verse !== 'string') {
      return NextResponse.json(
        { error: 'Verse is required' },
        { status: 400 }
      );
    }

    const customHeaders = HeaderUtils.extractForwardHeaders(request.headers);
    const config = new Config();
    const client = new LLMClient(config, customHeaders);

    const langCode = lang || 'zh-CN';
    const langPrompt = languagePrompts[langCode] || languagePrompts['zh-CN'];

    const systemPrompt = `你是一位资深的圣经学者和基督教神学专家。你需要为信徒提供圣经经文的深入解读。${langPrompt}

请注意：
1. 解读要深入但易于理解，适合普通信徒阅读
2. 提供经文的原文背景、历史背景和属灵意义
3. 结合当代生活实际应用，给予属灵指导
4. 体现基督教的慈爱、盼望和安慰的价值观
5. 解读要全面，包括字面意义和属灵意义
6. 字数控制在300-500字左右`;

    const userPrompt = `请解读以下这段圣经经文：

经文：${verse}

请提供：
1. 经文的基本理解（字面意义）
2. 原文背景和历史背景
3. 属灵意义和神学内涵
4. 对当代信徒的实践指导
5. 相关的其他圣经教导（如有）`;

    const messages = [
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt },
    ];

    const stream = client.stream(messages, {
      temperature: 0.8,
      model: "doubao-seed-2-0-lite-260215"
    });

    const encoder = new TextEncoder();
    const readable = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of stream) {
            if (chunk.content) {
              controller.enqueue(encoder.encode(`data: ${JSON.stringify({ content: chunk.content })}\n\n`));
            }
          }
          controller.enqueue(encoder.encode(`data: ${JSON.stringify({ done: true })}\n\n`));
        } catch (error) {
          controller.error(error);
        } finally {
          controller.close();
        }
      }
    });

    return new Response(readable, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    });
  } catch (error) {
    console.error('Interpret API error:', error);
    return NextResponse.json(
      { error: 'Failed to interpret verse' },
      { status: 500 }
    );
  }
}
