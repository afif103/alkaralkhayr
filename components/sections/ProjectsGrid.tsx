'use client';

import { useLanguage } from '@/hooks/useLanguage';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import { projects } from '@/lib/content';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { ProjectCard } from './ProjectCard';

export function ProjectsGrid({ limit }: { limit?: number }) {
  const { t, language, dir } = useLanguage();
  const Arrow = dir === 'rtl' ? ArrowLeft : ArrowRight;

  const displayedProjects = limit ? projects.slice(0, limit) : projects;

  return (
    <Section className="bg-gray-50">
      <div className="space-y-12" dir={dir}>
        {/* Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-text-dark">
            {t('projects.title')}
          </h2>
          <p className="text-xl text-text-muted">{t('projects.subtitle')}</p>
        </div>

        {/* Projects Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {displayedProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              language={language}
              dir={dir}
              t={t}
            />
          ))}
        </div>

        {/* View All Button */}
        {limit && projects.length > limit && (
          <div className="text-center">
            <Link href="/projects">
              <Button size="lg" className="gap-2">
                {t('projects.view_all')}
                <Arrow className="h-5 w-5" />
              </Button>
            </Link>
          </div>
        )}
      </div>
    </Section>
  );
}
