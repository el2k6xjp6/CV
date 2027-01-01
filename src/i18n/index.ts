export type Lang = 'en' | 'zh';

export const LANGS: readonly Lang[] = ['en', 'zh'];

/** 英文在 `/`、繁中在 `/zh`(靜態站沒有 request-time 伺服器,所以用路由切換)。 */
export const LANG_PATHS: Record<Lang, string> = { en: '/', zh: '/zh' };

/** 切換鈕上的語言名稱:用各語言自己的名字,不隨介面語言翻譯。 */
export const LANG_LABELS: Record<Lang, string> = { en: 'EN', zh: '中' };

/** `<html lang>` 用的 BCP 47 標籤 */
export const htmlLang = (lang: Lang): string => (lang === 'zh' ? 'zh-TW' : 'en');

/** Open Graph locale */
export const ogLocale = (lang: Lang): string => (lang === 'zh' ? 'zh_TW' : 'en_SG');

export interface UiText {
  coreSkill: string;
  nav: { about: string; experience: string; projects: string; skills: string; contact: string };
  sections: { contact: string; experience: string; projects: string; skills: string; education: string };
  print: { summary: string; experience: string; skills: string; education: string };
  available: string;
  exportPdf: string;
  pdfFileName: string;
  experienceAt: (company: string) => string;
  projectLabel: (title: string) => string;
  language: string;
  siteTitle: (name: string, title: string) => string;
  siteName: (name: string) => string;
}

export const UI: Record<Lang, UiText> = {
  en: {
    coreSkill: 'core',
    nav: { about: 'About', experience: 'Experience', projects: 'Projects', skills: 'Skills', contact: 'Contact' },
    sections: { contact: 'Contact', experience: 'Experience', projects: 'Projects', skills: 'Skills', education: 'Education' },
    print: { summary: 'Summary', experience: 'Experience', skills: 'Skills', education: 'Education' },
    available: 'Available for opportunities',
    exportPdf: 'Export CV as PDF',
    pdfFileName: 'Deron_Kao_CV',
    experienceAt: (company) => `Experience at ${company}`,
    projectLabel: (title) => `Project: ${title}`,
    language: 'Language',
    siteTitle: (name, title) => `${name} - ${title} Portfolio`,
    siteName: (name) => `${name} Portfolio`,
  },
  zh: {
    coreSkill: '主力',
    nav: { about: '關於', experience: '經歷', projects: '專案', skills: '技能', contact: '聯絡' },
    sections: { contact: '聯絡方式', experience: '工作經歷', projects: '專案', skills: '技能', education: '學歷' },
    print: { summary: '摘要', experience: '工作經歷', skills: '技能', education: '學歷' },
    available: '開放工作機會',
    exportPdf: '匯出 PDF 履歷',
    pdfFileName: 'Deron_Kao_CV_zh',
    experienceAt: (company) => `任職於 ${company}`,
    projectLabel: (title) => `專案：${title}`,
    language: '語言',
    siteTitle: (name, title) => `${name} - ${title} 作品集`,
    siteName: (name) => `${name} 作品集`,
  },
};
