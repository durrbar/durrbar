import 'src/global.css';

// ----------------------------------------------------------------------

import type { Metadata, Viewport } from 'next';

import { CONFIG } from 'src/config-global';
import { LocalizationProvider } from 'src/locales';
import { detectLanguage } from 'src/locales/server';
import { I18nProvider } from 'src/locales/i18n-provider';
import { ThemeProvider } from 'src/theme/theme-provider';
import COLORS from 'src/theme/with-settings/primary-color.json';
import { getInitColorSchemeScript } from 'src/theme/color-scheme-script';

import { Snackbar } from 'src/components/snackbar';
import { ProgressBar } from 'src/components/progress-bar';
import { MotionLazy } from 'src/components/animate/motion-lazy';
import { detectSettings } from 'src/components/settings/server';
import { SettingsDrawer, defaultSettings, SettingsProvider } from 'src/components/settings';

import { CheckoutProvider } from 'src/sections/root/checkout/context';

import { AuthProvider } from 'src/auth/context';

// ----------------------------------------------------------------------

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: COLORS.blue.main,
};

export const metadata: Metadata = {
  title: 'Durrbar - The Company of Solution',
  description:
    'Durrbar, the best home delivery service in town. We provide delivery service for Clothes, Grocery, Cosmetics, Foods, Pastry Cake etc.',
  keywords: 'durrbar,home,delivery,food,dashboard,admin,template',
  openGraph: {
    title: 'Durrbar - The Company of Solution',
    description: 'Durrbar, the best home delivery service in town. We provide delivery service for Clothes, Grocery, Cosmetics, Foods, Pastry Cake etc.',
    url: 'https://www.durrbar.com',
    siteName: 'Durrbar',
    images: [
      {
        url: 'https://www.durrbar.com/logo/logo-full.png', // Must be an absolute URL
        width: 800,
        height: 600,
      },
      {
        url: 'https://www.durrbar.com/logo/logo-full.png', // Must be an absolute URL
        width: 1800,
        height: 1600,
        alt: 'Durrbar logo',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Durrbar - The Company of Solution',
    description: 'Durrbar, the best home delivery service in town. We provide delivery service for Clothes, Grocery, Cosmetics, Foods, Pastry Cake etc.',
    siteId: '1382301359421026308',
    creator: '@OfficialDurrbar',
    creatorId: '1382301359421026308',
    images: ['https://www.durrbar.com/logo/logo-full.png'], // Must be an absolute URL
  },
  manifest: '/manifest.json',
  icons: [
    {
      rel: 'icon',
      url: '/favicon.ico',
    },
    {
      rel: 'icon',
      type: 'image/png',
      sizes: '16x16',
      url: '/favicon/favicon-16x16.png',
    },
    {
      rel: 'icon',
      type: 'image/png',
      sizes: '32x32',
      url: '/favicon/favicon-32x32.png',
    },
    {
      rel: 'apple-touch-icon',
      sizes: '180x180',
      url: '/favicon/apple-touch-icon.png',
    },
  ],
};

type Props = {
  children: React.ReactNode;
};

export default async function RootLayout({ children }: Props) {
  const lang = CONFIG.isStaticExport ? 'en' : await detectLanguage();

  const settings = CONFIG.isStaticExport ? defaultSettings : await detectSettings();
  return (
    <html lang={lang ?? 'en'} suppressHydrationWarning>
      <body>
        {getInitColorSchemeScript}

        <I18nProvider lang={CONFIG.isStaticExport ? undefined : lang}>
          <LocalizationProvider>
            <AuthProvider>
              <SettingsProvider
                settings={settings}
                caches={CONFIG.isStaticExport ? 'localStorage' : 'cookie'}
              >
                <ThemeProvider>
                  <MotionLazy>
                    <CheckoutProvider>
                      <Snackbar />
                      <ProgressBar />
                      <SettingsDrawer />
                      {children}
                    </CheckoutProvider>
                  </MotionLazy>
                </ThemeProvider>
              </SettingsProvider>
            </AuthProvider>
          </LocalizationProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
