import type { Metadata } from 'next';
import { ThemeProvider } from '@/components/ThemeProvider';
import { I18nProvider } from '@/hooks/I18nProvider';
import { SupportDialogProvider } from '@/components/SupportDialog';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { Toaster } from '@/components/ui/sonner';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: '微光圣言 | Light of the Word — 在古老的经文里，找一点亮光与安慰',
    template: '%s | 微光圣言',
  },
  description:
    '一处面向所有人的安静读经与倾诉小屋。每天一句温暖的圣经寄语、平实易懂的经文伴读、没有评判的心事倾诉，以及真诚的福音分享思路。',
  keywords: [
    '圣经',
    '基督教',
    '经文解读',
    '每日经文',
    '灵修',
    '福音分享',
    'Bible Study',
    'Christian Devotional',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col parchment-surface">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          storageKey="bible-app-theme"
        >
          <I18nProvider>
            <SupportDialogProvider>
              <Navigation />
              <main className="flex-1 flex flex-col">{children}</main>
              <Footer />
              <Toaster position="bottom-center" />
            </SupportDialogProvider>
          </I18nProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
