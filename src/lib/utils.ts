import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Locale, translations } from './translations';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const MONTH_KEYS = [
  'january', 'february', 'march', 'april', 'may', 'june',
  'july', 'august', 'september', 'october', 'november', 'december'
] as const;

export function formatDate(date: string, locale: Locale = 'es'): string {
  const dateObj = new Date(date);
  const year = dateObj.getFullYear();
  const monthIndex = dateObj.getMonth();
  const monthKey = MONTH_KEYS[monthIndex] as keyof typeof translations.es.months;
  
  const monthName = translations[locale].months[monthKey];
  
  if (locale === 'en') {
    return `${monthName} ${year}`;
  }
  
  return `${monthName} de ${year}`;
}

export function getRelativeTime(date: string): string {
  const now = new Date();
  const targetDate = new Date(date);
  const diffInMonths = (now.getFullYear() - targetDate.getFullYear()) * 12 + (now.getMonth() - targetDate.getMonth());
  
  if (diffInMonths < 12) {
    return `${diffInMonths} meses`;
  }
  
  const years = Math.floor(diffInMonths / 12);
  const months = diffInMonths % 12;
  
  if (months === 0) {
    return `${years} ${years === 1 ? 'año' : 'años'}`;
  }
  
  return `${years} ${years === 1 ? 'año' : 'años'} ${months} meses`;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
