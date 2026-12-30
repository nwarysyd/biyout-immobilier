'use client';

import { useAppStore } from '@/lib/store';
import { translations } from '@/lib/i18n/translations';
import { featuredWilayas, wilayas } from '@/lib/data/wilayas';

export default function BrowseByOperation() {
  const { locale, setSearchFilters, setCurrentPage } = useAppStore();
  const t = translations[locale];

  const operations = [
    { key: 'sale' as const, label: t.search.sale, desc: t.listings.forSale, color: 'bg-teal-50 dark:bg-teal-950/30 border-teal-200 dark:border-teal-800 text-teal-800 dark:text-teal-300' },
    { key: 'rent' as const, label: t.search.rent, desc: t.listings.forRent, color: 'bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-300' },
    { key: 'holiday' as const, label: t.search.holiday, desc: t.listings.holidayRent, color: 'bg-sky-50 dark:bg-sky-950/30 border-sky-200 dark:border-sky-800 text-sky-800 dark:text-sky-300' },
    { key: 'new-project' as const, label: t.search.newProject, desc: t.home.newProjectTeaser, color: 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300' },
  ];

  const handleClick = (key: 'sale' | 'rent' | 'holiday' | 'new-project') => {
    if (key === 'holiday') {
      setCurrentPage('holiday-homes');
    } else if (key === 'new-project') {
      setCurrentPage('new-projects');
    } else {
      setSearchFilters({ operation: key });
      setCurrentPage('listings');
    }
  };

  return (
    <section className="section-fade py-14 sm:py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6">
        <h2 className="text-2xl sm:text-3xl font-bold mb-8">{t.home.browseByOperation}</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {operations.map((op) => (
            <button
              key={op.key}
              onClick={() => handleClick(op.key)}
              className={`rounded-xl border p-5 text-start transition-all hover:shadow-md min-h-[44px] ${op.color}`}
            >
              <h3 className="text-lg font-bold mb-1">{op.label}</h3>
              <p className="text-sm opacity-75">{op.desc}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
