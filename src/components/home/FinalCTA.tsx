'use client';

import { useAppStore } from '@/lib/store';
import { translations } from '@/lib/i18n/translations';
import { Button } from '@/components/ui/button';

export default function FinalCTA() {
  const { locale, setCurrentPage } = useAppStore();
  const t = translations[locale];

  return (
    <section className="section-fade">
      <div className="bg-gradient-to-br from-primary to-primary/90 text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 py-16 sm:py-20 text-center space-y-6">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold">{t.home.ctaHeadline}</h2>
          <p className="text-base sm:text-lg text-primary-foreground/80 max-w-xl mx-auto leading-relaxed">
            {t.home.ctaSubtext}
          </p>
          <Button
            onClick={() => setCurrentPage('add-property')}
            size="lg"
            className="bg-white text-primary hover:bg-white/90 font-semibold min-h-[48px] px-8"
          >
            {t.home.ctaBtn}
          </Button>
        </div>
      </div>
    </section>
  );
}
