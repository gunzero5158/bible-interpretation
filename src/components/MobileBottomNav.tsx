'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslation } from '@/hooks/I18nProvider';
import { triggerLightHaptic } from '@/lib/native';
import { cn } from '@/lib/utils';
import { BookMarked, BookOpen, Home, MessageCircle } from 'lucide-react';

const navItems = [
  { href: '/', key: 'home', icon: Home },
  { href: '/verses', key: 'verses', icon: BookMarked },
  { href: '/interpret', key: 'interpret', icon: BookOpen },
  { href: '/counsel', key: 'counsel', icon: MessageCircle },
];

/**
 * Material 3 Android-style persistent bottom navigation bar for phone screens (< md).
 * Automatically hides while the soft keyboard is visible so inputs remain unobstructed.
 */
export function MobileBottomNav() {
  const { t, language } = useTranslation();
  const pathname = usePathname();
  const [keyboardVisible, setKeyboardVisible] = useState(false);

  const getTabLabel = (key: string): string => {
    if (language === 'en') {
      if (key === 'verses') return 'Library';
      if (key === 'interpret') return 'Study';
      if (key === 'counsel') return 'Counsel';
    }
    return t(key);
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const vv = window.visualViewport;
    const baselineHeight = window.innerHeight;

    const checkViewport = () => {
      if (!vv) return;
      const ratio = vv.height / Math.max(baselineHeight, window.innerHeight);
      setKeyboardVisible(ratio < 0.78);
    };

    const handleFocusIn = (event: FocusEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        setKeyboardVisible(true);
      }
    };

    const handleFocusOut = () => {
      setTimeout(() => {
        const active = document.activeElement as HTMLElement | null;
        if (
          !active ||
          (active.tagName !== 'INPUT' &&
            active.tagName !== 'TEXTAREA' &&
            !active.isContentEditable)
        ) {
          setKeyboardVisible(false);
        }
      }, 120);
    };

    vv?.addEventListener('resize', checkViewport);
    window.addEventListener('focusin', handleFocusIn);
    window.addEventListener('focusout', handleFocusOut);

    return () => {
      vv?.removeEventListener('resize', checkViewport);
      window.removeEventListener('focusin', handleFocusIn);
      window.removeEventListener('focusout', handleFocusOut);
    };
  }, []);

  if (keyboardVisible) return null;

  return (
    <nav
      aria-label="Bottom navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-50 border-t border-gold/25 bg-background shadow-[0_-6px_24px_-12px_rgba(36,27,20,0.22)] dark:shadow-[0_-8px_24px_-12px_rgba(0,0,0,0.75)] safe-bottom"
    >
      <div className="grid grid-cols-4 h-16 max-w-lg mx-auto px-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const normalizedPath = pathname.replace(/\/+$/, '') || '/';
          const isActive =
            item.href === '/'
              ? normalizedPath === '/'
              : normalizedPath === item.href ||
                normalizedPath.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.key}
              href={item.href}
              onClick={() => void triggerLightHaptic()}
              aria-current={isActive ? 'page' : undefined}
              className={cn(
                'flex flex-col items-center justify-center gap-1 min-h-[48px] font-ui transition-colors active:scale-95',
                isActive ? 'text-primary font-semibold' : 'text-muted-foreground'
              )}
            >
              <span
                className={cn(
                  'flex items-center justify-center h-7 w-14 rounded-full transition-all duration-200',
                  isActive ? 'bg-primary/15 text-primary' : 'bg-transparent'
                )}
              >
                <Icon
                  className={cn('h-[19px] w-[19px]', isActive && 'stroke-[2.3]')}
                  aria-hidden="true"
                />
              </span>
              <span className="text-[11px] leading-none truncate max-w-[82px]">
                {getTabLabel(item.key)}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
