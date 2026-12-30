'use client';

import { useAppStore } from '@/lib/store';
import { translations } from '@/lib/i18n/translations';
import { Button } from '@/components/ui/button';
import { Sun, ArrowLeft, ArrowRight, Building2 } from 'lucide-react';

export default function TeaserSections() {
  const { locale, setCurrentPage } = useAppStore();
  const t = translations[locale];

  return (
    <section className="section-fade py-14 sm:py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 space-y-6">
        {/* Summer holiday teaser */}
        <div className="relative rounded-2xl overflow-hidden">
          <div className="bg-gradient-to-br from-sky-100 to-sky-50 dark:from-sky-950/40 dark:to-sky-900/20 p-8 sm:p-12">
            <div className="max-w-lg space-y-4">
              <div className="flex items-center gap-2 text-sky-600 dark:text-sky-400">
                <Sun className="h-5 w-5" />
                <span className="text-sm font-medium">{t.nav.holidayHomes}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold">{t.home.summerTeaser}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{t.home.summerTeaserDesc}</p>
              <Button
                onClick={() => setCurrentPage('holiday-homes')}
                variant="outline"
                className="mt-2 min-h-[44px]"
              >
                {t.general.seeAll}
                {locale === 'ar' ? <ArrowLeft className="h-4 w-4 ms-2" /> : <ArrowRight className="h-4 w-4 ms-2" />}
              </Button>
            </div>
          </div>
        </div>

        {/* New projects teaser */}
        <div className="relative rounded-2xl overflow-hidden">
          <div className="bg-gradient-to-br from-emerald-100 to-emerald-50 dark:from-emerald-950/40 dark:to-emerald-900/20 p-8 sm:p-12">
            <div className="max-w-lg space-y-4">
              <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                <Building2 className="h-5 w-5" />
                <span className="text-sm font-medium">{t.nav.newProjects}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold">{t.home.newProjectTeaser}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{t.home.newProjectTeaserDesc}</p>
              <Button
                onClick={() => setCurrentPage('new-projects')}
                variant="outline"
                className="mt-2 min-h-[44px]"
              >
                {t.general.seeAll}
                {locale === 'ar' ? <ArrowLeft className="h-4 w-4 ms-2" /> : <ArrowRight className="h-4 w-4 ms-2" />}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
