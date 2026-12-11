import type { Metadata } from 'next';
import { VersesCatalogClient } from '@/components/VersesCatalogClient';
import { SITE_NAME, SITE_URL } from '@/lib/site';
import { DAILY_VERSES } from '@/lib/verses';

export const metadata: Metadata = {
  title: '经典经文伴读典藏 · 圣经金句与通俗解读合集',
  description:
    '精选 34 篇历代最温暖人心的圣经金句与平实易懂的伴读解读（约翰福音 3:16、诗篇 23 篇、腓立比书 4:6-7、马太福音 11:28 等），免费免等待即刻静心阅读。',
  alternates: {
    canonical: '/verses',
  },
  openGraph: {
    title: `经典经文伴读典藏 | ${SITE_NAME}`,
    description:
      '精选 34 篇历代最温暖人心的圣经金句与平实易懂的伴读解读，免费即刻阅读。',
    url: `${SITE_URL}/verses`,
    images: [{ url: '/opengraph-image.png', width: 1200, height: 630, alt: SITE_NAME }],
  },
};

const collectionJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: `经典经文伴读典藏 | ${SITE_NAME}`,
  url: `${SITE_URL}/verses`,
  numberOfItems: DAILY_VERSES.length,
};

export default function VersesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />
      <VersesCatalogClient />
    </>
  );
}
