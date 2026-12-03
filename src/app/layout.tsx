import type { Metadata } from "next";
import { Merriweather, Jost } from 'next/font/google';
import { Header } from '../components/layout/Header'
import site from '@/lib/site';
import "./globals.sass";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — ${site.role}`, template: `%s | ${site.name}` },
  description: site.heroText,

  icons: {
    icon: [
      { url: '/favicon/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: [{ url: '/favicon/apple-touch-icon.png', sizes: '180x180' }],
    other: [
      { rel: 'mask-icon', url: '/favicon/safari-pinned-tab.svg', color: '#f34008' },
    ],
  },
  manifest: '/favicon/site.webmanifest',
  other: {
    'msapplication-TileColor': '#ffffff',
  },

  openGraph: { type: 'website', locale: 'ru_RU', siteName: site.name },
};

export const viewport = {
  themeColor: '#ffffff',
};

const merriweather = Merriweather({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  variable: '--font-merriweather',
  display: 'swap',
});

const jost = Jost({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '600'],
  variable: '--font-jost',
  display: 'swap',
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={`${jost.variable} ${merriweather.variable}`}>
      <body>
        <Header variant="light" />
        <main>{children}</main>
        {/* <Footer /> */}
      </body>
    </html>
  );
}
