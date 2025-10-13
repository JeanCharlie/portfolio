'use client';

import { motion } from 'framer-motion';
import { useTranslations } from '@/hooks/useTranslations';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { Heading } from '@/components/ui/Heading';
import { experienceData } from '@/data/experience';
import { formatDate } from '@/lib/utils';

export function Experience() {
  const { t, locale } = useTranslations();
  const experience = experienceData[locale];

  return (
        <Section id="experience" spacing="sm" background="muted">
      <Container>
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4 }}
            className="mb-16"
          >
                <Heading as="h2" size="3xl" className="mb-4 flex items-center text-gray-900 dark:text-white">
                  <span className="mr-3">💼</span>
                  {t('experience.title')}
                </Heading>
          </motion.div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-300 dark:bg-gray-600" />

            <div className="space-y-12">
              {experience.map((job, index) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="relative flex items-start space-x-8"
                >
                  {/* Timeline Dot */}
                  <div className="relative z-10 flex-shrink-0">
                    <div className="w-4 h-4 bg-primary-500 rounded-full" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="space-y-2">
                          <h3 className="text-xl font-bold text-primary-600 dark:text-primary-400">
                            {job.position}
                          </h3>
                          <h4 className="text-lg font-bold text-gray-900 dark:text-white">
                            {job.company}
                          </h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {formatDate(job.startDate, locale)} - {job.current ? t('experience.current') : formatDate(job.endDate!, locale)}
                          </p>
                    </div>
                    
                    <p className="text-gray-700 dark:text-gray-300 mt-4 leading-relaxed">
                      {job.description}
                    </p>

                    {job.projectUrl && (
                      <div className="mt-4">
                        <a 
                          href={job.projectUrl} 
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium inline-flex items-center gap-1"
                        >
                          {t('experience.learnMore')}
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                          </svg>
                        </a>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
