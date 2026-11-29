import Link from 'next/link';
import { LANGS, LANG_LABELS, LANG_PATHS, htmlLang, type Lang } from '@/i18n';

/**
 * 兩段式語言切換膠囊「EN | 中」。
 *
 * 靜態站沒有伺服器可讀 cookie,所以是兩個普通連結(`/` 與 `/zh`):
 * 不需要 JS、不會閃爍,連結本身也能直接分享。
 * 選項文字用各語言自己的名字,不隨介面語言翻譯。
 */
export default function LanguageToggle({ lang, label }: { lang: Lang; label: string }) {
  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex flex-shrink-0 items-center h-10 rounded-full border-2 border-indigo-500 p-0.5 font-mono text-xs"
    >
      {LANGS.map((option) => {
        const active = option === lang;
        return (
          <Link
            key={option}
            href={LANG_PATHS[option]}
            hrefLang={htmlLang(option)}
            lang={htmlLang(option)}
            aria-current={active ? 'true' : undefined}
            scroll={false}
            className={`px-2.5 h-full flex items-center rounded-full transition-colors ${
              active
                ? 'bg-indigo-500 text-white'
                : 'text-indigo-500 hover:bg-indigo-500/10'
            }`}
          >
            {LANG_LABELS[option]}
          </Link>
        );
      })}
    </div>
  );
}
