'use client';

import { useLanguage } from '@/hooks/useLanguage';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Section } from '@/components/ui/Section';
import { Container } from '@/components/ui/Container';
import Image from 'next/image';
import { Heart, Users, Building2, Award, Globe, HandHeart } from 'lucide-react';

export default function AboutPage() {
  const { t, dir } = useLanguage();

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

  const timeline = [
    {
      year: '1987',
      title: {
        en: 'Arrival in the Philippines',
        ar: 'الوصول إلى الفلبين',
      },
      description: {
        en: 'Mahmud Afif Alkar arrived in the Philippines with a vision to serve Muslim communities and build lasting institutions.',
        ar: 'وصل محمود عفيف الكر إلى الفلبين برؤية لخدمة المجتمعات الإسلامية وبناء مؤسسات دائمة.',
      },
    },
    {
      year: '1988',
      title: {
        en: 'Beginning of Humanitarian Work',
        ar: 'بداية العمل الإنساني',
      },
      description: {
        en: 'Launched the first charitable projects, focusing on building mosques and Islamic centers for underserved communities.',
        ar: 'أطلق أول المشاريع الخيرية، مع التركيز على بناء المساجد والمراكز الإسلامية للمجتمعات المحرومة.',
      },
    },
    {
      year: '2000',
      title: {
        en: 'Founding of Holyland Construction',
        ar: 'تأسيس شركة هولي لاند للإنشاءات',
      },
      description: {
        en: 'Established Holyland Construction and Development Corporation to formalize and expand the reach of humanitarian projects.',
        ar: 'أسس شركة هولي لاند للإنشاءات والتطوير لإضفاء الطابع الرسمي وتوسيع نطاق المشاريع الإنسانية.',
      },
    },
    {
      year: '2010s',
      title: {
        en: 'Expansion of Educational Projects',
        ar: 'توسيع المشاريع التعليمية',
      },
      description: {
        en: 'Developed comprehensive educational centers including schools, clinics, dormitories, and community facilities across Mindanao.',
        ar: 'طور مراكز تعليمية شاملة تشمل المدارس والعيادات والمساكن والمرافق المجتمعية في جميع أنحاء ميندانو.',
      },
    },
    {
      year: 'Present',
      title: {
        en: 'Building Toward a Foundation',
        ar: 'البناء نحو مؤسسة',
      },
      description: {
        en: '200+ mosques built, 400+ projects completed, and countless lives touched. Now positioning to become a formal charitable foundation.',
        ar: '200+ مسجد تم بناؤه، 400+ مشروع تم إنجازه، وحياة لا تعد ولا تحصى تم لمسها. الآن يتموضع ليصبح مؤسسة خيرية رسمية.',
      },
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <Section className="bg-gradient-to-br from-primary-green/5 via-white to-secondary-blue/5 pt-24 md:pt-32">
          <div className="text-center space-y-6 max-w-4xl mx-auto" dir={dir}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-text-dark">
              {t('about.title')}
            </h1>
            <p className="text-xl md:text-2xl text-text-muted">
              {t('about.subtitle')}
            </p>
          </div>
        </Section>

        {/* Background Story */}
        <Section>
          <div className="grid gap-12 md:grid-cols-2 items-center" dir={dir}>
            <div className="space-y-6">
              <div className="space-y-4">
                <h2 className="text-3xl md:text-4xl font-bold text-primary-green">
                  {t('about.journey_title')}
                </h2>
                <p className="text-lg text-text-muted leading-relaxed">
                  {t('about.background')}
                </p>
                <p className="text-lg text-text-muted leading-relaxed">
                  {t('about.mission')}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-4">
                <div className="text-center space-y-2">
                  <div className="text-3xl font-bold text-primary-green">35+</div>
                  <div className="text-sm text-text-muted">{t('stats.years')}</div>
                </div>
                <div className="text-center space-y-2">
                  <div className="text-3xl font-bold text-primary-green">200+</div>
                  <div className="text-sm text-text-muted">{t('stats.mosques')}</div>
                </div>
                <div className="text-center space-y-2">
                  <div className="text-3xl font-bold text-primary-green">400+</div>
                  <div className="text-sm text-text-muted">{t('stats.projects')}</div>
                </div>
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
                />
              </div>
            </div>
          </div>
        </Section>

        {/* Core Values */}
        <Section className="bg-gray-50">
          <div className="space-y-12" dir={dir}>
            <div className="text-center space-y-4 max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-text-dark">
                {t('about.values_title')}
              </h2>
            </div>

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
          </div>
        </Section>

        {/* Timeline */}
        <Section>
          <div className="space-y-12" dir={dir}>
            <div className="text-center space-y-4 max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-text-dark">
                {t('about.journey_title')}
              </h2>
            </div>

            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-primary-green/20 md:left-1/2" />

              <div className="space-y-12">
                {timeline.map((item, index) => (
                  <div
                    key={index}
                    className={`relative flex gap-8 ${
                      index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                    }`}
                  >
                    {/* Year badge */}
                    <div className="absolute left-8 md:left-1/2 -translate-x-1/2 flex h-16 w-16 items-center justify-center rounded-full bg-primary-green text-white font-bold z-10">
                      {item.year}
                    </div>

                    {/* Content */}
                    <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'} pl-20 md:pl-0`}>
                      <div className={`inline-block max-w-md ${index % 2 === 0 ? 'md:ml-auto' : 'md:mr-auto'}`}>
                        <div className="p-6 rounded-xl border border-gray-200 bg-white hover:border-primary-green hover:shadow-lg transition-all">
                          <h3 className="text-xl font-bold text-text-dark mb-2">
                            {item.title[dir === 'rtl' ? 'ar' : 'en']}
                          </h3>
                          <p className="text-text-muted">
                            {item.description[dir === 'rtl' ? 'ar' : 'en']}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
