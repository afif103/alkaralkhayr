'use client';

import { useLanguage } from '@/hooks/useLanguage';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowLeft } from 'lucide-react';

export function Hero() {
  const { t, dir } = useLanguage();
  const Arrow = dir === 'rtl' ? ArrowLeft : ArrowRight;

  return (
    <section className="relative bg-gradient-to-br from-primary-green/5 via-white to-secondary-blue/5 py-20 md:py-32">
      <Container>
        <div className="grid gap-12 md:grid-cols-2 md:items-center" dir={dir}>
          {/* Text Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl font-bold tracking-tight text-text-dark md:text-5xl lg:text-6xl">
                {t('hero.title')}
                <span className="mt-2 block text-primary-green">
                  {t('hero.subtitle')}
                </span>
              </h1>
              <p className="text-lg text-text-muted md:text-xl">
                {t('hero.description')}
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Link href="/about">
                <Button size="lg" className="w-full sm:w-auto gap-2">
                  {t('hero.cta_primary')}
                  <Arrow className="h-5 w-5" />
                </Button>
              </Link>
              <Link href="/projects">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  {t('hero.cta_secondary')}
                </Button>
              </Link>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden rounded-2xl">
              <Image
                src="/images/mahmud/profile.jpg"
                alt="Mahmud Afif Alkar"
                width={800}
                height={1000}
                className="object-contain w-full h-full"
                priority
              />
            </div>

            {/* Decorative elements */}
            <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-accent-gold/20 blur-2xl" />
            <div className="absolute -bottom-4 -left-4 h-32 w-32 rounded-full bg-secondary-blue/20 blur-2xl" />
          </div>
        </div>
      </Container>
    </section>
  );
}
