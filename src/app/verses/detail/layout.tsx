import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '经文伴读',
  robots: {
    index: false,
    follow: false,
  },
};

export default function MobileVerseDetailLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
