'use client';

import Link from 'next/link';
import { useLanguage } from '@/hooks/useLanguage';
import { Container } from '@/components/ui/Container';
import { Facebook, Instagram, Mail, Phone } from 'lucide-react';

export function Footer() {
  const { t, dir } = useLanguage();
  const currentYear = new Date().getFullYear();

  const navigation = [
    { name: t('nav.about'), href: '/about' },
    { name: t('nav.projects'), href: '/projects' },
    { name: t('nav.vision'), href: '/vision' },
    { name: t('nav.contact'), href: '/contact' },
  ];

  return (
    <footer className="border-t border-gray-200 bg-gray-50">
      <Container>
        <div className="py-12" dir={dir}>
          <div className="grid gap-8 md:grid-cols-3">
            {/* Brand */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-green text-white">
                  <span className="text-xl font-bold">الكر</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-lg font-bold text-primary-green">
                    {t('site.title')}
                  </span>
                </div>
              </div>
              <p className="text-sm text-text-muted">{t('footer.tagline')}</p>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-text-dark">
                {t('footer.quick_links')}
              </h3>
              <div className="flex flex-col gap-2">
                {navigation.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="text-sm text-text-muted hover:text-primary-green transition-colors"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-text-dark">
                {t('contact.info_title')}
              </h3>
              <div className="flex flex-col gap-3">
                <a
                  href="mailto:mahmud.afif32@gmail.com"
                  className="flex items-center gap-2 text-sm text-text-muted hover:text-primary-green transition-colors"
                >
                  <Mail className="h-4 w-4" />
                  mahmud.afif32@gmail.com
                </a>
                <a
                  href="tel:+63276129390"
                  className="flex items-center gap-2 text-sm text-text-muted hover:text-primary-green transition-colors ltr-content"
                >
                  <Phone className="h-4 w-4" />
                  +63 27 612 9390
                </a>
              </div>
              <div className="flex gap-3 pt-2">
                <a
                  href="#"
                  className="rounded-lg bg-primary-green/10 p-2 text-primary-green hover:bg-primary-green hover:text-white transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="rounded-lg bg-primary-green/10 p-2 text-primary-green hover:bg-primary-green hover:text-white transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 border-t border-gray-200 pt-8 text-center">
            <p className="text-sm text-text-muted">
              © {currentYear} {t('site.title')}. {t('footer.rights')}.
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
