'use client';

import { useEffect, useRef, useState } from 'react';
import { useTranslation } from '@/hooks/I18nProvider';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Check, Copy, Download } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

interface ShareCardDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  bodyText: string;
  excerpt?: string;
}

type CardStyle = 'morning' | 'sanctuary';

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const lines: string[] = [];
  const paragraphs = text.replace(/\r/g, '').split('\n');

  for (const para of paragraphs) {
    const trimmed = para.trim();
    if (!trimmed) continue;
    let currentLine = '';

    // Split by characters so both CJK and Latin scripts wrap cleanly.
    for (const char of Array.from(trimmed)) {
      const candidate = currentLine + char;
      if (ctx.measureText(candidate).width > maxWidth && currentLine.length > 0) {
        lines.push(currentLine.trimEnd());
        currentLine = char === ' ' ? '' : char;
      } else {
        currentLine = candidate;
      }
    }
    if (currentLine.trim()) {
      lines.push(currentLine.trimEnd());
    }
  }
  return lines;
}

function stripMarkdown(input: string): string {
  return input
    .replace(/^#{1,4}\s+/gm, '')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/^>\s?/gm, '')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\n{2,}/g, ' ')
    .trim();
}

export function ShareCardDialog({
  open,
  onOpenChange,
  title,
  bodyText,
  excerpt,
}: ShareCardDialogProps) {
  const { t } = useTranslation();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [cardStyle, setCardStyle] = useState<CardStyle>('morning');
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;

    const canvas = canvasRef.current || document.createElement('canvas');
    canvasRef.current = canvas;
    canvas.width = 1080;
    canvas.height = 1440;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isMorning = cardStyle === 'morning';
    const bgTop = isMorning ? '#FAF6EC' : '#101829';
    const bgBottom = isMorning ? '#EFE6D2' : '#18243B';
    const inkPrimary = isMorning ? '#241B14' : '#F4EEE0';
    const inkMuted = isMorning ? '#6A5A49' : '#B9AE9A';
    const goldColor = isMorning ? '#B88934' : '#DFB96B';
    const crimsonColor = isMorning ? '#7D2929' : '#D9827B';

    // Background gradient
    const grad = ctx.createLinearGradient(0, 0, 0, 1440);
    grad.addColorStop(0, bgTop);
    grad.addColorStop(1, bgBottom);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1080, 1440);

    // Subtle rose window geometry behind center
    ctx.save();
    ctx.translate(540, 420);
    ctx.strokeStyle = isMorning ? 'rgba(184, 137, 52, 0.10)' : 'rgba(223, 185, 107, 0.11)';
    ctx.lineWidth = 2;
    [130, 220, 310].forEach((r) => {
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.stroke();
    });
    for (let i = 0; i < 12; i++) {
      const rad = (i * Math.PI) / 6;
      ctx.beginPath();
      ctx.moveTo(Math.cos(rad) * 40, Math.sin(rad) * 40);
      ctx.lineTo(Math.cos(rad) * 310, Math.sin(rad) * 310);
      ctx.stroke();
    }
    ctx.restore();

    // Double manuscript border
    ctx.strokeStyle = goldColor;
    ctx.lineWidth = 3;
    ctx.strokeRect(48, 48, 984, 1344);
    ctx.lineWidth = 1.2;
    ctx.globalAlpha = 0.55;
    ctx.strokeRect(64, 64, 952, 1312);
    ctx.globalAlpha = 1;

    // Top fine-line cross emblem
    ctx.strokeStyle = goldColor;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(540, 128);
    ctx.lineTo(540, 206);
    ctx.moveTo(510, 156);
    ctx.lineTo(570, 156);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(540, 156, 20, 0, Math.PI * 2);
    ctx.lineWidth = 1.4;
    ctx.globalAlpha = 0.55;
    ctx.stroke();
    ctx.globalAlpha = 1;

    // Header label
    ctx.fillStyle = crimsonColor;
    ctx.font = '600 28px "Noto Serif SC", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(t('todaysVerse').toUpperCase(), 540, 260);

    // Main scripture quote
    ctx.fillStyle = inkPrimary;
    const bodyFontSize = bodyText.length > 90 ? 40 : 48;
    ctx.font = `600 ${bodyFontSize}px "Noto Serif SC", "Cormorant Garamond", Georgia, serif`;
    const quoteLines = wrapCanvasText(ctx, bodyText, 820).slice(0, 8);
    const lineHeight = bodyFontSize * 1.56;
    let y = 370;

    for (const line of quoteLines) {
      ctx.fillText(line, 540, y);
      y += lineHeight;
    }

    // Reference
    y += 28;
    ctx.fillStyle = goldColor;
    ctx.font = '600 32px "Noto Serif SC", Georgia, serif';
    ctx.fillText(`— ${title} —`, 540, y);

    // Excerpt reflection
    const cleanExcerpt = excerpt ? stripMarkdown(excerpt) : '';
    if (cleanExcerpt) {
      y += 72;
      ctx.strokeStyle = goldColor;
      ctx.globalAlpha = 0.4;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(320, y - 34);
      ctx.lineTo(760, y - 34);
      ctx.stroke();
      ctx.globalAlpha = 1;

      ctx.fillStyle = inkMuted;
      ctx.font = '400 27px "Noto Serif SC", Georgia, serif';
      const excerptSnippet =
        cleanExcerpt.length > 130 ? `${cleanExcerpt.slice(0, 128)}...` : cleanExcerpt;
      const excerptLines = wrapCanvasText(ctx, excerptSnippet, 780).slice(0, 4);
      for (const line of excerptLines) {
        ctx.fillText(line, 540, y);
        y += 44;
      }
    }

    // Footer colophon
    ctx.fillStyle = inkMuted;
    ctx.font = '500 24px "Noto Serif SC", Georgia, serif';
    ctx.fillText(`${t('siteName')} · ${t('siteTaglineShort')}`, 540, 1318);

    setPreviewUrl(canvas.toDataURL('image/png'));
  }, [open, cardStyle, title, bodyText, excerpt, t]);

  const handleDownload = () => {
    if (!previewUrl) return;
    const link = document.createElement('a');
    link.href = previewUrl;
    link.download = `sacred-word-${Date.now()}.png`;
    link.click();
    toast.success(t('downloadCard'));
  };

  const handleCopyText = async () => {
    const cleanExcerpt = excerpt ? `\n\n${stripMarkdown(excerpt)}` : '';
    const fullText = `“${bodyText}”\n— ${title}${cleanExcerpt}`;
    await navigator.clipboard.writeText(fullText);
    setCopied(true);
    toast.success(t('copySuccess'));
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg parchment-surface border-gold/40">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">{t('shareCardTitle')}</DialogTitle>
          <DialogDescription className="font-ui text-xs md:text-sm">
            {t('shareCardDesc')}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="flex items-center justify-center gap-2">
            <Button
              type="button"
              size="sm"
              variant={cardStyle === 'morning' ? 'default' : 'outline'}
              onClick={() => setCardStyle('morning')}
              className="font-ui text-xs"
            >
              {t('cardThemeMorning')}
            </Button>
            <Button
              type="button"
              size="sm"
              variant={cardStyle === 'sanctuary' ? 'default' : 'outline'}
              onClick={() => setCardStyle('sanctuary')}
              className="font-ui text-xs"
            >
              {t('cardThemeSanctuary')}
            </Button>
          </div>

          <div className="mx-auto max-w-[290px] overflow-hidden rounded-xl border border-gold/35 shadow-lg bg-muted/40">
            {previewUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={previewUrl}
                alt={title}
                className="w-full h-auto block"
              />
            ) : (
              <div className="aspect-[3/4] flex items-center justify-center text-sm text-muted-foreground">
                {t('loading')}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={handleCopyText}
              className={cn('gap-2 font-ui text-xs')}
            >
              {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
              {copied ? t('copySuccess') : t('copyText')}
            </Button>
            <Button type="button" onClick={handleDownload} className="gap-2 font-ui text-xs">
              <Download className="h-4 w-4" />
              {t('downloadCard')}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
