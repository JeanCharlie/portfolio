import { HTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

export interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl';
  gradient?: boolean;
}

const Heading = forwardRef<HTMLHeadingElement, HeadingProps>(
  ({ className, as: Component = 'h2', size = 'lg', gradient = false, children, ...props }, ref) => {
    const sizes = {
      xs: 'text-xs',
      sm: 'text-sm',
      md: 'text-base',
      lg: 'text-lg',
      xl: 'text-xl',
      '2xl': 'text-2xl',
      '3xl': 'text-3xl',
      '4xl': 'text-4xl',
    };

    const baseStyles = 'font-semibold tracking-tight text-gray-900 leading-tight';
    const gradientStyles = gradient 
      ? 'bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent'
      : '';

    return (
      <Component
        ref={ref}
        className={cn(
          baseStyles,
          sizes[size],
          gradientStyles,
          className
        )}
        {...props}
      >
        {children}
      </Component>
    );
  }
);

Heading.displayName = 'Heading';

export { Heading };
