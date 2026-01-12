'use client';

import { useLanguage } from '@/hooks/useLanguage';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Section } from '@/components/ui/Section';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { ProjectImage } from '@/components/sections/ProjectImage';
import { projects } from '@/lib/content';
import { MapPin, ArrowLeft, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export default function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const { t, language, dir } = useLanguage();

  const project = projects.find((p) => p.slug === params.slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <Section className="bg-gradient-to-br from-primary-green/5 via-white to-secondary-blue/5 pt-24">
          <Container dir={dir}>
            {/* Back Button */}
            <Link href="/projects">
              <Button variant="ghost" size="sm" className="mb-8 gap-2">
                {dir === 'rtl' ? <ArrowRight className="h-4 w-4" /> : <ArrowLeft className="h-4 w-4" />}
                {t('projects.view_all')}
              </Button>
            </Link>

            <div className="space-y-6">
              {/* Category Badge */}
              <div className="flex items-center gap-4">
                <span className="px-3 py-1 rounded-full bg-primary-green/10 text-primary-green text-sm font-medium">
                  {t(`projects.categories.${project.category}`)}
                </span>
                {project.year && (
                  <span className="text-text-muted">{project.year}</span>
                )}
              </div>

              {/* Title */}
              <h1 className="text-4xl md:text-5xl font-bold text-text-dark">
                {project.name[language]}
              </h1>

              {/* Location */}
              <div className="flex items-center gap-2 text-lg text-text-muted">
                <MapPin className="h-5 w-5" />
                <span>{project.location}</span>
              </div>
            </div>
          </Container>
        </Section>

        {/* Image Gallery */}
        <Section className="py-8">
          <Container>
            <div className={`grid gap-4 ${project.images.length === 1 ? 'grid-cols-1' : project.images.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-2'}`}>
              {project.images.map((image, index) => (
                <ProjectImage
                  key={index}
                  image={image}
                  alt={`${project.name[language]} - Image ${index + 1}`}
                  index={index}
                  totalImages={project.images.length}
                  category={project.category}
                />
              ))}
            </div>
          </Container>
        </Section>

        {/* Content */}
        <Section>
          <Container size="md">
            <div className="space-y-12" dir={dir}>
              {/* Purpose */}
              <div className="space-y-4">
                <h2 className="text-2xl md:text-3xl font-bold text-text-dark">
                  Purpose
                </h2>
                <p className="text-lg text-text-muted leading-relaxed">
                  {project.purpose[language]}
                </p>
              </div>

              {/* Impact */}
              <div className="space-y-4">
                <h2 className="text-2xl md:text-3xl font-bold text-text-dark">
                  Community Impact
                </h2>
                <p className="text-lg text-text-muted leading-relaxed">
                  {project.impact[language]}
                </p>
              </div>

              {/* Stats */}
              {project.stats && (
                <div className="p-8 rounded-xl bg-gray-50 border border-gray-200">
                  <h3 className="text-xl font-bold text-text-dark mb-4">Project Details</h3>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {project.stats.area && (
                      <div className="space-y-1">
                        <div className="text-sm text-text-muted">Area</div>
                        <div className="text-lg font-semibold text-primary-green">
                          {project.stats.area}
                        </div>
                      </div>
                    )}
                    {project.stats.beneficiaries && (
                      <div className="space-y-1">
                        <div className="text-sm text-text-muted">Beneficiaries</div>
                        <div className="text-lg font-semibold text-primary-green">
                          {project.stats.beneficiaries}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
