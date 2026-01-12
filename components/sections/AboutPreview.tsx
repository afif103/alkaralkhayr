'use client';

import { useLanguage } from '@/hooks/useLanguage';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import { ArrowRight, ArrowLeft, Heart, Users, Building2 } from 'lucide-react';

export function AboutPreview() {
  const { t, dir } = useLanguage();
  const Arrow = dir === 'rtl' ? ArrowLeft : ArrowRight;

  const values = [
    {
      icon: Heart,
      title: t('about.value_amanah'),
      description: t('about.value_amanah_desc'),
    },
    {
      icon: Users,
      title: t('about.value_service'),
      description: t('about.value_service_desc'),
    },
    {
      icon: Building2,
      title: t('about.value_sustainability'),
      description: t('about.value_sustainability_desc'),
    },
  ];

  return (
    <Section>
      <div className="space-y-12" dir={dir}>
        {/* Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-text-dark">
            {t('about.title')}
          </h2>
          <p className="text-xl text-text-muted">{t('about.subtitle')}</p>
        </div>

        {/* Content */}
        <div className="grid gap-8 md:grid-cols-2">
          <div className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-primary-green">
                {t('about.journey_title')}
              </h3>
              <p className="text-lg text-text-muted leading-relaxed">
                {t('about.background')}
              </p>
              <p className="text-lg text-text-muted leading-relaxed">
                {t('about.mission')}
              </p>
            </div>

            <Link href="/about">
              <Button className="gap-2">
                {t('hero.cta_primary')}
                <Arrow className="h-5 w-5" />
              </Button>
            </Link>
          </div>

          {/* Values */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-text-dark">
              {t('about.values_title')}
            </h3>
            <div className="space-y-4">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="flex gap-4 p-4 rounded-lg border border-gray-200 hover:border-primary-green transition-colors"
                >
                  <div className="flex-shrink-0">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary-green/10 text-primary-green">
                      <value.icon className="h-6 w-6" />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-semibold text-text-dark">{value.title}</h4>
                    <p className="text-sm text-text-muted">{value.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
