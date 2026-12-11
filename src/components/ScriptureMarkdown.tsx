'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import {
  isCodeFence,
  isHorizontalRule,
  parseHeadingLine,
  stripLeadingHashes,
  unescapeMarkdown,
} from '@/lib/markdown';

interface ScriptureMarkdownProps {
  content: string;
  className?: string;
}

const INLINE_TOKEN_RE =
  /(\[[^\]]+\]\(https?:\/\/[^)\s]+\)|\*\*\*[^*\n]+\*\*\*|\*\*[^*\n]+\*\*|__[^_\n]+__|~~[^~\n]+~~|\*[^*\n]+\*|`[^`\n]+`)/g;

function renderInlineFormatting(rawText: string): React.ReactNode[] {
  // Remove dangling trailing bold markers during SSE streaming so users don't see raw "**".
  const text = rawText.replace(/(\*\*|__)\s*$/, '');
  const tokens = text.split(INLINE_TOKEN_RE);

  return tokens.map((token, idx) => {
    if (!token) return null;

    const linkMatch = token.match(/^\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)$/);
    if (linkMatch) {
      return (
        <a
          key={idx}
          href={linkMatch[2]}
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-gold/60 underline-offset-4 text-primary hover:text-primary/80 transition-colors"
        >
          {unescapeMarkdown(linkMatch[1])}
        </a>
      );
    }

    if (token.startsWith('***') && token.endsWith('***') && token.length > 6) {
      return (
        <strong key={idx} className="font-semibold italic text-foreground">
          {unescapeMarkdown(token.slice(3, -3))}
        </strong>
      );
    }

    if (
      ((token.startsWith('**') && token.endsWith('**')) ||
        (token.startsWith('__') && token.endsWith('__'))) &&
      token.length > 4
    ) {
      return (
        <strong key={idx} className="font-semibold text-foreground">
          {unescapeMarkdown(token.slice(2, -2))}
        </strong>
      );
    }

    if (token.startsWith('~~') && token.endsWith('~~') && token.length > 4) {
      return (
        <del key={idx} className="text-muted-foreground">
          {unescapeMarkdown(token.slice(2, -2))}
        </del>
      );
    }

    if (token.startsWith('*') && token.endsWith('*') && token.length > 2) {
      return (
        <em key={idx} className="italic text-foreground/90">
          {unescapeMarkdown(token.slice(1, -1))}
        </em>
      );
    }

    if (token.startsWith('`') && token.endsWith('`') && token.length > 2) {
      return (
        <code
          key={idx}
          className="font-mono text-xs px-1.5 py-0.5 rounded bg-muted text-foreground/90 border border-border/60"
        >
          {token.slice(1, -1)}
        </code>
      );
    }

    // Strip stray unmatched "**" or "__" markers that can occur from malformed model output.
    return unescapeMarkdown(token.replace(/\*\*|__/g, ''));
  });
}

/**
 * Lightweight, streaming-friendly Markdown renderer styled for sacred commentary.
 */
export function ScriptureMarkdown({ content, className }: ScriptureMarkdownProps) {
  const lines = content.replace(/\r/g, '').split('\n');
  const elements: React.ReactNode[] = [];
  let listItems: { ordered: boolean; items: string[] } | null = null;
  let quoteLines: string[] = [];

  const flushList = (keyPrefix: string) => {
    if (!listItems) return;
    const Tag = listItems.ordered ? 'ol' : 'ul';
    elements.push(
      <Tag
        key={`${keyPrefix}-list`}
        className={cn(
          'my-3 space-y-2 pl-5 text-foreground/85',
          listItems.ordered ? 'list-decimal' : 'list-disc marker:text-primary/70'
        )}
      >
        {listItems.items.map((item, i) => (
          <li key={i} className="leading-relaxed">
            {renderInlineFormatting(item)}
          </li>
        ))}
      </Tag>
    );
    listItems = null;
  };

  const flushQuote = (keyPrefix: string) => {
    if (quoteLines.length === 0) return;
    elements.push(
      <blockquote
        key={`${keyPrefix}-quote`}
        className="my-4 border-l-3 border-crimson/70 bg-secondary/45 dark:bg-secondary/35 rounded-r-lg px-4 py-3 text-foreground/90 italic leading-relaxed"
      >
        {quoteLines.map((q, i) => (
          <p key={i} className={i > 0 ? 'mt-2' : undefined}>
            {renderInlineFormatting(q)}
          </p>
        ))}
      </blockquote>
    );
    quoteLines = [];
  };

  lines.forEach((rawLine, index) => {
    const line = rawLine.trim();

    if (!line) {
      flushList(`empty-${index}`);
      flushQuote(`empty-${index}`);
      return;
    }

    if (isCodeFence(line)) {
      flushList(`fence-${index}`);
      flushQuote(`fence-${index}`);
      return;
    }

    if (isHorizontalRule(line)) {
      flushList(`hr-${index}`);
      flushQuote(`hr-${index}`);
      elements.push(
        <hr
          key={`hr-${index}`}
          className="my-5 border-0 h-px bg-gradient-to-r from-transparent via-gold/45 to-transparent"
        />
      );
      return;
    }

    if (line.startsWith('>')) {
      flushList(`quote-${index}`);
      const quoteBody = stripLeadingHashes(line.replace(/^>+\s*/, ''));
      if (quoteBody) {
        quoteLines.push(quoteBody);
      }
      return;
    }
    flushQuote(`line-${index}`);

    const heading = parseHeadingLine(line);
    if (heading) {
      flushList(`heading-${index}`);
      if (!heading.text) {
        return;
      }
      elements.push(
        <h4
          key={`h-${index}`}
          className="mt-5 mb-2 flex items-center gap-2 text-base md:text-lg font-semibold text-foreground tracking-wide"
        >
          <span className="inline-block h-1.5 w-1.5 rotate-45 bg-gold shrink-0" aria-hidden="true" />
          <span>{renderInlineFormatting(heading.text)}</span>
        </h4>
      );
      return;
    }

    const unorderedMatch = line.match(/^[-*+•]\s+(.+)$/);
    if (unorderedMatch) {
      if (listItems && listItems.ordered) {
        flushList(`switch-${index}`);
      }
      if (!listItems) {
        listItems = { ordered: false, items: [] };
      }
      listItems.items.push(stripLeadingHashes(unorderedMatch[1]));
      return;
    }

    const orderedMatch = line.match(/^\d+[.)]\s+(.+)$/);
    if (orderedMatch) {
      if (listItems && !listItems.ordered) {
        flushList(`switch-${index}`);
      }
      if (!listItems) {
        listItems = { ordered: true, items: [] };
      }
      listItems.items.push(stripLeadingHashes(orderedMatch[1]));
      return;
    }

    flushList(`para-${index}`);

    const isQuotedVerse =
      (line.startsWith('“') && line.includes('”')) ||
      (line.startsWith('"') && line.includes('"') && line.length > 16);

    if (isQuotedVerse) {
      elements.push(
        <blockquote
          key={`vq-${index}`}
          className="my-4 border-l-3 border-primary/70 bg-primary/5 rounded-r-lg px-4 py-2.5 text-foreground/90 italic leading-relaxed"
        >
          {renderInlineFormatting(line)}
        </blockquote>
      );
      return;
    }

    elements.push(
      <p key={`p-${index}`} className="my-2.5 leading-relaxed text-foreground/85">
        {renderInlineFormatting(line)}
      </p>
    );
  });

  flushList('end');
  flushQuote('end');

  return <div className={cn('text-[15.5px] md:text-base', className)}>{elements}</div>;
}
