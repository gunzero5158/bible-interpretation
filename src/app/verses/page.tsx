import type { Metadata } from 'next';
import { VersesCatalogClient } from '@/components/VersesCatalogClient';
import { SITE_NAME, SITE_URL } from '@/lib/site';
import { DAILY_VERSE_COUNT, getVerseSummaries } from '@/lib/verses';

export const metadata: Metadata = {
  title: `经典经文伴读典藏（${DAILY_VERSE_COUNT} 篇）· 圣经金句与通俗解读合集`,
  description: `精选 ${DAILY_VERSE_COUNT} 篇历代最温暖人心的圣经金句与平实易懂的伴读解读，涵盖平安与解压、安慰与疗愈、力量与盼望、智慧与抉择、爱与关系、信心与感恩、晨祷与晚安、婚姻与亲子、成长与品格、低谷与更新、认识耶稣与福音、诗篇与箴言十二大主题，免费免等待即刻静心阅读。`,
  alternates: {
    canonical: '/verses',
  },
  openGraph: {
    title: `经典经文伴读典藏（${DAILY_VERSE_COUNT} 篇） | ${SITE_NAME}`,
    description: `精选 ${DAILY_VERSE_COUNT} 篇十二大主题圣经金句与温暖通俗伴读，免费即刻阅读。`,
    url: `${SITE_URL}/verses`,
    images: [{ url: '/opengraph-image.png', width: 1200, height: 630, alt: SITE_NAME }],
  },
};

const collectionJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: `经典经文伴读典藏 | ${SITE_NAME}`,
  url: `${SITE_URL}/verses`,
  numberOfItems: DAILY_VERSE_COUNT,
};

export default function VersesPage() {
  const summaries = getVerseSummaries();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />
      <VersesCatalogClient summaries={summaries} />
    </>
  );
}
