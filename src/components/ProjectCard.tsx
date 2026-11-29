import React from 'react';
import { Project } from '@/types';
import { AnimatedCard, BulletList, TechTags } from './CardParts';

export const ProjectCard: React.FC<{ project: Project; ariaLabel: string }> = ({ project, ariaLabel }) => (
    <AnimatedCard ariaLabel={ariaLabel}>
        <header className="mb-3">
            <h3 className="text-lg font-semibold text-text-main">{project.title}</h3>
            {project.url && (
                <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-text-muted hover:text-text-main underline underline-offset-2"
                >
                    {project.url.replace(/^https?:\/\//, '')} ↗
                </a>
            )}
        </header>
        <p className="text-text-muted text-sm mb-4">{project.description}</p>
        <TechTags items={project.techStack} className="mb-4" />
        <BulletList items={project.achievements} />
    </AnimatedCard>
);
