import { GoogleGenAI } from '@google/genai';

export type AIProviderType = 'gemini' | 'openai' | 'fallback';

export interface ResolvedProvider {
  provider: AIProviderType;
  model: string;
}

export interface StreamAIOptions {
  systemPrompt: string;
  userPrompt: string;
  temperature?: number;
  maxOutputTokens?: number;
}

const DEFAULT_GEMINI_MODEL = 'gemini-3.8-flash';
const DEFAULT_OPENAI_MODEL = 'gpt-4o-mini';
const DEFAULT_OPENAI_BASE_URL = 'https://api.openai.com/v1';

/**
 * Resolves which AI backend to use based on environment configuration.
 * Prefers official Google Gemini API when configured, while preserving OpenAI-compatible support.
 */
export function resolveAIProvider(): ResolvedProvider {
  const preferred = (process.env.AI_PROVIDER || 'auto').trim().toLowerCase();
  const geminiKey = (process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || '').trim();
  const openaiKey = (process.env.OPENAI_API_KEY || '').trim();
  const geminiModel = (process.env.GEMINI_MODEL || DEFAULT_GEMINI_MODEL).trim();
  const openaiModel = (process.env.OPENAI_MODEL || DEFAULT_OPENAI_MODEL).trim();

  if (preferred === 'gemini') {
    return geminiKey
      ? { provider: 'gemini', model: geminiModel }
      : { provider: 'fallback', model: 'curated-demo' };
  }

  if (preferred === 'openai') {
    return openaiKey
      ? { provider: 'openai', model: openaiModel }
      : { provider: 'fallback', model: 'curated-demo' };
  }

  if (geminiKey) {
    return { provider: 'gemini', model: geminiModel };
  }

  if (openaiKey) {
    return { provider: 'openai', model: openaiModel };
  }

  return { provider: 'fallback', model: 'curated-demo' };
}

async function* streamWithGemini(options: StreamAIOptions, model: string): AsyncGenerator<string> {
  const apiKey = (process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || '').trim();
  const client = new GoogleGenAI({ apiKey });

  const stream = await client.interactions.create({
    model,
    input: options.userPrompt,
    system_instruction: options.systemPrompt,
    store: false,
    stream: true,
    generation_config: {
      temperature: options.temperature ?? 0.75,
      max_output_tokens: options.maxOutputTokens ?? 1800,
    },
  });

  for await (const event of stream) {
    if (event.event_type === 'step.delta' && event.delta?.type === 'text' && event.delta.text) {
      yield event.delta.text;
    }
  }
}

async function* streamWithOpenAI(options: StreamAIOptions, model: string): AsyncGenerator<string> {
  const apiKey = (process.env.OPENAI_API_KEY || '').trim();
  const baseUrl = (process.env.OPENAI_BASE_URL || DEFAULT_OPENAI_BASE_URL).trim().replace(/\/+$/, '');

  const response = await fetch(`${baseUrl}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      stream: true,
      temperature: options.temperature ?? 0.75,
      max_tokens: options.maxOutputTokens ?? 1800,
      messages: [
        { role: 'system', content: options.systemPrompt },
        { role: 'user', content: options.userPrompt },
      ],
    }),
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => '');
    throw new Error(`OpenAI-compatible API error (${response.status}): ${errorText.slice(0, 200)}`);
  }

  const reader = response.body?.getReader();
  if (!reader) {
    throw new Error('OpenAI-compatible stream body unavailable');
  }

  const decoder = new TextDecoder();
  let buffer = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split('\n');
    buffer = lines.pop() || '';

    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line.startsWith('data:')) continue;
      const payload = line.slice(5).trim();
      if (!payload || payload === '[DONE]') continue;

      try {
        const parsed = JSON.parse(payload) as {
          choices?: Array<{ delta?: { content?: string } }>;
        };
        const delta = parsed.choices?.[0]?.delta?.content;
        if (delta) {
          yield delta;
        }
      } catch {
        // Ignore partial JSON frames across chunk boundaries
      }
    }
  }
}

/**
 * Streams text chunks from the active AI provider (Gemini or OpenAI-compatible).
 * Returns null if no API key is configured so callers can render curated demo content.
 */
export async function* streamAIResponse(
  options: StreamAIOptions
): AsyncGenerator<string, ResolvedProvider, unknown> {
  const resolved = resolveAIProvider();

  if (resolved.provider === 'gemini') {
    yield* streamWithGemini(options, resolved.model);
    return resolved;
  }

  if (resolved.provider === 'openai') {
    yield* streamWithOpenAI(options, resolved.model);
    return resolved;
  }

  return resolved;
}

/**
 * Emits curated offline text in gentle segments for a smooth reading cadence when no API key is set.
 */
export async function* streamFallbackText(text: string): AsyncGenerator<string> {
  const chunks = text.match(/[\s\S]{1,18}(?:\s|$|\n)|[\s\S]{1,18}/g) || [text];
  for (const chunk of chunks) {
    yield chunk;
    await new Promise((resolve) => setTimeout(resolve, 14));
  }
}
