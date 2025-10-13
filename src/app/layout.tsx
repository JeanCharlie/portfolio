import type { Metadata } from 'next';
import { Poppins, JetBrains_Mono } from 'next/font/google';
import '@/styles/globals.css';

const poppins = Poppins({ 
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins',
});

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
});

export const metadata: Metadata = {
  title: 'Jeankarlo Santana - Ingeniero de Software',
  description: 'Portfolio profesional de Jeankarlo Santana, ingeniero de software especializado en desarrollo de aplicaciones web. Nativo en Español, fluido en Inglés.',
  keywords: ['ingeniero de software', 'desarrollador web', 'react', 'nextjs', 'typescript', 'portfolio', 'jeankarlo santana'],
  authors: [{ name: 'Jeankarlo Santana' }],
  openGraph: {
    title: 'Jeankarlo Santana - Ingeniero de Software',
    description: 'Ingeniero de software especializado en desarrollo de aplicaciones web',
    type: 'website',
    locale: 'es_ES',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jeankarlo Santana - Ingeniero de Software',
    description: 'Ingeniero de software especializado en desarrollo de aplicaciones web',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html className="scroll-smooth">
      <body className={`${poppins.variable} ${jetbrainsMono.variable} font-sans antialiased bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100`}>
        {children}
      </body>
    </html>
  );
}
