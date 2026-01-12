'use client';

import { useState } from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function ContactPage() {
  const { t, dir } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <Section className="bg-gradient-to-br from-primary-green/5 via-white to-secondary-blue/5 pt-24 md:pt-32">
          <div className="text-center space-y-6 max-w-4xl mx-auto" dir={dir}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-text-dark">
              {t('contact.title')}
            </h1>
            <p className="text-xl md:text-2xl text-text-muted">
              {t('contact.subtitle')}
            </p>
          </div>
        </Section>

        {/* Contact Form & Info */}
        <Section>
          <div className="grid gap-12 md:grid-cols-2" dir={dir}>
            {/* Contact Form */}
            <div className="space-y-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-text-dark">
                    {t('contact.name')}
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary-green focus:ring-2 focus:ring-primary-green/20 outline-none transition"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-text-dark">
                    {t('contact.email')}
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary-green focus:ring-2 focus:ring-primary-green/20 outline-none transition"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-text-dark">
                    {t('contact.message')}
                  </label>
                  <textarea
                    required
                    rows={6}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary-green focus:ring-2 focus:ring-primary-green/20 outline-none transition resize-none"
                  />
                </div>

                <Button type="submit" size="lg" className="w-full gap-2">
                  <Send className="h-5 w-5" />
                  {t('contact.send')}
                </Button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-2xl md:text-3xl font-bold text-text-dark">
                  {t('contact.info_title')}
                </h2>
                <p className="text-lg text-text-muted">{t('contact.info_desc')}</p>
              </div>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary-green/10 text-primary-green">
                      <Mail className="h-6 w-6" />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="font-medium text-text-dark">Email</div>
                    <a
                      href="mailto:mahmud.afif32@gmail.com"
                      className="text-text-muted hover:text-primary-green transition-colors"
                    >
                      mahmud.afif32@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary-green/10 text-primary-green">
                      <Phone className="h-6 w-6" />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="font-medium text-text-dark">Phone</div>
                    <a
                      href="tel:+63276129390"
                      className="text-text-muted hover:text-primary-green transition-colors ltr-content"
                    >
                      +63 27 612 9390
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary-green/10 text-primary-green">
                      <MapPin className="h-6 w-6" />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="font-medium text-text-dark">Address</div>
                    <p className="text-text-muted">
                      Room 205 BG Building Vetrance Ave.
                      <br />
                      Zamboanga City, Philippines 7000
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
