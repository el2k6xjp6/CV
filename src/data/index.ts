import type { PortfolioData } from '@/types';
import type { Lang } from '@/i18n';
import { portfolioEn } from './portfolio.en';
import { portfolioZh } from './portfolio.zh';

const DATA: Record<Lang, PortfolioData> = { en: portfolioEn, zh: portfolioZh };

export const getPortfolio = (lang: Lang): PortfolioData => DATA[lang];

/** 語言無關的欄位(姓名、聯絡方式)給 not-found 之類不分語言的頁面用。 */
export { portfolioEn as portfolioData };
