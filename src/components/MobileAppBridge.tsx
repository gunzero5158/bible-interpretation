'use client';

import { useEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useTheme } from 'next-themes';
import { useTranslation } from '@/hooks/I18nProvider';
import {
  isAndroidApp,
  isNativeApp,
  syncAndroidSystemBars,
} from '@/lib/native';
import { toast } from 'sonner';

/**
 * Coordinates Android/Capacitor lifecycle behaviors:
 * - Marks <html> with data-native-app for app-shell styling
 * - Syncs Android status bar & navigation bar theme with light/dark mode
 * - Handles Android hardware/gesture back button (close modal -> back -> double-tap exit)
 * - Hides native splash screen smoothly once hydrated
 */
export function MobileAppBridge() {
  const { resolvedTheme } = useTheme();
  const { t } = useTranslation();
  const pathname = usePathname();
  const router = useRouter();
  const lastBackPressRef = useRef<number>(0);

  // Mark native platform attributes on <html> and dismiss splash screen
  useEffect(() => {
    if (!isNativeApp()) return;
    const root = document.documentElement;
    root.setAttribute('data-native-app', 'true');
    if (isAndroidApp()) {
      root.setAttribute('data-platform', 'android');
    }

    import('@capacitor/splash-screen')
      .then(({ SplashScreen }) => SplashScreen.hide({ fadeOutDuration: 220 }))
      .catch(() => {
        // Ignore when splash screen plugin is unavailable
      });

    return () => {
      root.removeAttribute('data-native-app');
      root.removeAttribute('data-platform');
    };
  }, []);

  // Keep Android system status & navigation bar colors aligned with theme
  useEffect(() => {
    if (!isAndroidApp()) return;
    const isDark = resolvedTheme === 'dark';
    void syncAndroidSystemBars(isDark);
  }, [resolvedTheme]);

  // Handle Android system back button according to Android UX guidelines
  useEffect(() => {
    if (!isAndroidApp()) return;
    let removeListener: (() => Promise<void>) | null = null;

    import('@capacitor/app')
      .then(async ({ App }) => {
        const handle = await App.addListener('backButton', ({ canGoBack }) => {
          // 1. If a Radix dialog/sheet/popover is open, dismiss it first
          const openDialog = document.querySelector('[role="dialog"][data-state="open"]');
          if (openDialog) {
            document.dispatchEvent(
              new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })
            );
            return;
          }

          // 2. If we are on a sub-route (e.g. /verses/[id]), navigate back cleanly
          const normalized = pathname.replace(/\/+$/, '') || '/';
          if (normalized.startsWith('/verses/')) {
            if (canGoBack && window.history.length > 1) {
              router.back();
            } else {
              router.push('/verses');
            }
            return;
          }

          // 3. If on another primary tab, return to Home tab (Android standard)
          if (normalized !== '/') {
            router.push('/');
            return;
          }

          // 4. On Home tab: double-back within 2 seconds to exit
          const now = Date.now();
          if (now - lastBackPressRef.current < 2000) {
            void App.exitApp();
          } else {
            lastBackPressRef.current = now;
            toast(t('pressBackAgainToExit'), { duration: 1800 });
          }
        });

        removeListener = () => handle.remove();
      })
      .catch(() => {
        // Ignore on web environments
      });

    return () => {
      if (removeListener) {
        void removeListener();
      }
    };
  }, [pathname, router, t]);

  return null;
}
