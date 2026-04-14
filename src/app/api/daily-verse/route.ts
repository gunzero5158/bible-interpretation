import { NextRequest, NextResponse } from "next/server";
import { LLMClient, Config, HeaderUtils } from "coze-coding-dev-sdk";

// Daily Bible verses database (sample for demonstration)
const dailyVerses = [
  { ref: "约翰福音 3:16", text: "神爱世人，甚至将他的独生子赐给他们，叫一切信他的，不至灭亡，反得永生。" },
  { ref: "诗篇 23:1", text: "耶和华是我的牧者，我必不致缺乏。" },
  { ref: "腓立比书 4:13", text: "我靠着那加给我力量的，凡事都能作。" },
  { ref: "以赛亚书 40:31", text: "但那等候耶和华的，必从新得力。他们必如鹰展翅上腾，他们奔跑却不困倦，行走却不疲乏。" },
  { ref: "马太福音 11:28", text: "凡劳苦担重担的人，可以到我这里来，我就使你们得安息。" },
  { ref: "箴言 3:5-6", text: "你要专心仰赖耶和华，不可倚靠自己的聪明，在你一切所行的事上，都要认定他，他必指引你的路。" },
  { ref: "罗马书 8:28", text: "我们晓得万事都互相效力，叫爱神的人得益处，就是按他旨意被召的人。" },
  { ref: "耶利米书 29:11", text: "耶和华说：我知道我向你们所怀的意念，是赐平安的意念，不是降灾祸的意念，要叫你们末后有指望。" },
  { ref: "约翰福音 14:6", text: "耶稣说：我就是道路、真理、生命；若不藉着我，没有人能到父那里去。" },
  { ref: "哥林多前书 13:4-5", text: "爱是恒久忍耐，又有恩慈；爱是不嫉妒，爱是不自夸，不张狂，不做害羞的事，不求自己的益处，不轻易发怒，不计算人的恶。" },
  { ref: "以弗所书 2:8-9", text: "你们得救是本乎恩，也因着信；这并不是出于自己，乃是神所赐的；也不是出于行为，免得有人自夸。" },
  { ref: "诗篇 46:10", text: "你们要休息，要知道我是神！我必在外邦中被尊崇，在遍地上也被尊崇。" },
  { ref: "希伯来书 11:1", text: "信就是所望之事的实底，是未见之事的确据。" },
  { ref: "马太福音 6:33", text: "你们要先求他的国和他的义，这些东西都要加给你们了。" },
  { ref: "箴言 16:3", text: "你所作的，要交托耶和华，你所谋的，就必成立。" },
  { ref: "诗篇 37:4", text: "又要以耶和华为乐，他就将你心里所求的赐给你。" },
  { ref: "罗马书 12:2", text: "不要效法这个世界，只要心意更新而变化，叫你们察验何为神的善良、纯全、可喜悦的旨意。" },
  { ref: "约书亚记 1:9", text: "我岂没有吩咐你吗？你当刚强壮胆！不要惧怕，也不要惊惶，因为你无论往哪里去，耶和华你的神必与你同在。" },
  { ref: "诗篇 91:1-2", text: "住在至高者隐密处的，必住在全能者的荫下。我要论到耶和华说：他是我的避难所，是我的山寨，是我的神，是我所倚靠的。" },
  { ref: "约翰一书 4:19", text: "我们爱，因为神先爱我们。" },
  { ref: "马太福音 5:14-16", text: "你们是世上的光。城造在山上是不能隐藏的。人点灯，不放在斗底下，是放在灯台上，就照亮一家的人。你们的光也当这样照在人前，叫他们看见你们的好行为，便将荣耀归给你们在天上的父。" },
  { ref: "哥林多后书 5:17", text: "若有人在基督里，他就是新造的人，旧事已过，都变成新的了。" },
  { ref: "诗篇 34:18", text: "耶和华靠近伤心的人，拯救灵性痛悔的人。" },
  { ref: "以弗所书 3:20", text: "神能照着运行在我们心里的大力充充足足地成就一切，超过我们所求所想的。" },
  { ref: "腓立比书 4:6-7", text: "应当一无挂虑，只要凡事借着祷告、祈求和感谢，将你们所要的告诉神。神所赐、出人意外的平安，必在基督耶稣里保守你们的心怀意念。" },
  { ref: "诗篇 27:4", text: "有一件事，我曾求耶和华，我仍要寻求：就是一生一世住在耶和华的殿中，瞻仰他的荣美，在他的殿里求问。" },
  { ref: "歌罗西书 3:23", text: "无论作什么，都要从心里作，像是给主作的，不是给人作的。" },
  { ref: "诗篇 55:22", text: "你要把你的重担卸给耶和华，他必抚养你，他永不叫义人动摇。" },
  { ref: "希伯来书 12:1-2", text: "我们既有这许多的见证人，如同云彩围着我们，就当放下各样的重担，脱去容易缠累我们的罪，存心忍耐，奔那摆在我们前头的路程，仰望为我们信心创始成终的耶稣。" },
  { ref: "诗篇 118:24", text: "这是耶和华所定的日子，我们在其中要高兴欢喜！" },
  { ref: "马可福音 11:24", text: "凡你们祷告祈求的，无论是什么，只要信是得着的，就必得着。" },
];

const languagePrompts: Record<string, string> = {
  'zh-CN': '请用简体中文回复。',
  'zh-TW': '請用繁體中文回覆。',
  'en': 'Please respond in English.',
  'ja': '日本語でお答えください。',
  'ko': '한국어로 답변해 주세요.',
};

function getDailyVerse(): { ref: string; text: string } {
  const today = new Date();
  const dayOfYear = Math.floor(
    (today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000
  );
  return dailyVerses[dayOfYear % dailyVerses.length];
}

export async function GET(request: NextRequest) {
  try {
    const customHeaders = HeaderUtils.extractForwardHeaders(request.headers);
    const config = new Config();
    const client = new LLMClient(config, customHeaders);

    const { searchParams } = new URL(request.url);
    const lang = searchParams.get('lang') || 'zh-CN';
    const langPrompt = languagePrompts[lang] || languagePrompts['zh-CN'];

    const dailyVerse = getDailyVerse();

    const systemPrompt = `你是一位资深的圣经学者和基督教神学专家。你需要为每日圣经经文提供温暖、富有属灵洞见的解读。${langPrompt}
    
请注意：
1. 解读要深入但易于理解，适合普通信徒阅读
2. 结合当代生活实际应用
3. 体现基督教的慈爱、盼望和安慰的价值观
4. 避免过于学术化或教条化
5. 字数控制在200-300字左右`;

    const userPrompt = `请为以下这段圣经经文提供一个温暖、富有属灵意义的解读：

经文出处：${dailyVerse.ref}
经文内容：${dailyVerse.text}

请用温暖的语气，结合当代信徒的生活实际，给出这段经文的属灵意义和实践指导。`;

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
          controller.enqueue(encoder.encode(`data: ${JSON.stringify({ done: true, verse: dailyVerse })}\n\n`));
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
    console.error('Daily verse API error:', error);
    return NextResponse.json(
      { error: 'Failed to generate daily verse' },
      { status: 500 }
    );
  }
}
