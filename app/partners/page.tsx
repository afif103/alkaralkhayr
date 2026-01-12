'use client';

import { useLanguage } from '@/hooks/useLanguage';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { Shield, Target, BarChart3, HandHeart } from 'lucide-react';
import Link from 'next/link';

export default function PartnersPage() {
  const { t, dir } = useLanguage();

  const values = [
    {
      icon: Shield,
      title: t('partners.trust'),
      description: t('partners.trust_desc'),
    },
    {
      icon: Target,
      title: t('partners.impact'),
      description: t('partners.impact_desc'),
    },
    {
      icon: BarChart3,
      title: t('partners.transparency'),
      description: t('partners.transparency_desc'),
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <Section className="bg-gradient-to-br from-primary-green/5 via-white to-secondary-blue/5 pt-24 md:pt-32">
          <div className="text-center space-y-6 max-w-4xl mx-auto" dir={dir}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-text-dark">
              {t('partners.title')}
            </h1>
            <p className="text-xl md:text-2xl text-text-muted">
              {t('partners.subtitle')}
            </p>
          </div>
        </Section>

        {/* Values */}
        <Section>
          <div className="space-y-12" dir={dir}>
            <div className="grid gap-8 md:grid-cols-3">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center text-center space-y-4 p-8 rounded-xl border border-gray-200 bg-white hover:border-primary-green hover:shadow-lg transition-all"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-primary-green/10 text-primary-green">
                    <value.icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-bold text-text-dark">{value.title}</h3>
                  <p className="text-text-muted">{value.description}</p>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="text-center">
              <Link href="/contact">
                <Button size="lg" className="gap-2">
                  <HandHeart className="h-5 w-5" />
                  {t('partners.cta')}
                </Button>
              </Link>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
