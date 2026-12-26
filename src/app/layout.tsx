import type { Metadata, Viewport } from 'next';
import { Alfa_Slab_One, Barlow } from 'next/font/google';
import { pt } from '@/i18n/dictionaries';
import { COMPANY } from '@/lib/site';
import { Providers } from './providers';
import { StructuredData } from '@/components/seo/StructuredData';
import './globals.css';

const texto = Barlow({
  // `latin` já cobre todos os acentos do português e o símbolo do euro.
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '600', '700'],
  variable: '--fonte-texto',
});

/** Serifada pesada, da mesma família visual das letras da logo. */
const titulo = Alfa_Slab_One({
  subsets: ['latin'],
  display: 'swap',
  weight: '400',
  variable: '--fonte-titulo',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? COMPANY.siteUrl;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: pt.meta.title,
    template: `%s | ${COMPANY.name}`,
  },
  description: pt.meta.description,
  keywords: pt.meta.keywords,
  applicationName: COMPANY.name,
  authors: [{ name: COMPANY.legalName, url: siteUrl }],
  creator: COMPANY.legalName,
  publisher: COMPANY.legalName,
  category: 'Construção e serviços técnicos',
  alternates: {
    canonical: '/',
    languages: {
      'pt-BR': '/',
      en: '/',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    alternateLocale: ['en_US'],
    url: siteUrl,
    siteName: COMPANY.name,
    title: pt.meta.title,
    description: pt.meta.description,
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: `${COMPANY.name} — ${COMPANY.tagline}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: pt.meta.title,
    description: pt.meta.description,
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  formatDetection: { telephone: true, address: true, email: true },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#1f2f68' },
  ],
  colorScheme: 'light',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${texto.variable} ${titulo.variable}`} suppressHydrationWarning>
      <head>
        {/* Marca que há JavaScript antes da primeira pintura: sem ele, nada fica escondido */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <StructuredData />
      </head>
      <body className="min-h-screen bg-white">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
