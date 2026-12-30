'use client';

import { useAppStore } from '@/lib/store';
import { translations } from '@/lib/i18n/translations';
import { wilayas, getWilayaByCode } from '@/lib/data/wilayas';
import { getPropertiesByWilaya } from '@/lib/data/properties';
import PropertyCard from '@/components/shared/PropertyCard';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MapPin, ArrowRight, ArrowLeft } from 'lucide-react';

const wilayaCities: Record<number, { ar: string; fr: string }[]> = {
  16: [
    { ar: 'الجزائر العاصمة', fr: 'Alger' },
    { ar: 'باب الزوار', fr: 'Bab Ezzouar' },
    { ar: 'حي الظهرة', fr: 'El Dahr' },
    { ar: 'حيدرة', fr: 'Hydra' },
    { ar: 'الحراش', fr: 'El Harrach' },
  ],
  31: [
    { ar: 'وهران', fr: 'Oran' },
    { ar: 'الكانتاوي', fr: 'El Kantawi' },
    { ar: 'بئر الجير', fr: 'Bir El Djir' },
    { ar: 'عين التورك', fr: 'Ain Turk' },
  ],
  25: [
    { ar: 'قسنطينة', fr: 'Constantine' },
    { ar: 'علي منجلي', fr: 'Ali Mendjeli' },
    { ar: 'الخروب', fr: 'El Khroub' },
  ],
  6: [
    { ar: 'بجاية', fr: 'Bejaia' },
    { ar: 'تيجزرت', fr: 'Tigzirt' },
    { ar: 'أقبو', fr: 'Aokas' },
  ],
  54: [
    { ar: 'تقرت', fr: 'Touggourt' },
    { ar: 'الحامة', fr: 'El Hamma' },
    { ar: 'تماسين', fr: 'Temacine' },
  ],
};

export default function WilayaPage() {
  const { locale, selectedWilaya, setSearchFilters, setCurrentPage } = useAppStore();
  const t = translations[locale];

  const wilayaCode = selectedWilaya ? Number(selectedWilaya) : 16;
  const wilaya = getWilayaByCode(wilayaCode) || wilayas[0];
  const wilayaName = locale === 'ar' ? wilaya.nameAr : wilaya.nameFr;
  const properties = getPropertiesByWilaya(wilayaCode);
  const cities = wilayaCities[wilayaCode] || [
    { ar: locale === 'ar' ? 'المدينة الرئيسية' : 'Ville principale', fr: locale === 'ar' ? 'المدينة الرئيسية' : 'Ville principale' },
  ];

  const goToListings = (operation: 'sale' | 'rent' | 'holiday') => {
    setSearchFilters({ operation, wilaya: String(wilayaCode) });
    setCurrentPage('listings');
  };

  return (
    <div className="section-fade">
      <div className="bg-muted/40 border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 py-10">
          <div className="flex items-center gap-2 text-primary mb-2">
            <MapPin className="h-5 w-5" />
            <span className="text-sm font-medium">{wilayaCode}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold">
            {t.wilayaPage.propertiesIn} {wilayaName}
          </h1>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 py-10 space-y-8">
        {/* Operation tabs */}
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={() => goToListings('sale')} className="min-h-[44px]">
            {t.wilayaPage.forSaleIn} {wilayaName}
          </Button>
          <Button variant="outline" onClick={() => goToListings('rent')} className="min-h-[44px]">
            {t.wilayaPage.forRentIn} {wilayaName}
          </Button>
          <Button variant="outline" onClick={() => goToListings('holiday')} className="min-h-[44px]">
            {t.search.holiday} - {wilayaName}
          </Button>
        </div>

        {/* Featured cities */}
        <div>
          <h2 className="text-lg font-semibold mb-4">{t.wilayaPage.featuredCities}</h2>
          <div className="flex flex-wrap gap-2">
            {cities.map((city) => (
              <Badge
                key={locale === 'ar' ? city.ar : city.fr}
                variant="secondary"
                className="px-3 py-1.5 text-sm cursor-pointer"
              >
                {locale === 'ar' ? city.ar : city.fr}
              </Badge>
            ))}
          </div>
        </div>

        {/* Properties */}
        {properties.length > 0 ? (
          <>
            <h2 className="text-lg font-semibold">{t.wilayaPage.browseProperties}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {properties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-16">
            <p className="text-muted-foreground">{t.search.noResults}</p>
          </div>
        )}
      </div>
    </div>
  );
}
