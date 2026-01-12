'use client';

import { useLanguage } from '@/hooks/useLanguage';
import { Section } from '@/components/ui/Section';
import { stats } from '@/lib/content';
import { formatNumber } from '@/lib/utils';

export function ImpactStats() {
  const { t, dir } = useLanguage();

  const statsData = [
    {
      value: stats.years,
      label: t('stats.years'),
      suffix: '+',
    },
    {
      value: stats.mosques,
      label: t('stats.mosques'),
      suffix: '+',
    },
    {
      value: stats.projects,
      label: t('stats.projects'),
      suffix: '+',
    },
    {
      value: stats.beneficiaries,
      label: t('stats.beneficiaries'),
      suffix: '+',
      format: true,
    },
  ];

  return (
    <Section className="bg-primary-green text-white">
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4" dir={dir}>
        {statsData.map((stat, index) => (
          <div key={index} className="text-center space-y-2">
            <div className="text-4xl md:text-5xl font-bold">
              {stat.format ? formatNumber(stat.value) : stat.value}
              {stat.suffix}
            </div>
            <div className="text-lg text-white/90">{stat.label}</div>
          </div>
        ))}
      </div>
    </Section>
  );
}
