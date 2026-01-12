'use client';

import { useLanguage } from '@/hooks/useLanguage';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Section } from '@/components/ui/Section';
import Image from 'next/image';

export default function GalleryPage() {
  const { t, dir } = useLanguage();

  const categories = [
    {
      name: { en: 'Qurban Activities', ar: 'أنشطة القربان' },
      emoji: '🐄',
      images: [
        '/images/gallery/qurban (1).jpg',
        '/images/gallery/qurban (2).jpg',
        '/images/gallery/qurban (3).jpg',
        '/images/gallery/qurban (4).jpg',
      ],
    },
    {
      name: { en: 'Ramadan Activities', ar: 'أنشطة رمضان' },
      emoji: '🌙',
      images: [
        '/images/gallery/ramadan.jpg',
        '/images/gallery/ramadan (2).jpg',
        '/images/gallery/ramadan (3).jpg',
        '/images/gallery/ramadan (4).jpg',
      ],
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
              {t('nav.gallery')}
            </h1>
            <p className="text-xl md:text-2xl text-text-muted">
              Documenting our journey of service and impact
            </p>
          </div>
        </Section>

        {/* Gallery Grid */}
        <Section>
          <div className="space-y-12" dir={dir}>
            {categories.map((category, catIndex) => (
              <div key={catIndex} className="space-y-6">
                <h2 className="text-2xl md:text-3xl font-bold text-text-dark flex items-center gap-3">
                  <span className="text-4xl">{category.emoji}</span>
                  {category.name[dir === 'rtl' ? 'ar' : 'en']}
                </h2>
                <div className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                  {category.images.map((image, idx) => (
                    <div
                      key={idx}
                      className="aspect-square relative overflow-hidden rounded-xl hover:scale-105 transition-transform cursor-pointer shadow-lg"
                    >
                      <Image
                        src={image}
                        alt={`${category.name.en} ${idx + 1}`}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
