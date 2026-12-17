'use client';

import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import type { LocalizedVerseEntry } from '@/lib/verses/types';
import { FEATURED_VERSES } from '@/lib/verses/featured';
import { VerseDetailClient } from '@/components/VerseDetailClient';
import { Spinner } from '@/components/ui/spinner';
import { Button } from '@/components/ui/button';
import { useTranslation } from '@/hooks/I18nProvider';

let cachedVerses: LocalizedVerseEntry[] | null = null;

async function loadAllVerses(): Promise<LocalizedVerseEntry[]> {
  if (cachedVerses) return cachedVerses;
  try {
    const res = await fetch('/data/verses-full.json');
    if (res.ok) {
      const data = (await res.json()) as LocalizedVerseEntry[];
      if (Array.isArray(data) && data.length > 0) {
        cachedVerses = data;
        return data;
      }
    }
  } catch {
    // Fallback to featured verses when static offline dataset is unavailable
  }
  return FEATURED_VERSES;
}

function MobileVerseDetailContent() {
  const searchParams = useSearchParams();
  const { t } = useTranslation();
  const id = (searchParams.get('id') || '').trim();
  const [verses, setVerses] = useState<LocalizedVerseEntry[] | null>(cachedVerses);

  useEffect(() => {
    let active = true;
    if (!verses) {
      void loadAllVerses().then((list) => {
        if (active) setVerses(list);
      });
    }
    return () => {
      active = false;
    };
  }, [verses]);

  if (!verses) {
    return (
      <div className="flex-1 flex items-center justify-center py-24">
        <Spinner size="lg" className="text-primary" />
      </div>
    );
  }

  const index = verses.findIndex((item) => item.id === id);
  const safeIndex = index >= 0 ? index : 0;
  const entry = verses[safeIndex];

  if (!entry) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center py-24 px-4 text-center space-y-4">
        <p className="text-muted-foreground">{t('versesEmptySearch')}</p>
        <Button asChild variant="outline">
          <Link href="/verses">{t('versesBackToList')}</Link>
        </Button>
      </div>
    );
  }

  const total = verses.length;
  const prevEntry = verses[(safeIndex - 1 + total) % total];
  const nextEntry = verses[(safeIndex + 1) % total];

  return (
    <VerseDetailClient
      entry={entry}
      prev={{ id: prevEntry.id, ref: prevEntry.ref }}
      next={{ id: nextEntry.id, ref: nextEntry.ref }}
    />
  );
}

export default function MobileVerseDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="flex-1 flex items-center justify-center py-24">
          <Spinner size="lg" className="text-primary" />
        </div>
      }
    >
      <MobileVerseDetailContent />
    </Suspense>
  );
}
