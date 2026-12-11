import type { Metadata } from 'next';
import { SITE_NAME, SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: '倾诉心事与分享温暖 · 基于圣经的心灵陪伴',
  description:
    '心里疲惫、焦虑或迷茫时，在这里安静写下心事，在圣经里寻找安慰与平安；也可温柔构思向亲友分享信仰与查经的温暖思路。',
  alternates: {
    canonical: '/counsel',
  },
  openGraph: {
    title: `倾诉心事与分享温暖 | ${SITE_NAME}`,
    description:
      '在圣经里寻找心灵安慰与平安，或准备自然温柔的信仰分享与查经思路。',
    url: `${SITE_URL}/counsel`,
    images: [{ url: '/opengraph-image.png', width: 1200, height: 630, alt: SITE_NAME }],
  },
};

export default function CounselLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
