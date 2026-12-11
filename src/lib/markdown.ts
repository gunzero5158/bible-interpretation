/**
 * Shared Markdown normalization & plain-text sanitization helpers.
 * Ensures zero raw Markdown artifacts (duplicate ###, **, ---, etc.) leak into UI,
 * share cards, or clipboard copies—even during partial SSE streaming.
 */

export interface ParsedHeading {
  level: number;
  text: string;
}

/**
 * Unescape common backslash-escaped Markdown punctuation (e.g. \#, \*, \_).
 */
export function unescapeMarkdown(text: string): string {
  return text.replace(/\\([#*_\->\[\]`~])/g, '$1');
}

/**
 * Strip repeated leading/trailing heading hashes and redundant bold wrappers
 * from heading text (e.g. "### **### Title** ###" -> "Title").
 */
export function cleanHeadingText(raw: string): string {
  let cleaned = raw.trim();
  let previous = '';

  // Iteratively peel nested hashes and bold wrappers until stable.
  while (cleaned !== previous) {
    previous = cleaned;
    cleaned = cleaned
      .replace(/^(?:\*\*|__)\s*(.+?)\s*(?:\*\*|__)$/, '$1')
      .replace(/^#{1,6}\s*/, '')
      .replace(/\s+#{1,6}$/, '')
      .trim();
  }

  return unescapeMarkdown(cleaned);
}

/**
 * Parse a Markdown heading line, tolerating duplicate hashes (e.g. "## ### Title"),
 * bold-wrapped headings (e.g. "**### Title**"), and streaming-incomplete hashes ("###").
 */
export function parseHeadingLine(rawLine: string): ParsedHeading | null {
  const trimmed = rawLine.trim();
  if (!trimmed) return null;

  // Detect standalone hashes while SSE streaming is still receiving the heading text.
  if (/^#{1,6}$/.test(trimmed)) {
    return { level: trimmed.length, text: '' };
  }

  // Unwrap bold-wrapped heading line such as "**### Heading**"
  const unwrapped = trimmed.replace(/^(?:\*\*|__)\s*(#{1,6}[\s\S]*?)\s*(?:\*\*|__)$/, '$1');
  const match = unwrapped.match(/^(#{1,6})(?:\s+|$)(.*)$/);
  if (!match) {
    // Also catch missing-space headings like "###这段经文" (exclude pure #tags with no CJK/punctuation? No, >=2 hashes is always a heading)
    const tightMatch = unwrapped.match(/^(#{2,6})([^\s#].*)$/);
    if (!tightMatch) return null;
    return {
      level: tightMatch[1].length,
      text: cleanHeadingText(tightMatch[2]),
    };
  }

  return {
    level: match[1].length,
    text: cleanHeadingText(match[2]),
  };
}

/**
 * Detect Markdown horizontal rules such as "---", "***", or "___".
 */
export function isHorizontalRule(rawLine: string): boolean {
  return /^([-*_])(?:\s*\1){2,}$/.test(rawLine.trim());
}

/**
 * Detect fenced code block delimiters (``` or ~~~).
 */
export function isCodeFence(rawLine: string): boolean {
  return /^(?:```|~~~)/.test(rawLine.trim());
}

/**
 * Clean accidental heading hashes inside list items or blockquotes.
 */
export function stripLeadingHashes(text: string): string {
  return text.replace(/^(?:#{1,6}\s+)+/, '').trim();
}

/**
 * Convert Markdown text into clean, human-readable plain text with zero raw syntax
 * for share cards and clipboard copying (e.g. pasting into WeChat/messages).
 */
export function stripMarkdownToPlainText(
  input: string,
  options?: { singleLine?: boolean }
): string {
  const singleLine = options?.singleLine ?? false;
  const lines = input.replace(/\r/g, '').split('\n');
  const out: string[] = [];

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (!trimmed) {
      if (!singleLine && out.length > 0 && out[out.length - 1] !== '') {
        out.push('');
      }
      continue;
    }

    if (isHorizontalRule(trimmed) || isCodeFence(trimmed)) {
      continue;
    }

    const heading = parseHeadingLine(trimmed);
    if (heading) {
      if (heading.text) {
        out.push(stripInlineMarkdown(heading.text));
      }
      continue;
    }

    if (trimmed.startsWith('>')) {
      const quoteBody = stripLeadingHashes(trimmed.replace(/^>+\s*/, ''));
      if (quoteBody) {
        out.push(stripInlineMarkdown(quoteBody));
      }
      continue;
    }

    const unordered = trimmed.match(/^[-*+•]\s+(.+)$/);
    if (unordered) {
      const itemText = stripInlineMarkdown(stripLeadingHashes(unordered[1]));
      if (itemText) {
        out.push(singleLine ? itemText : `• ${itemText}`);
      }
      continue;
    }

    const ordered = trimmed.match(/^(\d+)[.)]\s+(.+)$/);
    if (ordered) {
      const itemText = stripInlineMarkdown(stripLeadingHashes(ordered[2]));
      if (itemText) {
        out.push(singleLine ? itemText : `${ordered[1]}. ${itemText}`);
      }
      continue;
    }

    out.push(stripInlineMarkdown(trimmed));
  }

  const joined = singleLine
    ? out.filter(Boolean).join(' ')
    : out.join('\n').replace(/\n{3,}/g, '\n\n');

  return joined.trim();
}

function stripInlineMarkdown(text: string): string {
  return unescapeMarkdown(
    text
      .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '$1')
      .replace(/\*\*\*([^*]+)\*\*\*/g, '$1')
      .replace(/\*\*([^*]+)\*\*/g, '$1')
      .replace(/__([^_]+)__/g, '$1')
      .replace(/~~([^~]+)~~/g, '$1')
      .replace(/\*([^*\n]+)\*/g, '$1')
      .replace(/`([^`]+)`/g, '$1')
      // Strip any dangling/unclosed emphasis markers
      .replace(/\*\*|__/g, '')
  ).trim();
}
