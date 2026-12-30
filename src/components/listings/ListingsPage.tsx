'use client';

import { useAppStore } from '@/lib/store';
import { translations } from '@/lib/i18n/translations';
import { sampleProperties } from '@/lib/data/properties';
import { wilayas } from '@/lib/data/wilayas';
import PropertyCard from '@/components/shared/PropertyCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from '@/components/ui/sheet';
import { SlidersHorizontal, Search, Map } from 'lucide-react';
import { useState, useMemo } from 'react';
import type { SearchFilters, Locale } from '@/lib/store';

function getOperationOptions(t: typeof translations.ar) {
  return [
    { value: 'all', label: t.search.all },
    { value: 'sale', label: t.search.sale },
    { value: 'rent', label: t.search.rent },
    { value: 'holiday', label: t.search.holiday },
    { value: 'new-project', label: t.search.newProject },
  ];
}

function getTypeOptions(t: typeof translations.ar) {
  return [
    { value: 'all', label: t.search.all },
    { value: 'apartment', label: t.search.apartment },
    { value: 'villa', label: t.search.villa },
    { value: 'house', label: t.search.house },
    { value: 'land', label: t.search.land },
    { value: 'commercial', label: t.search.commercial },
    { value: 'office', label: t.search.office },
    { value: 'studio', label: t.search.studio },
    { value: 'duplex', label: t.search.duplex },
  ];
}

function getSortOptions(t: typeof translations.ar) {
  return [
    { value: 'newest', label: t.search.newest },
    { value: 'price-asc', label: t.search.priceAsc },
    { value: 'price-desc', label: t.search.priceDesc },
    { value: 'area-desc', label: t.search.areaDesc },
  ];
}

interface FilterContentProps {
  localFilters: SearchFilters;
  setLocalFilters: React.Dispatch<React.SetStateAction<SearchFilters>>;
  onApply: () => void;
  onReset: () => void;
  t: typeof translations.ar;
  locale: Locale;
}

function FilterContent({ localFilters, setLocalFilters, onApply, onReset, t, locale }: FilterContentProps) {
  const operationOptions = getOperationOptions(t);
  const typeOptions = getTypeOptions(t);

  return (
    <div className="space-y-5">
      {/* Operation type */}
      <div className="space-y-2">
        <label className="text-sm font-medium">{t.search.sale} / {t.search.rent}</label>
        <div className="flex flex-wrap gap-2">
          {operationOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setLocalFilters((prev) => ({ ...prev, operation: opt.value as SearchFilters['operation'] }))}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors min-h-[36px] ${
                localFilters.operation === opt.value
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'border-border text-muted-foreground hover:border-primary'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Property type */}
      <div className="space-y-2">
        <label className="text-sm font-medium">{t.search.propertyType}</label>
        <Select
          value={localFilters.propertyType}
          onValueChange={(v) => setLocalFilters((prev) => ({ ...prev, propertyType: v }))}
        >
          <SelectTrigger className="min-h-[44px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {typeOptions.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Wilaya */}
      <div className="space-y-2">
        <label className="text-sm font-medium">{t.search.wilaya}</label>
        <Select
          value={localFilters.wilaya}
          onValueChange={(v) => setLocalFilters((prev) => ({ ...prev, wilaya: v }))}
        >
          <SelectTrigger className="min-h-[44px]">
            <SelectValue placeholder={t.search.wilaya} />
          </SelectTrigger>
          <SelectContent>
            {wilayas.map((w) => (
              <SelectItem key={w.code} value={String(w.code)}>
                {locale === 'ar' ? w.nameAr : w.nameFr}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Price range */}
      <div className="space-y-2">
        <label className="text-sm font-medium">{t.search.priceRange}</label>
        <div className="flex gap-2">
          <Input
            type="number"
            placeholder={locale === 'ar' ? 'الحد الأدنى' : 'Min'}
            value={localFilters.priceMin || ''}
            onChange={(e) => setLocalFilters((prev) => ({ ...prev, priceMin: Number(e.target.value) }))}
            className="min-h-[44px]"
            dir="ltr"
          />
          <Input
            type="number"
            placeholder={locale === 'ar' ? 'الحد الأقصى' : 'Max'}
            value={localFilters.priceMax || ''}
            onChange={(e) => setLocalFilters((prev) => ({ ...prev, priceMax: Number(e.target.value) }))}
            className="min-h-[44px]"
            dir="ltr"
          />
        </div>
      </div>

      {/* Rooms */}
      <div className="space-y-2">
        <label className="text-sm font-medium">{t.search.rooms}</label>
        <Input
          type="number"
          placeholder={locale === 'ar' ? 'الحد الأدنى' : 'Min'}
          value={localFilters.roomsMin || ''}
          onChange={(e) => setLocalFilters((prev) => ({ ...prev, roomsMin: Number(e.target.value) }))}
          className="min-h-[44px]"
          dir="ltr"
        />
      </div>

      {/* Actions */}
      <div className="flex gap-2 pt-2">
        <Button onClick={onApply} className="flex-1 min-h-[44px]">
          {t.hero.searchBtn}
        </Button>
        <Button
          variant="outline"
          onClick={onReset}
          className="min-h-[44px]"
        >
          {t.search.resetFilters}
        </Button>
      </div>
    </div>
  );
}

export default function ListingsPage() {
  const { locale, searchFilters, setSearchFilters, resetSearchFilters } = useAppStore();
  const t = translations[locale];
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [localFilters, setLocalFilters] = useState(searchFilters);

  const filteredProperties = useMemo(() => {
    let result = [...sampleProperties];

    if (searchFilters.operation !== 'all') {
      result = result.filter((p) => p.operation === searchFilters.operation);
    }
    if (searchFilters.propertyType !== 'all') {
      result = result.filter((p) => p.type === searchFilters.propertyType);
    }
    if (searchFilters.wilaya) {
      result = result.filter((p) => p.wilayaCode === Number(searchFilters.wilaya));
    }
    if (searchFilters.roomsMin > 0) {
      result = result.filter((p) => p.rooms >= searchFilters.roomsMin);
    }
    if (searchFilters.priceMin > 0) {
      result = result.filter((p) => p.price >= searchFilters.priceMin);
    }
    if (searchFilters.priceMax > 0) {
      result = result.filter((p) => p.price <= searchFilters.priceMax);
    }

    return result;
  }, [searchFilters]);

  const applyFilters = () => {
    setSearchFilters(localFilters);
    setFiltersOpen(false);
  };

  const handleReset = () => {
    resetSearchFilters();
    setLocalFilters({
      operation: 'all',
      propertyType: 'all',
      wilaya: '',
      city: '',
      neighborhood: '',
      priceMin: 0,
      priceMax: 0,
      areaMin: 0,
      areaMax: 0,
      roomsMin: 0,
      roomsMax: 0,
      furnished: 'all',
      sortBy: 'newest',
    });
  };

  const operationOptions = getOperationOptions(t);
  const sortOptions = getSortOptions(t);

  const activeOperationLabel = operationOptions.find((o) => o.value === searchFilters.operation)?.label || '';

  return (
    <div className="section-fade">
      {/* Page header */}
      <div className="bg-muted/40 border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 py-8">
          <h1 className="text-2xl sm:text-3xl font-bold">{t.listings.title}</h1>
          <p className="text-sm text-muted-foreground mt-1">
            {filteredProperties.length} {t.search.results}
            {activeOperationLabel && searchFilters.operation !== 'all' && (
              <Badge variant="secondary" className="ms-2 text-xs">{activeOperationLabel}</Badge>
            )}
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 py-6">
        {/* Toolbar */}
        <div className="flex items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-2">
            {/* Mobile filter trigger */}
            <Sheet open={filtersOpen} onOpenChange={setFiltersOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" className="sm:hidden min-h-[44px] gap-2">
                  <SlidersHorizontal className="h-4 w-4" />
                  {t.search.advancedSearch}
                </Button>
              </SheetTrigger>
              <SheetContent side={locale === 'ar' ? 'right' : 'left'} className="w-80 overflow-y-auto">
                <SheetTitle className="sr-only">{t.search.advancedSearch}</SheetTitle>
                <div className="pt-6">
                  <h2 className="text-lg font-semibold mb-4">{t.search.advancedSearch}</h2>
                  <FilterContent
                    localFilters={localFilters}
                    setLocalFilters={setLocalFilters}
                    onApply={applyFilters}
                    onReset={handleReset}
                    t={t}
                    locale={locale}
                  />
                </div>
              </SheetContent>
            </Sheet>
          </div>

          <div className="flex items-center gap-2">
            {/* Sort */}
            <Select
              value={searchFilters.sortBy}
              onValueChange={(v) => setSearchFilters({ sortBy: v as typeof searchFilters.sortBy })}
            >
              <SelectTrigger className="w-auto min-w-[140px] min-h-[44px] text-sm">
                <SelectValue placeholder={t.search.sortBy} />
              </SelectTrigger>
              <SelectContent>
                {sortOptions.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Map view placeholder */}
            <Button variant="outline" className="min-h-[44px] gap-2" disabled>
              <Map className="h-4 w-4" />
              <span className="hidden sm:inline">{t.search.mapSearch}</span>
            </Button>
          </div>
        </div>

        {/* Desktop filters inline */}
        <div className="hidden sm:block mb-6 p-5 rounded-xl border border-border bg-card">
          <FilterContent
            localFilters={localFilters}
            setLocalFilters={setLocalFilters}
            onApply={applyFilters}
            onReset={handleReset}
            t={t}
            locale={locale}
          />
        </div>

        {/* Results grid */}
        {filteredProperties.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 space-y-4">
            <Search className="h-12 w-12 mx-auto text-muted-foreground/40" />
            <p className="text-lg font-medium text-muted-foreground">{t.search.noResults}</p>
            <Button
              variant="outline"
              onClick={handleReset}
              className="min-h-[44px]"
            >
              {t.search.resetFilters}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
