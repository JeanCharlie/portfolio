import { HTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  spacing?: 'sm' | 'md' | 'lg' | 'xl';
  background?: 'default' | 'muted' | 'primary';
}

const Section = forwardRef<HTMLElement, SectionProps>(
  ({ className, spacing = 'lg', background = 'default', children, ...props }, ref) => {
    const spacings = {
      sm: 'py-8 sm:py-12',
      md: 'py-12 sm:py-16',
      lg: 'py-16 sm:py-20',
      xl: 'py-20 sm:py-24',
    };

    const backgrounds = {
      default: 'bg-white dark:bg-gray-900',
      muted: 'bg-gray-50 dark:bg-gray-800',
      primary: 'bg-primary-50 dark:bg-primary-900/20',
    };

    return (
      <section
        ref={ref}
        className={cn(
          'w-full',
          spacings[spacing],
          backgrounds[background],
          className
        )}
        {...props}
      >
        {children}
      </section>
    );
  }
);

Section.displayName = 'Section';

export { Section };
