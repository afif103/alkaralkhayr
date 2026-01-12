'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import Image from 'next/image';
import { MapPin, ArrowRight, ArrowLeft } from 'lucide-react';

interface Project {
  id: string;
  slug: string;
  name: { en: string; ar: string };
  location: string;
  category: 'mosque' | 'school' | 'community' | 'housing';
  purpose: { en: string; ar: string };
  images: string[];
  year?: string;
}

interface ProjectCardProps {
  project: Project;
  language: 'en' | 'ar';
  dir: 'ltr' | 'rtl';
  t: (key: string) => string;
}

export function ProjectCard({ project, language, dir, t }: ProjectCardProps) {
  const [imageError, setImageError] = useState(false);
  const Arrow = dir === 'rtl' ? ArrowLeft : ArrowRight;
  const imageUrl = project.images[0];

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      {/* Project Image */}
      <div className="aspect-video relative overflow-hidden bg-gradient-to-br from-primary-green to-secondary-blue">
        {!imageError && imageUrl ? (
          <Image
            src={imageUrl}
            alt={project.name[language]}
            fill
            className="object-cover"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="flex items-center justify-center h-full text-white">
            <div className="text-6xl">
              {project.category === 'mosque' && '🕌'}
              {project.category === 'school' && '🏫'}
              {project.category === 'community' && '🏘️'}
            </div>
          </div>
        )}
      </div>

      <CardHeader>
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs text-primary-green font-medium">
            <span className="px-2 py-1 rounded-full bg-primary-green/10">
              {t(`projects.categories.${project.category}`)}
            </span>
            {project.year && (
              <span className="text-text-muted">{project.year}</span>
            )}
          </div>
          <h3 className="text-xl font-bold text-text-dark line-clamp-2">
            {project.name[language]}
          </h3>
          <div className="flex items-start gap-2 text-sm text-text-muted">
            <MapPin className="h-4 w-4 flex-shrink-0 mt-0.5" />
            <span>{project.location}</span>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <p className="text-sm text-text-muted line-clamp-3 mb-4">
          {project.purpose[language]}
        </p>
        <Link href={`/projects/${project.slug}`}>
          <Button variant="outline" size="sm" className="w-full gap-2">
            {t('projects.view_details')}
            <Arrow className="h-4 w-4" />
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}
