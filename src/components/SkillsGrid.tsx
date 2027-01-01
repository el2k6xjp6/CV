import React from 'react';
import { Skill } from '@/types';

interface SkillsGridProps {
  skills: Skill[];
  coreLabel: string;
}

/** One row per category; tags follow the look of the ones on the experience cards. */
export const SkillsGrid: React.FC<SkillsGridProps> = ({ skills, coreLabel }) => (
  <dl className="divide-y divide-border-subtle">
    {skills.map((skill) => (
      <div key={skill.category} className="flex flex-col sm:flex-row gap-2 sm:gap-4 py-4 first:pt-0 last:pb-0">
        <dt className="sm:w-44 flex-shrink-0 font-mono font-semibold text-sm text-indigo-500 sm:py-0.5">
          {skill.category}
        </dt>
        <dd>
          <ul className="flex flex-wrap gap-2">
            {skill.items.map((item) => (
              <li
                key={item.name}
                className={`px-2 py-0.5 rounded border text-xs font-mono ${
                  item.core
                    ? 'bg-blue-100/50 dark:bg-blue-900/60 border-blue-200 dark:border-blue-800 text-zinc-900 dark:text-zinc-100'
                    : 'border-border-subtle text-text-muted'
                }`}
              >
                {item.name}
                {item.core && <span className="sr-only"> ({coreLabel})</span>}
              </li>
            ))}
          </ul>
        </dd>
      </div>
    ))}
  </dl>
);
