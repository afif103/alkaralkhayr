'use client';

import { useLanguage } from '@/hooks/useLanguage';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Section } from '@/components/ui/Section';
import { Target, TrendingUp, Users, Globe } from 'lucide-react';

export default function VisionPage() {
  const { t, dir } = useLanguage();

  const goals = [
    {
      icon: Target,
      title: { en: 'Formal Foundation', ar: 'مؤسسة رسمية' },
      description: {
        en: 'Establish Alkar Al-Khayr as a registered charitable foundation with full legal recognition',
        ar: 'إنشاء الكر الخير كمؤسسة خيرية مسجلة مع اعتراف قانوني كامل',
      },
    },
    {
      icon: TrendingUp,
      title: { en: 'Expanded Reach', ar: 'توسيع النطاق' },
      description: {
        en: 'Increase the scope and impact of humanitarian projects across the Philippines',
        ar: 'زيادة نطاق وتأثير المشاريع الإنسانية في جميع أنحاء الفلبين',
      },
    },
    {
      icon: Users,
      title: { en: 'Community Empowerment', ar: 'تمكين المجتمع' },
      description: {
        en: 'Develop programs that empower communities to become self-sustaining',
        ar: 'تطوير برامج تمكّن المجتمعات من أن تصبح مكتفية ذاتياً',
      },
    },
    {
      icon: Globe,
      title: { en: 'Global Partnerships', ar: 'شراكات عالمية' },
      description: {
        en: 'Build partnerships with international organizations to multiply our impact',
        ar: 'بناء شراكات مع المنظمات الدولية لمضاعفة تأثيرنا',
      },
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
              {t('vision.title')}
            </h1>
            <p className="text-xl md:text-2xl text-text-muted">
              {t('vision.subtitle')}
            </p>
          </div>
        </Section>

        {/* Vision Content */}
        <Section>
          <div className="space-y-12" dir={dir}>
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-primary-green">
                {t('vision.foundation_title')}
              </h2>
              <p className="text-lg text-text-muted leading-relaxed">
                {t('vision.foundation_desc')}
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
              {goals.map((goal, index) => (
                <div
                  key={index}
                  className="flex gap-6 p-8 rounded-xl border border-gray-200 bg-white hover:border-primary-green hover:shadow-lg transition-all"
                >
                  <div className="flex-shrink-0">
                    <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-primary-green/10 text-primary-green">
                      <goal.icon className="h-8 w-8" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-text-dark">
                      {goal.title[dir === 'rtl' ? 'ar' : 'en']}
                    </h3>
                    <p className="text-text-muted">
                      {goal.description[dir === 'rtl' ? 'ar' : 'en']}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
