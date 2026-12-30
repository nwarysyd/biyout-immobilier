'use client';

import { useAppStore } from '@/lib/store';
import { translations } from '@/lib/i18n/translations';
import { featuredWilayas, wilayas } from '@/lib/data/wilayas';

export default function BrowseByWilaya() {
  const { locale, setSelectedWilaya, setCurrentPage } = useAppStore();
  const t = translations[locale];

  const featured = featuredWilayas
    .map((code) => wilayas.find((w) => w.code === code))
    .filter(Boolean);

  const handleWilayaClick = (code: number) => {
    setSelectedWilaya(String(code));
    setCurrentPage('wilaya');
  };

  return (
    <section className="section-fade py-14 sm:py-20">
      <div className="container mx-auto px-4 sm:px-6">
        <h2 className="text-2xl sm:text-3xl font-bold mb-8">{t.home.browseByWilaya}</h2>

        <div className="flex flex-wrap gap-2.5">
          {featured.map((w) => {
            if (!w) return null;
            return (
              <button
                key={w.code}
                onClick={() => handleWilayaClick(w.code)}
                className="px-4 py-2.5 rounded-full border border-border bg-card text-foreground text-sm font-medium hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all min-h-[44px]"
              >
                {locale === 'ar' ? w.nameAr : w.nameFr}
              </button>
            );
          })}
          <button
            onClick={() => {
              setSelectedWilaya(null);
              setCurrentPage('wilaya');
            }}
            className="px-4 py-2.5 rounded-full border border-dashed border-muted-foreground/40 text-muted-foreground text-sm font-medium hover:text-foreground hover:border-foreground/40 transition-all min-h-[44px]"
          >
            {locale === 'ar' ? 'جميع الولايات' : 'Toutes les wilayas'}
          </button>
        </div>
      </div>
    </section>
  );
}
