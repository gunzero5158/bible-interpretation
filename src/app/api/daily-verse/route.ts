import { NextRequest } from 'next/server';
import type { Language } from '@/lib/i18n';
import {
  getDailyVerseByDate,
  getRandomVerseIndex,
  getVerseByIndex,
} from '@/lib/verses';
import {
  resolveAIProvider,
  streamAIResponse,
  streamFallbackText,
} from '@/lib/ai/provider';

const languagePrompts: Record<Language, string> = {
  'zh-CN': '请用温暖、平实、像老朋友聊天一样的简体中文回复。',
  'zh-TW': '請用溫暖、平實、像老朋友聊天一樣的繁體中文回覆。',
  en: 'Please respond in warm, plain, approachable English like a kind friend.',
  ja: '優しく平易で、親しい友人に語りかけるような日本語でお答えください。',
  ko: '따뜻하고 알기 쉬우며 다정한 친구처럼 한국어로 답변해 주세요.',
};

const reflectionHeadingHints: Record<Language, [string, string]> = {
  'zh-CN': ['陪你读这句经文', '给今天的一点温暖'],
  'zh-TW': ['陪你讀這句經文', '給今天的一點溫暖'],
  en: ['Reading With You', 'A Little Warmth for Today'],
  ja: ['この言葉をいっしょに', '今日への小さなぬくもり'],
  ko: ['함께 읽는 말씀', '오늘을 위한 작은 온기'],
};

function normalizeLanguage(raw: string | null): Language {
  if (raw === 'zh-TW' || raw === 'en' || raw === 'ja' || raw === 'ko') {
    return raw;
  }
  return 'zh-CN';
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const lang = normalizeLanguage(searchParams.get('lang'));
  const randomFlag = searchParams.get('random');
  const excludeParam = searchParams.get('exclude');
  const indexParam = searchParams.get('index');

  let selection;
  if (randomFlag === '1' || randomFlag === 'true') {
    const exclude = excludeParam !== null ? Number.parseInt(excludeParam, 10) : undefined;
    const randomIdx = getRandomVerseIndex(Number.isNaN(exclude) ? undefined : exclude);
    selection = getVerseByIndex(randomIdx, lang);
  } else if (indexParam !== null && !Number.isNaN(Number.parseInt(indexParam, 10))) {
    selection = getVerseByIndex(Number.parseInt(indexParam, 10), lang);
  } else {
    selection = getDailyVerseByDate(lang);
  }

  const { index, verse } = selection;
  const resolved = resolveAIProvider();
  const [heading1, heading2] = reflectionHeadingHints[lang];

  const systemPrompt = `You are a gentle, down-to-earth Christian companion writing for everyday people—some lifelong believers, others simply tired seekers looking for comfort. ${languagePrompts[lang]}

Requirements:
1. Speak warmly and plainly without heavy church jargon or lecturing (around 200-300 words or characters equivalent).
2. Structure with exactly two clean single-level Markdown headings: "### ${heading1}" and "### ${heading2}". Never repeat "#" markers, never wrap headings in "**", and do not insert "---" divider lines.
3. Connect the verse naturally to real daily life—work stress, family, quiet hope—and leave the reader feeling comforted rather than pressured.`;

  const userPrompt = `Please write a warm, relatable companion note for today's verse:

Reference: ${verse.ref}
Verse: ${verse.text}
Theme: ${verse.theme}`;

  const encoder = new TextEncoder();
  const readable = new ReadableStream({
    async start(controller) {
      const sendEvent = (payload: Record<string, unknown>) => {
        controller.enqueue(encoder.encode(`data: ${JSON.stringify(payload)}\n\n`));
      };

      try {
        sendEvent({
          verse: {
            id: verse.id,
            ref: verse.ref,
            text: verse.text,
            theme: verse.theme,
          },
          index,
          provider: resolved.provider,
        });

        if (resolved.provider === 'fallback') {
          for await (const chunk of streamFallbackText(verse.reflection)) {
            sendEvent({ content: chunk });
          }
          sendEvent({ done: true, mode: 'demo' });
          return;
        }

        try {
          for await (const chunk of streamAIResponse({
            systemPrompt,
            userPrompt,
            temperature: 0.75,
            maxOutputTokens: 900,
          })) {
            sendEvent({ content: chunk });
          }
          sendEvent({ done: true, mode: 'live', provider: resolved.provider });
        } catch (aiError) {
          console.error('Daily verse AI stream failed, falling back to curated reflection:', aiError);
          for await (const chunk of streamFallbackText(verse.reflection)) {
            sendEvent({ content: chunk });
          }
          sendEvent({ done: true, mode: 'demo' });
        }
      } catch (error) {
        console.error('Daily verse stream error:', error);
        sendEvent({ error: 'Failed to load daily verse', done: true });
      } finally {
        controller.close();
      }
    },
  });

  return new Response(readable, {
    headers: {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
      'X-Accel-Buffering': 'no',
    },
  });
}
