import { NextRequest, NextResponse } from 'next/server';
import type { Language } from '@/lib/i18n';
import {
  evaluateTopicGuardrail,
  getScopeBoundarySystemPrompt,
} from '@/lib/ai/guardrail';
import {
  resolveAIProvider,
  streamAIResponse,
  streamFallbackText,
} from '@/lib/ai/provider';
import { getCorsHeaders, handleCorsPreflight } from '@/lib/cors';

export async function OPTIONS(request: NextRequest) {
  return handleCorsPreflight(request);
}

const languagePrompts: Record<Language, string> = {
  'zh-CN': '请用温和、通俗易懂、像贴心同伴一样聊天的简体中文回复。',
  'zh-TW': '請用溫和、通俗易懂、像貼心同伴一樣聊天的繁體中文回覆。',
  en: 'Please respond in warm, plain, easy-to-follow English.',
  ja: '優しくわかりやすい、親しい友人のような日本語でお答えください。',
  ko: '따뜻하고 이해하기 쉬운 다정한 한국어로 답변해 주세요.',
};

function normalizeLanguage(raw: unknown): Language {
  if (raw === 'zh-TW' || raw === 'en' || raw === 'ja' || raw === 'ko') {
    return raw;
  }
  return 'zh-CN';
}

function buildDemoInterpretation(verse: string, lang: Language): string {
  const templates: Record<Language, string> = {
    'zh-CN': `### 1. 这句话用大白话来说
读到 **「${verse}」** 时，其实最核心想告诉我们的是：人并不需要自己扛下所有的重担和完美，因为神先一步向人伸出了接纳、体恤与不放弃的手。

### 2. 当时写下这句话的故事
圣经的每一段话，都不是飘在空中的大道理，而是写在普通人真实的欢笑、眼泪、漂泊与盼望里的。了解它前后文发生的故事，你会发现神贴近的正是普通人的日常。

### 3. 放在今天，能给我们什么安慰
无论你此刻正因为工作、家庭还是未来的不确定感到心累，这句经文都在轻轻提醒你：你不必孤军奋战，你的疲惫和心事是被看见、被珍视的。

### 4. 带进今天生活的小小陪伴
- **给自己几分钟安静**：把心里最乱的一件事在心底说出来，允许自己先松一口气。
- **把温柔分给身边人**：今天对家人、同事或自己少一点苛责，多一点耐心与善意。

> 悄悄提示：现在展示的是离线伴读示范；在本地配置好 \`GEMINI_API_KEY\` 或 \`OPENAI_API_KEY\` 后，就能为你逐节细细讲透任意一段经文啦。`,
    'zh-TW': `### 1. 這句話用白話來說
讀到 **「${verse}」** 時，最核心想告訴我們的是：人並不需要靠自己硬扛下所有重擔，因為神先一步向人伸出了接納與體恤的手。

### 2. 當時寫下這句話的故事
聖經的每一段話，都是寫在真實的歡笑、眼淚、漂泊與盼望裡的。連著前後文一起讀，會發現神貼近的正是普通人的日常。

### 3. 放在今天，能給我們什麼安慰
無論你此刻正因工作、家庭或未來感到心累，這句經文都在輕輕提醒你：你不必孤軍奮戰，你的疲憊是被看見的。

### 4. 帶進今天生活的小小陪伴
- **給自己幾分鐘安靜**：允許自己先鬆一口氣。
- **把溫柔分給身邊人**：對自己和身邊的人少一點苛責，多一點耐心。

> 悄悄提示：現在展示的是離線伴讀示範；配置好 \`GEMINI_API_KEY\` 或 \`OPENAI_API_KEY\` 後，就能為你逐節細細講透任意一段經文啦。`,
    en: `### 1. What This Passage Means in Plain Words
At the heart of **"${verse}"** is a deeply reassuring message: you do not have to carry life alone or earn love by being perfect—God reaches out first with patience and grace.

### 2. The Human Story Behind It
Scripture was written inside real human stories of tears, waiting, hope, and ordinary life. Reading the lines right before and after this verse helps its warmth come alive.

### 3. Why It Matters When Life Feels Heavy
Whether you are carrying stress at work, strain at home, or quiet uncertainty about tomorrow, these words gently remind you that you are seen and cared for.

### 4. One Gentle Takeaway for Today
- **Take a quiet breath**: Bring one heavy thought into a brief, honest moment of stillness today.
- **Pass the kindness on**: Offer a little extra patience to yourself and someone you cross paths with.

> Note: Showing a curated offline sample for now. Add \`GEMINI_API_KEY\` or \`OPENAI_API_KEY\` anytime for live verse-by-verse reading.`,
    ja: `### 1. やさしい言葉でいうと
**「${verse}」** が伝えている一番大切なことは、「一人で抱え込まなくていい、神がまずあなたを受け入れておられる」という温かな約束です。

### 2. 言葉が生まれた背景
聖書の言葉はどれも、普通の人々の涙や迷い、日常の歩みの中で語られたものです。前後の文脈とあわせて読むと、その優しさがいっそう伝わってきます。

### 3. 今の暮らしへの慰め
仕事や家族、先が見えない不安で心が疲れているときも、この言葉は「あなたは一人ではない」と静かに語りかけてくれます。

### 4. 今日からできる小さな一歩
- **深呼吸の時間を少しだけ**：気になっていることを心の中でそっと手放してみましょう。
- **身近な人への優しさをひとつ**：自分にも周りの人にも、今日少しだけ温かい言葉を選んでみましょう。

> ※ 現在はオフラインのサンプル表示です。\`GEMINI_API_KEY\` または \`OPENAI_API_KEY\` を設定すると、どの箇所も詳しくお話しできます。`,
    ko: `### 1. 쉬운 말로 풀어 보면
**"${verse}"** 말씀이 전하려는 가장 따뜻한 핵심은, 우리가 혼자 모든 짐을 짊어지고 완벽하려 애쓰지 않아도 하나님께서 먼저 손을 내밀어 안아 주신다는 사실입니다.

### 2. 이 말씀 뒤에 담긴 이야기
성경의 구절들은 공허한 이론이 아니라 평범한 사람들의 눈물과 기다림, 일상의 삶 속에서 태어났습니다. 앞뒤 흐름과 함께 읽으면 그 온기가 훨씬 가까이 느껴집니다.

### 3. 오늘 지친 우리에게 건네는 위로
일이나 관계, 앞날에 대한 걱정으로 마음이 무거울 때, 이 말씀은 당신의 수고와 마음을 주님이 다 알고 계신다고 조용히 일러 줍니다.

### 4. 오늘 삶에 담아 보는 작은 온기
- **잠시 숨 고르기**: 마음을 누르는 생각 하나를 조용히 내려놓는 5분을 가져 보세요.
- **따뜻한 말 건네기**: 오늘 나 자신과 곁에 있는 사람에게 조금 더 너그러운 마음을 건네 보세요.

> 참고: 지금은 오프라인 예시를 보여드리고 있어요. \`GEMINI_API_KEY\` 또는 \`OPENAI_API_KEY\`를 연결하면 원하시는 구절을 실시간으로 함께 풀어 드립니다.`,
  };
  return templates[lang];
}

export async function POST(request: NextRequest) {
  const corsHeaders = getCorsHeaders(request);
  try {
    const body = await request.json();
    const verse = typeof body?.verse === 'string' ? body.verse.trim() : '';
    const lang = normalizeLanguage(body?.lang);

    if (!verse) {
      return NextResponse.json(
        { error: 'Verse is required' },
        { status: 400, headers: corsHeaders }
      );
    }

    if (verse.length > 1200) {
      return NextResponse.json(
        { error: 'Input exceeds maximum length of 1200 characters' },
        { status: 400, headers: corsHeaders }
      );
    }

    const guardrail = evaluateTopicGuardrail(verse, 'interpret', lang);
    const encoder = new TextEncoder();

    if (!guardrail.allowed && guardrail.message) {
      const readable = new ReadableStream({
        async start(controller) {
          controller.enqueue(
            encoder.encode(
              `data: ${JSON.stringify({
                refused: true,
                category: guardrail.category,
                content: guardrail.message,
              })}\n\n`
            )
          );
          controller.enqueue(encoder.encode(`data: ${JSON.stringify({ done: true })}\n\n`));
          controller.close();
        },
      });

      return new Response(readable, {
        headers: {
          ...corsHeaders,
          'Content-Type': 'text/event-stream; charset=utf-8',
          'Cache-Control': 'no-cache, no-transform',
          Connection: 'keep-alive',
          'X-Accel-Buffering': 'no',
        },
      });
    }

    const resolved = resolveAIProvider();
    const boundaryPrompt = getScopeBoundarySystemPrompt(lang, 'interpret');

    const systemPrompt = `${boundaryPrompt}

You are a warm, approachable Bible study companion speaking to everyday people (including curious newcomers with little church background). ${languagePrompts[lang]}

Guidelines:
1. Explain Scripture faithfully yet in plain, heartfelt everyday language—avoid dry academic jargon or lecturing.
2. Cover: what the passage means in plain words, the relatable story/historical context behind it, its comforting heart message, gentle everyday takeaways, and 1-2 related verses.
3. Format cleanly with single-level "### " Markdown headings (never repeat "#" or wrap headings in "**", and avoid "---" dividers) and concise bullet points (around 350-550 words or characters equivalent).`;

    const userPrompt = `Please walk me through this Bible passage or reference in a warm, plain-language way (if within biblical study scope):

Passage / Request: ${verse}`;

    const readable = new ReadableStream({
      async start(controller) {
        const sendEvent = (payload: Record<string, unknown>) => {
          controller.enqueue(encoder.encode(`data: ${JSON.stringify(payload)}\n\n`));
        };

        try {
          if (resolved.provider === 'fallback') {
            for await (const chunk of streamFallbackText(buildDemoInterpretation(verse, lang))) {
              sendEvent({ content: chunk });
            }
            sendEvent({ done: true, mode: 'demo' });
            return;
          }

          try {
            for await (const chunk of streamAIResponse({
              systemPrompt,
              userPrompt,
              temperature: 0.7,
              maxOutputTokens: 1600,
            })) {
              sendEvent({ content: chunk });
            }
            sendEvent({ done: true, mode: 'live', provider: resolved.provider });
          } catch (aiError) {
            console.error('Interpret AI stream error, falling back to demo:', aiError);
            for await (const chunk of streamFallbackText(buildDemoInterpretation(verse, lang))) {
              sendEvent({ content: chunk });
            }
            sendEvent({ done: true, mode: 'demo' });
          }
        } catch (error) {
          console.error('Interpret stream controller error:', error);
          sendEvent({ error: 'Failed to interpret verse', done: true });
        } finally {
          controller.close();
        }
      },
    });

    return new Response(readable, {
      headers: {
        ...corsHeaders,
        'Content-Type': 'text/event-stream; charset=utf-8',
        'Cache-Control': 'no-cache, no-transform',
        Connection: 'keep-alive',
        'X-Accel-Buffering': 'no',
      },
    });
  } catch (error) {
    console.error('Interpret API error:', error);
    return NextResponse.json(
      { error: 'Failed to interpret verse' },
      { status: 500, headers: corsHeaders }
    );
  }
}
