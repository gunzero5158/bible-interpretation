import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  DAILY_VERSES,
  getAllVerseIds,
  getVerseEntryById,
} from '@/lib/verses';
import { stripMarkdownToPlainText } from '@/lib/markdown';
import { SITE_NAME, SITE_URL } from '@/lib/site';
import { VerseDetailClient } from '@/components/VerseDetailClient';

interface VersePageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return getAllVerseIds().map((id) => ({ id }));
}

export async function generateMetadata({
  params,
}: VersePageProps): Promise<Metadata> {
  const { id } = await params;
  const found = getVerseEntryById(id);
  if (!found) {
    return { title: '经文未找到' };
  }

  const { entry } = found;
  const zhRef = entry.ref['zh-CN'];
  const enRef = entry.ref.en;
  const zhTheme = entry.theme['zh-CN'];
  const plainReflection = stripMarkdownToPlainText(entry.reflection['zh-CN'], {
    singleLine: true,
  });
  const description = `${zhRef}「${entry.text['zh-CN']}」— ${plainReflection.slice(0, 110)}`;

  return {
    title: `${zhRef} 经文解读与温暖伴读（${zhTheme}）`,
    description,
    keywords: [
      zhRef,
      enRef,
      `${zhRef}解读`,
      `${zhRef}意思`,
      zhTheme,
      '圣经解读',
      '微光圣言',
    ],
    alternates: {
      canonical: `/verses/${entry.id}`,
    },
    openGraph: {
      type: 'article',
      url: `${SITE_URL}/verses/${entry.id}`,
      title: `${zhRef}（${zhTheme}）— ${SITE_NAME}`,
      description,
      images: [{ url: '/opengraph-image.png', width: 1200, height: 630, alt: `${zhRef} — ${SITE_NAME}` }],
    },
  };
}

export default async function VerseDetailPage({ params }: VersePageProps) {
  const { id } = await params;
  const found = getVerseEntryById(id);
  if (!found) {
    notFound();
  }

  const { index, entry } = found;
  const total = DAILY_VERSES.length;
  const prevEntry = DAILY_VERSES[(index - 1 + total) % total];
  const nextEntry = DAILY_VERSES[(index + 1) % total];

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: `${entry.ref['zh-CN']} 经文解读与温暖伴读（${entry.theme['zh-CN']}）`,
    description: `${entry.ref['zh-CN']}：${entry.text['zh-CN']}`,
    mainEntityOfPage: `${SITE_URL}/verses/${entry.id}`,
    inLanguage: ['zh-CN', 'zh-TW', 'en', 'ja', 'ko'],
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <VerseDetailClient
        entry={entry}
        prev={{ id: prevEntry.id, ref: prevEntry.ref }}
        next={{ id: nextEntry.id, ref: nextEntry.ref }}
      />
    </>
  );
}
