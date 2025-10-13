'use client';

import { useTranslations } from '@/hooks/useTranslations';
import { Container } from '@/components/ui/Container';
import { Github, Linkedin } from 'lucide-react';

export function Footer() {
  const { t } = useTranslations();
  const currentYear = new Date().getFullYear();
  
  const socialLinks = [
    { href: 'https://github.com/JeanCharlie', icon: Github, label: 'GitHub' },
    { href: 'https://www.linkedin.com/in/jeankarlo-santana-romero/', icon: Linkedin, label: 'LinkedIn' },
  ];

  return (
        <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
      <Container>
        <div className="py-8">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="text-gray-600 dark:text-gray-400 text-sm">
              &copy; {currentYear} Jeankarlo Santana. {t('footer.rights')}
            </div>

            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                  aria-label={label}
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
