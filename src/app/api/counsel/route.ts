import { NextRequest, NextResponse } from "next/server";
import { LLMClient, Config, HeaderUtils } from "coze-coding-dev-sdk";

const languagePrompts: Record<string, string> = {
  'zh-CN': '请用简体中文回复。',
  'zh-TW': '請用繁體中文回覆。',
  'en': 'Please respond in English.',
  'ja': '日本語でお答えください。',
  'ko': '한국어로 답변해 주세요.',
};

const biblicalWisdom: Record<string, string> = {
  'zh-CN': `当信徒面临困惑或问题时，以下圣经原则可以作为指引：

1. 祷告寻求神的旨意（腓立比书 4:6-7）
2. 认定神会指引道路（箴言 3:5-6）
3. 神的意思是赐平安的意念（耶利米书 29:11）
4. 靠着神加给的力量凡事都能作（腓立比书 4:13）
5. 在困境中仍有盼望（罗马书 8:28）
6. 神与信他的人同在（以赛亚书 41:10）
7. 劳苦担重担的可到主前得安息（马太福音 11:28）
8. 等候神的必重新得力（以赛亚书 40:31）
9. 神的恩典足够我们用（哥林多后书 12:9）
10. 爱能遮掩一切过错（彼得前书 4:8）`,
  'zh-TW': `當信徒面臨困惑或問題時，以下聖經原則可以作為指引：

1. 禱告尋求神的旨意（腓立比書 4:6-7）
2. 認定神會指引道路（箴言 3:5-6）
3. 神的意念是賜平安的意念（耶利米書 29:11）
4. 靠著神加給的力量凡事都能作（腓立比書 4:13）
5. 在困境中仍有盼望（羅馬書 8:28）
6. 神與信他的人同在（以賽亞書 41:10）
7. 勞苦擔重擔的可到主前得安息（馬太福音 11:28）
8. 等候神的必重新得力（以賽亞書 40:31）
9. 神的恩典足夠我們用（哥林多後書 12:9）
10. 愛能遮掩一切過錯（彼得前書 4:8）`,
  'en': `When believers face confusion or problems, the following biblical principles can guide them:

1. Pray and seek God's will (Philippians 4:6-7)
2. Trust that God will direct your path (Proverbs 3:5-6)
3. God's thoughts are thoughts of peace (Jeremiah 29:11)
4. I can do all things through Christ who strengthens me (Philippians 4:13)
5. All things work together for good (Romans 8:28)
6. God is with those who trust in Him (Isaiah 41:10)
7. Come to Me for rest (Matthew 11:28)
8. Those who wait on the Lord will renew their strength (Isaiah 40:31)
9. My grace is sufficient for you (2 Corinthians 12:9)
10. Love covers all sins (1 Peter 4:8)`,
  'ja': `信者が混乱や困難に直面したとき、以下の聖書の原則が指針となります：

1. 祈りによって神のみ旨を求める（ピリピ 4:6-7）
2. 神が道を示してくださると信じる（箴言 3:5-6）
3. 神の思いは平和로운思いである（エレミア 29:11）
4. キリストにより、すべてが可能である（ピリピ 4:13）
5. すべては益となるように働く（ローマ 8:28）
6. 神は信じる者と共におられる（イザヤ 41:10）
7. 重荷を担う者は来找我给我安息（マタイ 11:28）
8. 主を待つ者は力を取り戻す（イザヤ 40:31）
9. 私の恵みはあなたにとって十分である（Ⅱコリント 12:9）
10. 爱はすべての罪を覆う（Ⅰペトロ 4:8）`,
  'ko': `신자가 혼란이나 문제에 직면했을 때, 다음 성경 원칙이 안내가 됩니다:

1. 기도하여 하나님의 뜻을 구하라 (빌립보 4:6-7)
2. 하나님이 길을 인도하실 것을 신뢰하라 (잠언 3:5-6)
3. 하나님의 생각은 화평의 생각이다 (예레미야 29:11)
4. 그리스도 안에서 모든 것을 할 수 있다 (빌립보 4:13)
5. 모든 것이 함께 잘 되게 한다 (로마 8:28)
6. 하나님은 믿는者と 함께하시다 (이사야 41:10)
7. 무거운 짐을 지는者は来找我安息받으라 (마태 11:28)
8.주를 기다리는者は힘을 새롭게 받는다 (이사야 40:31)
9. 내 은혜가 너에게 충분하다 (고린도후 12:9)
10. 사랑은 모든 죄를 덮는다 (베드로전 4:8)`,
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { question, lang } = body;

    if (!question || typeof question !== 'string') {
      return NextResponse.json(
        { error: 'Question is required' },
        { status: 400 }
      );
    }

    const customHeaders = HeaderUtils.extractForwardHeaders(request.headers);
    const config = new Config();
    const client = new LLMClient(config, customHeaders);

    const langCode = lang || 'zh-CN';
    const langPrompt = languagePrompts[langCode] || languagePrompts['zh-CN'];
    const wisdom = biblicalWisdom[langCode] || biblicalWisdom['zh-CN'];

    const systemPrompt = `你是一位充满慈爱和智慧的基督教属灵导师。${langPrompt}

你的角色是：
1. 倾听信徒的困惑和挣扎
2. 用温柔、安慰的话语回应
3. 从圣经中寻找相关的智慧和指引
4. 提供属灵安慰和实际建议
5. 鼓励信徒仰望神、依靠神

请注意：
- 始终以基督的爱和怜悯为基础
- 避免论断或批评
- 强调神的慈爱和赦免
- 提供盼望和鼓励
- 适当引用相关圣经经文
- 建议实际的祷告和行动`;

    const userPrompt = `一位信徒带着困惑和挣扎来到你面前，他说/她说道：

"${question}"

请以属灵导师的身份：
1. 表达理解和同理
2. 从圣经中找出相关的教导和安慰
3. 引用适合的圣经经文来解答
4. 给出温暖的属灵指导和建议
5. 以鼓励和盼望的话语结束

以下是你可以参考的圣经智慧要点：
${wisdom}

请用温暖、安慰的语气回应，帮助这位信徒在神的话语中找到答案和盼望。`;

    const messages = [
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt },
    ];

    const stream = client.stream(messages, {
      temperature: 0.85,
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
    console.error('Counsel API error:', error);
    return NextResponse.json(
      { error: 'Failed to provide counsel' },
      { status: 500 }
    );
  }
}
