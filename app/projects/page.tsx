'use client';

import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Section } from '@/components/ui/Section';
import { ProjectsGrid } from '@/components/sections/ProjectsGrid';
import { useLanguage } from '@/hooks/useLanguage';

export default function ProjectsPage() {
  const { t, dir } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <Section className="bg-gradient-to-br from-primary-green/5 via-white to-secondary-blue/5 pt-24 md:pt-32">
          <div className="text-center space-y-6 max-w-4xl mx-auto" dir={dir}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-text-dark">
              {t('projects.title')}
            </h1>
            <p className="text-xl md:text-2xl text-text-muted">
              {t('projects.subtitle')}
            </p>
          </div>
        </Section>

        {/* Projects Grid */}
        <ProjectsGrid />
      </main>
      <Footer />
    </div>
  );
}
