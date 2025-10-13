'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Github, Linkedin } from 'lucide-react';
import { useTranslations } from '@/hooks/useTranslations';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Heading } from '@/components/ui/Heading';

interface SocialLink {
  href: string;
  icon: typeof Github;
  label: string;
}

const SOCIAL_LINKS: SocialLink[] = [
  { href: 'https://github.com/JeanCharlie', icon: Github, label: 'GitHub' },
  { href: 'https://www.linkedin.com/in/jeankarlo-santana-romero/', icon: Linkedin, label: 'LinkedIn' },
];

const AVATAR_ALT = 'Jeankarlo Santana - Ingeniero de Software';

export function Hero() {
  const { t } = useTranslations();

  return (
    <section id="home" className="bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 pt-40 pb-16">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start max-w-5xl mx-auto">
          {/* Mobile: Profile Picture First */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:hidden flex justify-start mb-6"
          >
            <div className="w-24 h-24 rounded-full overflow-hidden shadow-lg">
              <Image
                src="/images/avatar.jpeg"
                alt={AVATAR_ALT}
                width={96}
                height={96}
                quality={100}
                className="object-cover w-full h-full"
                priority
              />
            </div>
          </motion.div>

          {/* Left Content - More Space */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="space-y-2">
              <Heading as="h1" size="4xl" className="text-gray-900 dark:text-white font-bold leading-tight">
                {t('hero.greeting')}
              </Heading>
            </div>

            <div className="space-y-4 text-gray-700 dark:text-gray-300">
              <p>{t('hero.description1')}</p>
              <p>{t('hero.description2')}</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a 
                href={SOCIAL_LINKS[1]?.href} 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label={`${SOCIAL_LINKS[1]?.label} - ${t('hero.viewLinkedIn')}`}
              >
                <Button size="lg" className="flex items-center justify-center space-x-2 bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-200">
                  <Linkedin className="w-5 h-5" />
                  <span>{t('hero.viewLinkedIn')}</span>
                </Button>
              </a>
              
              <a 
                href={SOCIAL_LINKS[0]?.href} 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label={`${SOCIAL_LINKS[0]?.label} - ${t('hero.viewGitHub')}`}
              >
                <Button variant="outline" size="lg" className="flex items-center justify-center space-x-2 border-gray-900 dark:border-gray-100 text-gray-900 dark:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-800">
                  <Github className="w-5 h-5" />
                  <span>{t('hero.viewGitHub')}</span>
                </Button>
              </a>
            </div>
          </motion.div>

          {/* Desktop: Right Content - Profile Picture */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden lg:flex lg:col-span-1 justify-start"
          >
            <div className="w-64 h-80 rounded-2xl overflow-hidden shadow-lg">
              <Image
                src="/images/avatar.jpeg"
                alt={AVATAR_ALT}
                width={256}
                height={320}
                quality={100}
                className="object-cover w-full h-full"
                priority
              />
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
