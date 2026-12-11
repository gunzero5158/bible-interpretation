'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from 'next-themes';
import { useTranslation } from '@/hooks/I18nProvider';
import type { Language } from '@/lib/i18n';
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
import { BookMarked, BookOpen, Globe, Heart, Home, MessageCircle, Moon, Sun } from 'lucide-react';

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

  const isDark = mounted && resolvedTheme === 'dark';

  const handleToggleTheme = () => {
    setTheme(isDark ? 'light' : 'dark');
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gold/25 bg-background/90 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-primary/10 text-primary transition-colors group-hover:bg-primary/15">
            <SacredCrossEmblem className="h-5 w-5" />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-xl font-bold tracking-wide text-foreground leading-none">
              {t('siteName')}
            </span>
            <span className="hidden sm:block font-ui text-[11px] tracking-wide text-muted-foreground mt-1">
              {t('siteTaglineShort')}
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-2" aria-label="Main navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.href === '/'
                ? pathname === '/'
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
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

        <div className="flex items-center gap-1.5">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={openSupportDialog}
            aria-label={t('supportNavBtn')}
            className="gap-1.5 font-ui text-xs text-crimson hover:text-crimson hover:bg-crimson/10"
          >
            <Heart className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">{t('supportNavBtn')}</span>
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleToggleTheme}
            aria-label={t('toggleTheme')}
            title={isDark ? t('themeLight') : t('themeDark')}
            className="gap-1.5 font-ui text-xs text-muted-foreground hover:text-foreground"
          >
            {isDark ? (
              <Sun className="h-4 w-4 text-gold" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4 text-primary" aria-hidden="true" />
            )}
            <span className="hidden lg:inline">
              {mounted ? (isDark ? t('themeDark') : t('themeLight')) : t('themeLight')}
            </span>
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className="gap-1.5 font-ui text-xs border-gold/30 bg-card/60 hover:bg-secondary/70"
              >
                <Globe className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                <span className="hidden sm:inline">
                  {mounted ? languages.find(([l]) => l === language)?.[1] : t('language')}
                </span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="font-ui">
              {languages.map(([code, name]) => (
                <DropdownMenuItem
                  key={code}
                  onClick={() => setLanguage(code as Language)}
                  className={cn(
                    'cursor-pointer',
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

      {/* Mobile Navigation */}
      <nav
        className="md:hidden border-t border-border/60 px-2 py-1.5 bg-background/95"
        aria-label="Mobile navigation"
      >
        <div className="flex items-center justify-around">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.href === '/'
                ? pathname === '/'
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.key}
                href={item.href}
                className={cn(
                  'flex flex-col items-center gap-1 rounded-md px-2.5 py-1.5 min-w-[68px] font-ui transition-colors',
                  isActive ? 'text-primary bg-primary/10 font-medium' : 'text-muted-foreground'
                )}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span className="text-[11px]">{t(item.key)}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
