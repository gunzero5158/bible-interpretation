'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface ScriptureMarkdownProps {
  content: string;
  className?: string;
}

function renderInlineFormatting(text: string): React.ReactNode[] {
  const tokens = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g);
  return tokens.map((token, idx) => {
    if (token.startsWith('**') && token.endsWith('**') && token.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-foreground">
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith('*') && token.endsWith('*') && token.length > 2) {
      return (
        <em key={idx} className="italic text-foreground/90">
          {token.slice(1, -1)}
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
    return token;
  });
}

/**
 * Lightweight, streaming-friendly Markdown renderer styled for sacred commentary.
 */
export function ScriptureMarkdown({ content, className }: ScriptureMarkdownProps) {
  const lines = content.split('\n');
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

    if (line.startsWith('>')) {
      flushList(`quote-${index}`);
      quoteLines.push(line.replace(/^>\s?/, ''));
      return;
    }
    flushQuote(`line-${index}`);

    const headingMatch = line.match(/^(#{1,4})\s+(.+)$/);
    if (headingMatch) {
      flushList(`heading-${index}`);
      elements.push(
        <h4
          key={`h-${index}`}
          className="mt-5 mb-2 flex items-center gap-2 text-base md:text-lg font-semibold text-foreground tracking-wide"
        >
          <span className="inline-block h-1.5 w-1.5 rotate-45 bg-gold shrink-0" aria-hidden="true" />
          <span>{renderInlineFormatting(headingMatch[2])}</span>
        </h4>
      );
      return;
    }

    const unorderedMatch = line.match(/^[-*•]\s+(.+)$/);
    if (unorderedMatch) {
      if (listItems && listItems.ordered) {
        flushList(`switch-${index}`);
      }
      if (!listItems) {
        listItems = { ordered: false, items: [] };
      }
      listItems.items.push(unorderedMatch[1]);
      return;
    }

    const orderedMatch = line.match(/^\d+\.\s+(.+)$/);
    if (orderedMatch) {
      if (listItems && !listItems.ordered) {
        flushList(`switch-${index}`);
      }
      if (!listItems) {
        listItems = { ordered: true, items: [] };
      }
      listItems.items.push(orderedMatch[1]);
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
