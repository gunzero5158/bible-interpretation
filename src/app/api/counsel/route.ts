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
  'zh-CN': '请用温和、真挚、不居高临下、像深夜知心朋友一样倾听的简体中文回复。',
  'zh-TW': '請用溫和、真摯、不居高臨下、像深夜知心朋友一樣傾聽的繁體中文回覆。',
  en: 'Please respond in warm, gentle, non-judgmental English like a compassionate friend.',
  ja: '優しく誠実で、決して説教めかない、親しい友人のような日本語でお答えください。',
  ko: '따뜻하고 진솔하며 다그치지 않는, 다정한 친구 같은 한국어로 답변해 주세요.',
};

const biblicalWisdom: Record<Language, string> = {
  'zh-CN': `1. 祷告交托寻求平安（腓立比书 4:6-7）
2. 专心仰赖神指引路径（箴言 3:5-6）
3. 记住神赐平安与指望的意念（耶利米书 29:11）
4. 靠着基督加给的力量刚强（腓立比书 4:13）
5. 万事互相效力叫爱神的人得益处（罗马书 8:28）
6. 劳苦担重担的可到主前得安息（马太福音 11:28）
7. 等候耶和华的必重新得力（以赛亚书 40:31）
8. 用温柔敬畏的心分享盼望的缘由（彼得前书 3:15）`,
  'zh-TW': `1. 禱告交託尋求平安（腓立比書 4:6-7）
2. 專心仰賴神指引路徑（箴言 3:5-6）
3. 記住神賜平安與指望的意念（耶利米書 29:11）
4. 靠著基督加給的力量剛強（腓立比書 4:13）
5. 萬事互相效力叫愛神的人得益處（羅馬書 8:28）
6. 勞苦擔重擔的可到主前得安息（馬太福音 11:28）
7. 等候耶和華的必重新得力（以賽亞書 40:31）
8. 用溫柔敬畏的心分享盼望的緣由（彼得前書 3:15）`,
  en: `1. Bring every worry to God in thankful prayer (Philippians 4:6-7)
2. Trust in the Lord and lean not on your own understanding (Proverbs 3:5-6)
3. God's plans toward His people are peace and hope (Jeremiah 29:11)
4. Christ strengthens believers through every season (Philippians 4:13)
5. God works all things together for good (Romans 8:28)
6. Come to Jesus for true rest when burdened (Matthew 11:28)
7. Those who wait on the Lord renew their strength (Isaiah 40:31)
8. Share the reason for your hope with gentleness and respect (1 Peter 3:15)`,
  ja: `1. 感謝をもって祈り、神の平安を求める（ピリピ 4:6-7）
2. 主に信頼し、すべての道で主を認める（箴言 3:5-6）
3. 神の計画は平安と希望である（エレミヤ 29:11）
4. 強くしてくださるキリストにより歩む（ピリピ 4:13）
5. すべては益となるように働く（ローマ 8:28）
6. 重荷を負う者は主のもとで安息を得る（マタイ 11:28）
7. 主を待ち望む者は新たな力を得る（イザヤ 40:31）
8. 柔和と恐れをもって希望の理由を語る（Ⅰペテロ 3:15）`,
  ko: `1. 모든 염려를 감사와 기도로 하나님께 아뢰라 (빌립보서 4:6-7)
2. 마음을 다해 여호와를 신뢰하면 길을 지도하신다 (잠언 3:5-6)
3. 하나님의 생각은 평안과 미래와 희망이다 (예레미야 29:11)
4. 능력 주시는 주님 안에서 감당할 힘을 얻는다 (빌립보서 4:13)
5. 모든 것이 합력하여 선을 이룬다 (로마서 8:28)
6. 수고하고 무거운 짐 진 자는 주님께 와서 쉬라 (마태복음 11:28)
7. 여호와를 앙망하는 자는 새 힘을 얻는다 (이사야 40:31)
8. 온유와 두려움으로 소망에 관한 이유를 전하라 (베드로전서 3:15)`,
};

const EVANGELISM_INTENT_RE =
  /福音|传教|传道|见证|慕道|查经|小组|分享信仰|给父母|向朋友|福音書|伝道|証し|聖書研究|복음|전도|간증|성경\s*모임|gospel|evangel|testimony|share\s+faith|bible\s+study\s+(outline|guide|group)/i;

function normalizeLanguage(raw: unknown): Language {
  if (raw === 'zh-TW' || raw === 'en' || raw === 'ja' || raw === 'ko') {
    return raw;
  }
  return 'zh-CN';
}

function detectIntentIsSharing(question: string): boolean {
  return EVANGELISM_INTENT_RE.test(question);
}

function buildDemoCounsel(question: string, lang: Language): string {
  if (detectIntentIsSharing(question)) {
    const sharingTemplates: Record<Language, string> = {
      'zh-CN': `### 1. 先稳住心态，不用着急说服谁
看到你想分享的心意 **「${question}」**，真的觉得很温暖。其实圣经从没要求我们去“辩赢”或“说服”别人，彼得前书 3:15 只是鼓励我们：**用温柔和尊重的态度**，把心里真实的盼望说出来就够了。

### 2. 可以试试的三个自然步骤
- **先多听听对方的近况**：关心他最近工作累不累、家里顺不顺心，让人先感受到被爱和被理解，比讲道理更打动人。
- **聊聊自己的小故事**：不说空洞大道理，就分享“以前我也特别焦虑，后来读到哪句经文、怎么一步步安下心来”。
- **留下一段温暖的共读**：如果对方也有兴趣，可以约着轻松聊聊《马太福音 11:28》或《约翰福音 3:16》，把选择的空间留给对方。

### 3. 送给你的一句祝福
“愿主给你温柔、幽默又有耐心的言语，让每一次对话都像冬天里的一杯热茶，先暖了人心。”

> 悄悄提示：现在展示的是离线分享示范；配置好 \`GEMINI_API_KEY\` 或 \`OPENAI_API_KEY\` 后，就能为你量身定制更贴合具体对象的聊经方案啦。`,
      'zh-TW': `### 1. 先穩住心態，不用急著說服誰
看到你想分享的心意 **「${question}」**，真的覺得很溫暖。聖經鼓勵我們用溫柔和尊重的態度（彼得前書 3:15），把心裡真實的盼望說出來就夠了。

### 2. 可以試試的三個自然步驟
- **先多聽聽對方的近況**：先讓人感受到被愛與被理解。
- **聊聊自己的小故事**：分享信仰如何真實安撫過你的焦慮。
- **留下一段溫暖的共讀**：如果對方好奇，可以輕鬆聊聊《馬太福音 11:28》或《約翰福音 3:16》。

> 悄悄提示：目前是離線分享示範；配置好 \`GEMINI_API_KEY\` 或 \`OPENAI_API_KEY\` 後，就能為你量身訂製更貼合的聊天提綱啦。`,
      en: `### 1. Take the Pressure Off—Listening Comes First
It is wonderful that you care about **"${question}"**. Scripture never asks us to win debates or force anyone—1 Peter 3:15 simply invites us to share our hope with gentleness and respect.

### 2. Three Natural, Pressure-Free Steps
- **Listen With Genuine Care**: Ask how life is really feeling for them lately before bringing up faith.
- **Share Your Own Story Simply**: Speak honestly about how Scripture helped you through a real moment of worry or hurt.
- **Read One Short Verse Together**: If they’re curious, look together at Matthew 11:28 or John 3:16 and keep the conversation open and warm.

> Note: Curated offline sample mode. Add \`GEMINI_API_KEY\` or \`OPENAI_API_KEY\` for tailored live conversation plans.`,
      ja: `### 1. まずは肩の力を抜いて、相手を大切に
**「${question}」** という優しい思い、とても素敵です。聖書（Ⅰペテロ 3:15）は誰かを論破することではなく、「柔和と敬意をもって」静かに希望を語ることを勧めています。

### 2. 自然に分かち合う3つのヒント
- **まず相手の話に耳を傾ける**：最近の疲れや想いに寄り添うことが何よりの架け橋になります。
- **自分の小さな体験を話す**：「私も悩んでいたとき、この言葉に救われたんだ」と素直に伝えてみてください。
- **短い聖句を一緒に開く**：相手が興味を持ったら、マタイ 11:28 やヨハネ 3:16 を気軽に読んでみましょう。

> ※ 現在はオフラインのサンプル表示です。\`GEMINI_API_KEY\` または \`OPENAI_API_KEY\` を設定すると状況に合わせたご提案ができます。`,
      ko: `### 1. 설득하려 애쓰지 않아도 괜찮아요
**"${question}"**처럼 소중한 사람에게 평안을 전하고 싶은 마음이 참 따뜻합니다. 성경(베드로전서 3:15)은 논쟁에서 이기라고 하지 않고, “온유하고 정중한 태도로” 내 안의 소망을 나누라고 권면해요.

### 2. 자연스럽게 다가가기 위한 3가지 걸음
- **먼저 안부와 이야기에 귀 기울이기**: 상대방이 요즘 무엇 때문에 지쳐 있는지 진심으로 들어 주세요.
- **내 삶의 작은 경험 나누기**: “나도 참 막막할 때 이 말씀이 큰 힘이 되었어”처럼 담백하게 들려주세요.
- **짧은 구절 함께 읽어 보기**: 마음이 열릴 때 마태복음 11:28이나 요한복음 3:16을 부담 없이 함께 나눠 보세요.

> 참고: 오프라인 데모 모드입니다. \`GEMINI_API_KEY\` 또는 \`OPENAI_API_KEY\`를 설정하면 상황에 맞는 맞춤 대화를 나눌 수 있어요.`,
    };
    return sharingTemplates[lang];
  }

  const counselTemplates: Record<Language, string> = {
    'zh-CN': `### 1. 先抱抱此刻的你，不用急着坚强
听到你写下 **「${question}」**，能感受到你心里真的承载了不少重量。请先不要责怪自己为什么还没调整好——连大卫、以利亚这些圣经里的人物，也有过低落、睡不着觉的时候。“耶和华靠近伤心的人”（诗篇 34:18），神看见你的不容易，也从不嫌弃人的脆弱。

### 2. 圣经里想轻轻递给你的一句话
> “凡劳苦担重担的人，可以到我这里来，我就使你们得安息。”（马太福音 11:28）

耶稣没有要求我们先把自己收拾得完美无瑕再来见祂，祂是欢迎你“带着现在的疲惫直接来歇一会儿”。

### 3. 今晚就能做的两件小事
- **允许自己先休息**：今晚泡杯热水、早点关掉让人焦虑的消息，在心里简单说一句：“主啊，明天我先交给你，今晚我想睡个安稳觉。”
- **找个信得过的人聊聊**：把心里的委屈说给一位稳重温暖的朋友或长辈听，有人分担，心就会松一半。

### 4. 陪你一起的一句短祷
“亲爱的天父，你看见我现在心里又累又乱。求你像抱起疲惫的孩子一样，在今晚赐给我一份安静踏实的睡眠，让我明天醒来有新的一点力气。阿们。”

> 悄悄提示：现在展示的是离线伴读示范；在本地配置好 \`GEMINI_API_KEY\` 或 \`OPENAI_API_KEY\` 后，就能根据你的具体心事与你实时对话啦。`,
    'zh-TW': `### 1. 先抱抱此刻的你，不用急著堅強
聽到你寫下 **「${question}」**，能感受到你心裡真的承載了不少重量。請先不要責怪自己，「耶和華靠近傷心的人」（詩篇 34:18），神看見你的不容易，也溫柔接住你的脆弱。

### 2. 聖經裡想輕輕遞給你的一句話
> 「凡勞苦擔重擔的人，可以到我這裡來，我就使你們得安息。」（馬太福音 11:28）

### 3. 今晚就能做的兩件小事
- **允許自己先休息**：把明天的擔憂暫時放一邊，安心睡一覺。
- **找個信得過的人聊聊**：有人一起分擔，心裡會輕省很多。

> 悄悄提示：目前是離線示範模式；配置好 \`GEMINI_API_KEY\` 或 \`OPENAI_API_KEY\` 後，就能即時傾聽並陪伴你啦。`,
    en: `### 1. First, Take a Breath—You Don’t Have to Be Strong Right Now
Thank you for trusting us with **"${question}"**. It makes sense that your heart feels tired, and please don’t judge yourself for struggling. Even people of great faith in the Bible had sleepless, heavy nights—and Scripture says *"The Lord is near to the brokenhearted"* (Psalm 34:18).

### 2. A Gentle Word Just for Tonight
> *"Come unto me, all ye that labour and are heavy laden, and I will give you rest."* (Matthew 11:28)

Jesus does not ask you to fix everything before coming close—He welcomes you right in the middle of your exhaustion.

### 3. Two Small, Kind Steps for Today
- **Give yourself permission to rest**: Step away from stressful screens tonight and entrust tomorrow to God in one simple sentence.
- **Talk with someone safe**: Sharing a burden with one caring friend can make the weight feel half as heavy.

### 4. A Quiet Prayer With You
"Father, You see how tired my heart feels right now. Hold what I cannot carry tonight, quiet my mind, and give me gentle rest until morning. Amen."

> Note: Curated offline sample mode. Add \`GEMINI_API_KEY\` or \`OPENAI_API_KEY\` anytime for live compassionate conversation.`,
    ja: `### 1. まずは深呼吸をして、今の自分を責めないでください
**「${question}」** という思いを打ち明けてくださり、ありがとうございます。心が疲れてしまうのは自然なことです。聖書にも「主は心の砕けた者に近い」（詩編 34:18）と書かれており、神はあなたの弱さもそのまま受け止めてくださいます。

### 2. 今のあなたへそっと手渡したい聖書の言葉
> 「すべて重荷を負うて苦労している者は、わたしのもとにきなさい。あなたがたを休ませてあげよう。」（マタイ 11:28）

### 3. 今日できる小さなやすらぎの一歩
- **今日はまず休むことを許す**：明日の心配はいったん横に置いて、温かい飲み物でほっとひと息ついてみてください。
- **安心できる誰かに話してみる**：信頼できる友人や家族に少し気持ちを話すだけでも、心はすっと軽くなります。

> ※ 現在はオフラインのサンプル表示です。\`GEMINI_API_KEY\` または \`OPENAI_API_KEY\` を設定すると、お悩みに合わせたリアルタイムの対話が可能になります。`,
    ko: `### 1. 지금은 애써 강해지려 하지 않아도 괜찮아요
**"${question}"**이라는 무거운 마음을 솔직히 나누어 주셔서 고마워요. 성경 속 믿음의 사람들도 밤잠을 설치며 지치던 날이 있었답니다. *"여호와는 마음이 상한 자를 가까이 하시고"* (시편 34:18) 말씀처럼, 하나님은 우리의 연약함을 가장 따뜻하게 안아 주세요.

### 2. 오늘 밤 당신께 조용히 건네고 싶은 말씀
> *"수고하고 무거운 짐 진 자들아 다 내게로 오라 내가 너희를 쉬게 하리라."* (마태복음 11:28)

### 3. 오늘 해 볼 수 있는 작은 쉼표
- **나 자신에게 쉼을 허락하기**: 오늘 밤에는 걱정을 잠시 내려놓고, “주님, 내일 일은 맡길게요” 하고 편히 쉬어 보세요.
- **마음 터놓을 사람 찾기**: 믿을 만한 지인에게 속마음을 조금만 나누어도 마음의 무게가 한결 가벼워집니다.

> 참고: 오프라인 예시 모드입니다. \`GEMINI_API_KEY\` 또는 \`OPENAI_API_KEY\`를 설정하면 사연에 맞춘 실시간 위로를 나누실 수 있어요.`,
  };
  return counselTemplates[lang];
}

export async function POST(request: NextRequest) {
  const corsHeaders = getCorsHeaders(request);
  try {
    const body = await request.json();
    const question = typeof body?.question === 'string' ? body.question.trim() : '';
    const lang = normalizeLanguage(body?.lang);

    if (!question) {
      return NextResponse.json(
        { error: 'Question is required' },
        { status: 400, headers: corsHeaders }
      );
    }

    if (question.length > 2000) {
      return NextResponse.json(
        { error: 'Input exceeds maximum length of 2000 characters' },
        { status: 400, headers: corsHeaders }
      );
    }

    const modeHint = detectIntentIsSharing(question) ? 'evangelism' : 'counsel';
    const guardrail = evaluateTopicGuardrail(question, modeHint, lang);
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
    const boundaryPrompt = getScopeBoundarySystemPrompt(lang, modeHint);
    const wisdom = biblicalWisdom[lang];

    const systemPrompt = `${boundaryPrompt}

You are a compassionate, unhurried Christian friend and companion—speaking gently to ordinary people who may feel overwhelmed, hurt, or unfamiliar with church language. ${languagePrompts[lang]}

Adapt naturally to what the user brings:
- If they are sharing personal pain, anxiety, relationship hurt, or life crossroads: first validate their feelings with warmth and zero judgment, then share 1-2 comforting Bible passages in plain words (> quote format), gentle next steps, and a short warm prayer.
- If they are asking how to gently share faith/the Gospel with family/friends or organize a relaxed Bible conversation: give warm, respectful, non-pushy conversation tips grounded in 1 Peter 3:15, 1-2 approachable Bible verses, and a brief encouraging blessing.
- Formatting: use clean single-level "### " headings (never duplicate "#" markers or wrap headings in "**", and avoid "---" horizontal divider lines).`;

    const userPrompt = `Someone shared this with you:

"${question}"

Helpful biblical anchors:
${wisdom}

Respond warmly and plainly, fitting whether they need comfort for life or gentle ideas for sharing faith.`;

    const readable = new ReadableStream({
      async start(controller) {
        const sendEvent = (payload: Record<string, unknown>) => {
          controller.enqueue(encoder.encode(`data: ${JSON.stringify(payload)}\n\n`));
        };

        try {
          if (resolved.provider === 'fallback') {
            for await (const chunk of streamFallbackText(buildDemoCounsel(question, lang))) {
              sendEvent({ content: chunk });
            }
            sendEvent({ done: true, mode: 'demo' });
            return;
          }

          try {
            for await (const chunk of streamAIResponse({
              systemPrompt,
              userPrompt,
              temperature: 0.8,
              maxOutputTokens: 1600,
            })) {
              sendEvent({ content: chunk });
            }
            sendEvent({ done: true, mode: 'live', provider: resolved.provider });
          } catch (aiError) {
            console.error('Counsel AI stream error, falling back to demo:', aiError);
            for await (const chunk of streamFallbackText(buildDemoCounsel(question, lang))) {
              sendEvent({ content: chunk });
            }
            sendEvent({ done: true, mode: 'demo' });
          }
        } catch (error) {
          console.error('Counsel stream controller error:', error);
          sendEvent({ error: 'Failed to provide counsel', done: true });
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
    console.error('Counsel API error:', error);
    return NextResponse.json(
      { error: 'Failed to provide counsel' },
      { status: 500, headers: corsHeaders }
    );
  }
}
