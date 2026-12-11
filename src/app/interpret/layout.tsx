import type { Metadata } from 'next';
import { SITE_NAME, SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: '一起读懂圣经 · 经文逐节伴读',
  description:
    '输入任意圣经章节或打动你的经文，用温暖平实的话语陪你读懂经文含义、历史背景与日常安慰。',
  alternates: {
    canonical: '/interpret',
  },
  openGraph: {
    title: `一起读懂圣经 | ${SITE_NAME}`,
    description:
      '输入任意圣经章节或打动你的经文，用温暖平实的话语陪你读懂经文含义、历史背景与日常安慰。',
    url: `${SITE_URL}/interpret`,
    images: [{ url: '/opengraph-image.png', width: 1200, height: 630, alt: SITE_NAME }],
  },
};

export default function InterpretLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
