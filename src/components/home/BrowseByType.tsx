'use client';

import { useAppStore } from '@/lib/store';
import { translations } from '@/lib/i18n/translations';
import { Building2, Home, Maximize, Store, Briefcase, DoorOpen } from 'lucide-react';

export default function BrowseByType() {
  const { locale, setSearchFilters, setCurrentPage } = useAppStore();
  const t = translations[locale];

  const types = [
    { key: 'apartment', icon: Building2, label: t.propertyTypes.apartment },
    { key: 'villa', icon: Home, label: t.propertyTypes.villa },
    { key: 'house', icon: DoorOpen, label: t.propertyTypes.house },
    { key: 'land', icon: Maximize, label: t.propertyTypes.land },
    { key: 'commercial', icon: Store, label: t.propertyTypes.commercial },
    { key: 'office', icon: Briefcase, label: t.propertyTypes.office },
  ];

  const handleClick = (type: string) => {
    setSearchFilters({ propertyType: type });
    setCurrentPage('listings');
  };

  return (
    <section className="section-fade py-14 sm:py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6">
        <h2 className="text-2xl sm:text-3xl font-bold mb-8">{t.home.browseByType}</h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {types.map((type) => (
            <button
              key={type.key}
              onClick={() => handleClick(type.key)}
              className="flex flex-col items-center gap-3 p-5 rounded-xl border border-border bg-card hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all min-h-[44px] group"
            >
              <type.icon className="h-8 w-8 text-muted-foreground group-hover:text-primary-foreground transition-colors" />
              <span className="text-sm font-medium text-center">{type.label}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
