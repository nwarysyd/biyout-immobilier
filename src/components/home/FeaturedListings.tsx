'use client';

import { useAppStore } from '@/lib/store';
import { translations } from '@/lib/i18n/translations';
import { getFeaturedProperties } from '@/lib/data/properties';
import PropertyCard from '@/components/shared/PropertyCard';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function FeaturedListings() {
  const { locale, setCurrentPage } = useAppStore();
  const t = translations[locale];
  const featured = getFeaturedProperties();

  return (
    <section className="section-fade py-14 sm:py-20">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold">{t.home.featuredListings}</h2>
          </div>
          <Button
            variant="outline"
            onClick={() => {
              setCurrentPage('listings');
            }}
            className="hidden sm:flex items-center gap-1.5 min-h-[44px]"
          >
            {t.listings.viewAll}
            {locale === 'ar' ? <ArrowLeft className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featured.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Button
            variant="outline"
            onClick={() => setCurrentPage('listings')}
            className="w-full min-h-[44px]"
          >
            {t.listings.viewAll}
          </Button>
        </div>
      </div>
    </section>
  );
}
