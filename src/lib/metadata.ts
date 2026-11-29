import type { Metadata } from 'next';
import { getPortfolio } from '@/data';
import { LANG_PATHS, UI, htmlLang, ogLocale, type Lang } from '@/i18n';

const SITE_URL = 'https://deron-portfolio.el2k6xjp6.com';

/** 每個語言各自的 title / description / OG,並互相宣告 hreflang 與 canonical。 */
export function buildMetadata(lang: Lang): Metadata {
  const { name, title, summary } = getPortfolio(lang);
  const ui = UI[lang];
  const siteTitle = ui.siteTitle(name, title);

  return {
    metadataBase: new URL(SITE_URL),
    title: siteTitle,
    description: summary,
    alternates: {
      canonical: LANG_PATHS[lang],
      languages: {
        [htmlLang('en')]: LANG_PATHS.en,
        [htmlLang('zh')]: LANG_PATHS.zh,
        'x-default': LANG_PATHS.en,
      },
    },
    openGraph: {
      title: siteTitle,
      description: summary,
      url: LANG_PATHS[lang],
      siteName: ui.siteName(name),
      locale: ogLocale(lang),
      type: 'website',
      images: [{ url: '/og.png', width: 1200, height: 630, alt: siteTitle }],
    },
    twitter: { card: 'summary_large_image', images: ['/og.png'] },
  };
}
