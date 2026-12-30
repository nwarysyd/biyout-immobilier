'use client';

import { useAppStore } from '@/lib/store';
import { translations } from '@/lib/i18n/translations';
import { getPropertiesByOperation } from '@/lib/data/properties';
import PropertyCard from '@/components/shared/PropertyCard';
import { Badge } from '@/components/ui/badge';
import { Sun, ShieldCheck } from 'lucide-react';

export default function HolidayHomesPage() {
  const { locale } = useAppStore();
  const t = translations[locale];
  const holidayProperties = getPropertiesByOperation('holiday');

  const categories = [
    { key: 'apartments', label: t.holidayHomes.apartments },
    { key: 'villas', label: t.holidayHomes.villas },
    { key: 'nearBeach', label: t.holidayHomes.nearBeach },
    { key: 'familyHomes', label: t.holidayHomes.familyHomes },
  ];

  return (
    <div className="section-fade">
      <div className="bg-muted/40 border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 py-10">
          <div className="flex items-center gap-2 text-primary mb-2">
            <Sun className="h-5 w-5" />
            <span className="text-sm font-medium">{t.nav.holidayHomes}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold">{t.holidayHomes.title}</h1>
          <p className="text-sm text-muted-foreground mt-2 max-w-xl leading-relaxed">{t.holidayHomes.subtitle}</p>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 py-10 space-y-8">
        {/* Category filters */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <Badge
              key={cat.key}
              variant="outline"
              className="px-4 py-2 text-sm font-medium cursor-pointer hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors min-h-[44px]"
            >
              {cat.label}
            </Badge>
          ))}
        </div>

        {/* Trust message */}
        <div className="flex items-start gap-3 p-4 rounded-xl bg-primary/5 border border-primary/10">
          <ShieldCheck className="h-5 w-5 text-primary mt-0.5 shrink-0" />
          <p className="text-sm text-muted-foreground leading-relaxed">{t.holidayHomes.trustMessage}</p>
        </div>

        {/* Properties */}
        {holidayProperties.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {holidayProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-muted-foreground">{t.search.noResults}</p>
          </div>
        )}
      </div>
    </div>
  );
}
