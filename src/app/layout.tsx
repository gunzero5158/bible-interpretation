import type { Metadata, Viewport } from 'next';
import { ThemeProvider } from '@/components/ThemeProvider';
import { I18nProvider } from '@/hooks/I18nProvider';
import { SupportDialogProvider } from '@/components/SupportDialog';
import { Navigation } from '@/components/Navigation';
import { MobileBottomNav } from '@/components/MobileBottomNav';
import { MobileAppBridge } from '@/components/MobileAppBridge';
import { Footer } from '@/components/Footer';
import { Toaster } from '@/components/ui/sonner';
import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_NAME_EN,
  SITE_TITLE,
  SITE_URL,
} from '@/lib/site';
import './globals.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f8f4eb' },
    { media: '(prefers-color-scheme: dark)', color: '#0e131e' },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    '微光圣言',
    '圣经解读',
    '圣经伴读',
    '每日经文',
    '基督教灵修',
    '圣经经文安慰',
    '诗篇解读',
    '福音分享',
    'Light of the Word',
    'Lamp of the Word',
    'Bible Study',
    'Christian Devotional',
  ],
  authors: [{ name: `${SITE_NAME} (${SITE_NAME_EN})`, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: `${SITE_NAME} · ${SITE_NAME_EN}`,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    locale: 'zh_CN',
    alternateLocale: ['zh_TW', 'en_US', 'ja_JP', 'ko_KR'],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
};

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: `${SITE_NAME} · ${SITE_NAME_EN}`,
  alternateName: ['微光圣言', '微光聖言', 'Light of the Word', 'Lamp of the Word'],
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  inLanguage: ['zh-CN', 'zh-TW', 'en', 'ja', 'ko'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col parchment-surface">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          storageKey="bible-app-theme"
        >
          <I18nProvider>
            <SupportDialogProvider>
              <MobileAppBridge />
              <Navigation />
              <main className="flex-1 flex flex-col pb-[calc(4.75rem+env(safe-area-inset-bottom,0px))] md:pb-0">
                {children}
              </main>
              <Footer />
              <MobileBottomNav />
              <Toaster
                position="bottom-center"
                toastOptions={{
                  className: 'mb-16 md:mb-0',
                }}
              />
            </SupportDialogProvider>
          </I18nProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
