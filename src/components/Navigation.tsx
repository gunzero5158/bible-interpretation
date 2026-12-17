'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useTheme } from 'next-themes';
import { useTranslation } from '@/hooks/I18nProvider';
import type { Language } from '@/lib/i18n';
import { triggerLightHaptic } from '@/lib/native';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { SacredCrossEmblem } from '@/components/SacredOrnaments';
import { useSupportDialog } from '@/components/SupportDialog';
import { ArrowLeft, BookMarked, BookOpen, Globe, Heart, Home, MessageCircle, Moon, Sun } from 'lucide-react';

const navItems = [
  { href: '/', key: 'home', icon: Home },
  { href: '/verses', key: 'verses', icon: BookMarked },
  { href: '/interpret', key: 'interpret', icon: BookOpen },
  { href: '/counsel', key: 'counsel', icon: MessageCircle },
];

export function Navigation() {
  const { t, language, setLanguage, languages, mounted } = useTranslation();
  const { resolvedTheme, setTheme } = useTheme();
  const { openSupportDialog } = useSupportDialog();
  const pathname = usePathname();
  const router = useRouter();

  const isDark = mounted && resolvedTheme === 'dark';
  const normalizedPath = pathname.replace(/\/+$/, '') || '/';
  const isVerseDetail = normalizedPath.startsWith('/verses/');

  const handleToggleTheme = () => {
    void triggerLightHaptic();
    setTheme(isDark ? 'light' : 'dark');
  };

  const handleMobileBack = () => {
    void triggerLightHaptic();
    if (typeof window !== 'undefined' && window.history.length > 1) {
      router.back();
    } else {
      router.push('/verses');
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gold/25 bg-background/92 backdrop-blur-md safe-top">
      <div className="container mx-auto flex h-14 md:h-16 items-center justify-between px-3 md:px-4">
        <div className="flex items-center gap-2 min-w-0">
          {isVerseDetail && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={handleMobileBack}
              aria-label={t('backBtn')}
              className="md:hidden h-10 w-10 rounded-full text-foreground hover:bg-secondary/70 shrink-0"
            >
              <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            </Button>
          )}
          <Link href="/" className="flex items-center gap-2.5 md:gap-3 group min-w-0">
            <div
              className={cn(
                'flex h-9 w-9 md:h-10 md:w-10 items-center justify-center rounded-full border border-gold/40 bg-primary/10 text-primary transition-colors group-hover:bg-primary/15 shrink-0',
                isVerseDetail && 'hidden md:flex'
              )}
            >
              <SacredCrossEmblem className="h-4.5 w-4.5 md:h-5 md:w-5" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-display text-lg md:text-xl font-bold tracking-wide text-foreground leading-none truncate">
                <span className={cn(isVerseDetail && 'hidden md:inline')}>{t('siteName')}</span>
                {isVerseDetail && <span className="md:hidden">{t('interpretation')}</span>}
              </span>
              <span className="hidden sm:block font-ui text-[11px] tracking-wide text-muted-foreground mt-1">
                {t('siteTaglineShort')}
              </span>
            </div>
          </Link>
        </div>

        <nav className="hidden md:flex items-center gap-2" aria-label="Main navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.href === '/'
                ? normalizedPath === '/'
                : normalizedPath === item.href || normalizedPath.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.key}
                href={item.href}
                className={cn(
                  'relative inline-flex items-center gap-2 px-3.5 py-2 rounded-md font-ui text-sm font-medium transition-colors',
                  isActive
                    ? 'text-primary bg-primary/8'
                    : 'text-muted-foreground hover:text-foreground hover:bg-secondary/60'
                )}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{t(item.key)}</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0.5 left-3 right-3 h-0.5 rounded-full bg-gold"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-0.5 sm:gap-1.5 shrink-0">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => {
              void triggerLightHaptic();
              openSupportDialog();
            }}
            aria-label={t('supportNavBtn')}
            className="h-11 w-11 sm:w-auto sm:h-9 sm:px-2.5 rounded-full sm:rounded-md gap-1.5 font-ui text-xs text-crimson hover:text-crimson hover:bg-crimson/10"
          >
            <Heart className="h-[18px] w-[18px] sm:h-3.5 sm:w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">{t('supportNavBtn')}</span>
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleToggleTheme}
            aria-label={t('toggleTheme')}
            title={isDark ? t('themeLight') : t('themeDark')}
            className="h-11 w-11 sm:w-auto sm:h-9 sm:px-2.5 rounded-full sm:rounded-md gap-1.5 font-ui text-xs text-muted-foreground hover:text-foreground"
          >
            {isDark ? (
              <Sun className="h-[18px] w-[18px] sm:h-4 sm:w-4 text-gold" aria-hidden="true" />
            ) : (
              <Moon className="h-[18px] w-[18px] sm:h-4 sm:w-4 text-primary" aria-hidden="true" />
            )}
            <span className="hidden lg:inline">
              {mounted ? (isDark ? t('themeDark') : t('themeLight')) : t('themeLight')}
            </span>
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                aria-label={t('language')}
                className="h-11 w-11 sm:w-auto sm:h-9 sm:px-2.5 rounded-full sm:rounded-md gap-1.5 font-ui text-xs text-foreground sm:border sm:border-gold/30 sm:bg-card/60 hover:bg-secondary/70"
              >
                <Globe className="h-[18px] w-[18px] sm:h-3.5 sm:w-3.5 text-primary" aria-hidden="true" />
                <span className="hidden sm:inline">
                  {mounted ? languages.find(([l]) => l === language)?.[1] : t('language')}
                </span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="font-ui min-w-[140px]">
              {languages.map(([code, name]) => (
                <DropdownMenuItem
                  key={code}
                  onClick={() => {
                    void triggerLightHaptic();
                    setLanguage(code as Language);
                  }}
                  className={cn(
                    'cursor-pointer py-2.5 md:py-1.5',
                    language === code && 'bg-accent text-accent-foreground font-medium'
                  )}
                >
                  {name}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
