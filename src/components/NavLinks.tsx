"use client";

import type { UiText } from '@/i18n';

const sectionIds = ['about', 'experience', 'projects', 'skills', 'contact'] as const;

export default function NavLinks({ labels }: { labels: UiText['nav'] }) {
  const sections = sectionIds.map((id) => ({ id, label: labels[id] }));
  return (
    <ul className="flex flex-wrap justify-between sm:justify-start gap-x-1 sm:gap-x-6 text-sm font-medium">
      {sections.map(({ id, label }) => (
        <li key={id}>
          <button
            type="button"
            className="hover:text-indigo-400 hover:scale-105 transition-all duration-200 bg-transparent p-0 m-0 border-none cursor-pointer h-9 flex items-center font-mono gap-0.5"
            onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
          >
            <span className="hidden sm:inline text-indigo-500 opacity-60">./</span>
            {label}
          </button>
        </li>
      ))}
    </ul>
  );
}
