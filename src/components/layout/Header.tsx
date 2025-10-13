'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useTranslations } from '@/hooks/useTranslations';
import { Globe, Sun, Moon } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';

const THEME_STORAGE_KEY = 'theme';

interface NavItem {
  href: string;
  label: string;
}

export function Header() {
  const [isDark, setIsDark] = useState(false);
  const { t, locale, changeLocale } = useTranslations();

  useEffect(() => {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleTheme = useCallback(() => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    
    if (newTheme) {
      document.documentElement.classList.add('dark');
      localStorage.setItem(THEME_STORAGE_KEY, 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem(THEME_STORAGE_KEY, 'light');
    }
  }, [isDark]);

  const toggleLocale = useCallback(() => {
    const nextLocale = locale === 'es' ? 'en' : 'es';
    changeLocale(nextLocale);
  }, [locale, changeLocale]);

  const navItems: NavItem[] = useMemo(() => [
    { href: '#experience', label: t('nav.experience') },
    { href: '#projects', label: t('nav.projects') },
    { href: '#contact', label: t('nav.contact') },
  ], [t]);

  const languageButtonTitle = useMemo(() => 
    locale === 'es' ? 'Switch to English' : 'Cambiar a Español', 
    [locale]
  );

  const languageButtonText = useMemo(() => 
    locale === 'es' ? 'EN' : 'ES', 
    [locale]
  );

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-700 z-50">
      <Container>
        <div className="flex items-center justify-center h-16">
          <nav className="flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200 font-medium"
              >
                {item.label}
              </a>
            ))}
            
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={toggleTheme}
              className="p-2 text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400"
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </Button>

            <Button 
              variant="ghost" 
              size="sm" 
              onClick={toggleLocale}
              className="text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 flex items-center gap-1"
              title={languageButtonTitle}
              aria-label={languageButtonTitle}
            >
              <Globe className="w-4 h-4" />
              <span className="text-xs font-medium uppercase">{languageButtonText}</span>
            </Button>
          </nav>
        </div>
      </Container>
    </header>
  );
}
