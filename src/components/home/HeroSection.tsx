'use client';

import { useAppStore } from '@/lib/store';
import { translations } from '@/lib/i18n/translations';
import { wilayas } from '@/lib/data/wilayas';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import { Search, Building2 } from 'lucide-react';
import { useState } from 'react';

export default function HeroSection() {
  const { locale, setSearchFilters, setCurrentPage } = useAppStore();
  const t = translations[locale];
  const [activeTab, setActiveTab] = useState<string>('sale');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedWilaya, setSelectedWilaya] = useState('');

  const handleSearch = () => {
    setSearchFilters({
      operation: activeTab as 'sale' | 'rent' | 'holiday' | 'new-project',
      propertyType: selectedType,
      wilaya: selectedWilaya,
    });
    setCurrentPage('listings');
  };

  const tabs = [
    { key: 'sale', label: t.search.sale },
    { key: 'rent', label: t.search.rent },
    { key: 'holiday', label: t.search.holiday },
    { key: 'new-project', label: t.search.newProject },
  ];

  return (
    <section className="relative hero-overlay text-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 py-16 sm:py-24 lg:py-32 relative z-10">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          {/* Headline */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight tracking-tight">
            {t.hero.headline}
          </h1>
          <p className="text-base sm:text-lg text-white/80 max-w-2xl mx-auto leading-relaxed">
            {t.hero.subheadline}
          </p>
        </div>

        {/* Search bar */}
        <div className="max-w-4xl mx-auto mt-10">
          {/* Tabs */}
          <div className="flex items-center gap-1 mb-4 overflow-x-auto pb-1">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors min-h-[44px] ${
                  activeTab === tab.key
                    ? 'bg-white text-teal-800'
                    : 'bg-white/15 text-white hover:bg-white/25'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search form */}
          <div className="bg-white rounded-xl p-3 sm:p-4 shadow-lg flex flex-col sm:flex-row gap-3">
            <div className="flex-1 min-w-0">
              <Select value={selectedType} onValueChange={setSelectedType}>
                <SelectTrigger className="w-full min-h-[44px]">
                  <SelectValue placeholder={t.search.propertyType} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t.search.all}</SelectItem>
                  <SelectItem value="apartment">{t.search.apartment}</SelectItem>
                  <SelectItem value="villa">{t.search.villa}</SelectItem>
                  <SelectItem value="house">{t.search.house}</SelectItem>
                  <SelectItem value="land">{t.search.land}</SelectItem>
                  <SelectItem value="commercial">{t.search.commercial}</SelectItem>
                  <SelectItem value="office">{t.search.office}</SelectItem>
                  <SelectItem value="studio">{t.search.studio}</SelectItem>
                  <SelectItem value="duplex">{t.search.duplex}</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex-1 min-w-0">
              <Select value={selectedWilaya} onValueChange={setSelectedWilaya}>
                <SelectTrigger className="w-full min-h-[44px]">
                  <SelectValue placeholder={t.search.wilaya} />
                </SelectTrigger>
                <SelectContent>
                  {wilayas.map((w) => (
                    <SelectItem key={w.code} value={String(w.code)}>
                      {locale === 'ar' ? w.nameAr : w.nameFr} ({w.code})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Button
              onClick={handleSearch}
              className="bg-teal-700 hover:bg-teal-800 text-white font-semibold min-h-[44px] sm:min-w-[140px]"
            >
              <Search className="h-4 w-4 me-2" />
              {t.hero.searchBtn}
            </Button>
          </div>
        </div>

        {/* Stats row */}
        <div className="max-w-2xl mx-auto mt-10 flex items-center justify-center gap-6 sm:gap-10 flex-wrap text-center">
          {[
            { value: locale === 'ar' ? '12,000+' : '12 000+', label: locale === 'ar' ? 'عقار' : 'biens' },
            { value: '58', label: locale === 'ar' ? 'ولاية' : 'wilayas' },
            { value: locale === 'ar' ? '500+' : '500+', label: locale === 'ar' ? 'وكالة' : 'agences' },
          ].map((stat) => (
            <div key={stat.label} className="space-y-0.5">
              <p className="text-2xl sm:text-3xl font-bold">{stat.value}</p>
              <p className="text-sm text-white/70">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
