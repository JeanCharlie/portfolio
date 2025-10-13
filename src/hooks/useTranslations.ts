'use client';

import { useRouter } from 'next/navigation';
import { usePathname } from 'next/navigation';
import { useState, useEffect, useCallback, useMemo } from 'react';
import { translations, type Locale } from '@/lib/translations';

const SUPPORTED_LOCALES: Locale[] = ['es', 'en'];
const DEFAULT_LOCALE: Locale = 'es';

export function useTranslations() {
  const router = useRouter();
  const pathname = usePathname();
  const [locale, setLocale] = useState<Locale>(DEFAULT_LOCALE);
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
    const pathLocale = (pathname.split('/')[1] || DEFAULT_LOCALE) as Locale;
    if (SUPPORTED_LOCALES.includes(pathLocale)) {
      setLocale(pathLocale);
    }
  }, [pathname]);
  
  const t = useCallback((key: string): string => {
    const currentLocale = mounted ? locale : DEFAULT_LOCALE;
    const keys = key.split('.');
    let value: any = translations[currentLocale];
    
    for (const k of keys) {
      value = value?.[k];
    }
    
    return value || key;
  }, [mounted, locale]);

  const changeLocale = useCallback((newLocale: Locale) => {
    const pathWithoutLocale = pathname.replace(/^\/(es|en)/, '') || '/';
    router.push(`/${newLocale}${pathWithoutLocale}`);
  }, [router, pathname]);

  const currentLocale = useMemo(() => mounted ? locale : DEFAULT_LOCALE, [mounted, locale]);

  return {
    t,
    locale: currentLocale,
    changeLocale
  };
}
