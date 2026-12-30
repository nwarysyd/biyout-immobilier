'use client';

import { useAppStore } from '@/lib/store';
import { translations } from '@/lib/i18n/translations';
import Logo from '@/components/shared/Logo';
import { MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  const { locale, setCurrentPage, setSelectedWilaya } = useAppStore();
  const t = translations[locale];

  const navigateTo = (page: Parameters<typeof setCurrentPage>[0]) => {
    setCurrentPage(page);
  };

  const goToWilaya = (code: string) => {
    setSelectedWilaya(code);
    setCurrentPage('wilaya');
  };

  return (
    <footer className="border-t border-border bg-card mt-auto">
      <div className="container mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About column */}
          <div className="space-y-4">
            <button onClick={() => setCurrentPage('home')} className="block" aria-label={t.nav.home}>
              <Logo />
            </button>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t.footer.aboutUs}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-sm mb-4">{t.footer.quickLinks}</h3>
            <ul className="space-y-2.5">
              {[
                { key: 'listings' as const, label: t.nav.listings },
                { key: 'services' as const, label: t.nav.services },
                { key: 'holiday-homes' as const, label: t.nav.holidayHomes },
                { key: 'new-projects' as const, label: t.nav.newProjects },
                { key: 'about' as const, label: t.nav.about },
                { key: 'contact' as const, label: t.nav.contact },
                { key: 'faq' as const, label: t.nav.faq },
                { key: 'blog' as const, label: t.nav.blog },
              ].map((item) => (
                <li key={item.key}>
                  <button
                    onClick={() => navigateTo(item.key)}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h3 className="font-semibold text-sm mb-4">{t.footer.contactInfo}</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-primary" />
                <span>{t.contact.address}</span>
              </li>
              <li className="flex items-center gap-2.5 text-sm text-muted-foreground">
                <Phone className="h-4 w-4 shrink-0 text-primary" />
                <a href="tel:+213555567890" className="hover:text-foreground transition-colors" dir="ltr">
                  +213 555 567 890
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-sm text-muted-foreground">
                <Mail className="h-4 w-4 shrink-0 text-primary" />
                <a href="mailto:contact@biyout.dz" className="hover:text-foreground transition-colors">
                  contact@biyout.dz
                </a>
              </li>
              <li className="text-sm text-muted-foreground">
                {t.contact.workHours}
              </li>
            </ul>
          </div>

          {/* Social & extra links */}
          <div>
            <h3 className="font-semibold text-sm mb-4">{t.footer.followUs}</h3>
            <div className="flex items-center gap-3 mb-6">
              {/* Social media placeholders */}
              {['Facebook', 'Instagram', 'Twitter', 'YouTube'].map((platform) => (
                <button
                  key={platform}
                  className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
                  aria-label={platform}
                >
                  <span className="text-xs font-bold">{platform[0]}</span>
                </button>
              ))}
            </div>
            <div className="space-y-2">
              <button className="text-sm text-muted-foreground hover:text-foreground transition-colors block">
                {t.footer.privacy}
              </button>
              <button className="text-sm text-muted-foreground hover:text-foreground transition-colors block">
                {t.footer.terms}
              </button>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-10 pt-6 border-t border-border text-center">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} {locale === 'ar' ? 'بيوت العقارية' : 'Biyout Immobilier'}. {t.footer.rights}.
          </p>
        </div>
      </div>
    </footer>
  );
}
