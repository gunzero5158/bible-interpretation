import type { Metadata } from 'next';
import { Inspector } from 'react-dev-inspector';
import { I18nProvider } from '@/hooks/I18nProvider';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: '圣经解读 | Bible Interpretation',
    template: '%s | 圣经解读',
  },
  description:
    '为基督徒打造的圣经学习平台，提供每日经文推荐、经文解读和经文解惑服务，用神的话语指引您的人生道路。',
  keywords: [
    '圣经',
    '基督教',
    '经文解读',
    '每日经文',
    'Bible',
    'Christianity',
    'Scripture',
  ],
  authors: [{ name: 'Bible App' }],
  generator: 'Coze Code',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const isDev = process.env.COZE_PROJECT_ENV === 'DEV';

  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <head>
        <style>{`
          @import url('https://fonts.googleapis.cn/css2?family=Noto+Serif+SC:wght@400;500;600;700&display=swap');
          @import url('https://fonts.googleapis.cn/css2?family=Playfair+Display:wght@400;500;600;700&display=swap');
        `}</style>
      </head>
      <body className={`antialiased font-serif`}>
        {isDev && <Inspector />}
        <I18nProvider>
          {children}
        </I18nProvider>
      </body>
    </html>
  );
}
