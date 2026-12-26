import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono, Noto_Sans_Arabic, Noto_Sans_SC, Noto_Sans_Devanagari } from 'next/font/google';
import '../globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  preload: true,
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
  preload: true,
});

const notoSansArabic = Noto_Sans_Arabic({
  subsets: ['arabic'],
  variable: '--font-arabic',
  display: 'swap',
});

const notoSansSC = Noto_Sans_SC({
  subsets: ['latin'],
  variable: '--font-chinese',
  display: 'swap',
});

const notoSansDevanagari = Noto_Sans_Devanagari({
  subsets: ['devanagari'],
  variable: '--font-hindi',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: "PAI — The Agent Economy's Operating System",
    template: '%s | PAI',
  },
  description: 'Build, deploy, and monetize AI agents on Pi Network. The first agent economy with 60M users, 18M KYC, native payments, and verifiable identity.',
  keywords: ['PAI', 'Pi Network', 'AI agents', 'agent economy', 'ACP', 'decentralized AI', 'web3 AI', 'PaiSkill', 'skills registry'],
  authors: [{ name: 'PAI Team', url: 'https://axiomid.app' }],
  creator: 'PAI Team',
  publisher: 'PAI',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://axiomid.app',
    siteName: 'PAI',
    title: "PAI — The Agent Economy's Operating System",
    description: 'Build, deploy, and monetize AI agents on Pi Network. 60M users. 18M KYC. Native payments.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: "PAI - The Agent Economy's Operating System",
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "PAI — The Agent Economy's Operating System",
    description: 'Build, deploy, and monetize AI agents on Pi Network.',
    images: ['/og-image.png'],
    creator: '@pai_build',
  },
  category: 'technology',
};

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0a0d14',
  width: 'device-width',
  initialScale: 1,
};

export function generateStaticParams() {
  return ['en', 'ar', 'zh', 'hi'].map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const fontVariables = [
    inter.variable,
    jetbrainsMono.variable,
    notoSansArabic.variable,
    notoSansSC.variable,
    notoSansDevanagari.variable,
  ].join(' ');

  return (
    <div lang={locale} dir={dir} className={`${fontVariables} min-h-screen bg-dark-950 text-white antialiased`}>
      {children}
    </div>
  );
}
