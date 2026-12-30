'use client';

import { useAppStore } from '@/lib/store';
import type { Property } from '@/lib/data/properties';
import { translations } from '@/lib/i18n/translations';
import { Badge } from '@/components/ui/badge';
import { Building2, Home, MapPin, Ruler, BedDouble, Maximize } from 'lucide-react';

interface PropertyCardProps {
  property: Property;
}

function getOperationLabel(operation: string, locale: 'ar' | 'fr') {
  const t = translations[locale];
  switch (operation) {
    case 'sale': return t.search.sale;
    case 'rent': return t.search.rent;
    case 'holiday': return t.search.holiday;
    case 'new-project': return t.search.newProject;
    default: return '';
  }
}

function getPriceLabel(property: Property, locale: 'ar' | 'fr') {
  const t = translations[locale];
  const formatted = property.price.toLocaleString(locale === 'ar' ? 'ar-DZ' : 'fr-DZ');
  const currency = locale === 'ar' ? 'د.ج' : 'DA';
  let suffix = '';
  if (property.operation === 'rent') {
    suffix = ` ${t.listings.perMonth}`;
  } else if (property.operation === 'holiday') {
    suffix = ` ${t.listings.perDay}`;
  }
  return `${formatted} ${currency}${suffix}`;
}

function getOperationColor(operation: string) {
  switch (operation) {
    case 'sale': return 'bg-teal-600 text-white';
    case 'rent': return 'bg-amber-600 text-white';
    case 'holiday': return 'bg-sky-600 text-white';
    case 'new-project': return 'bg-emerald-700 text-white';
    default: return 'bg-gray-600 text-white';
  }
}

function renderPropertyIcon(type: string) {
  switch (type) {
    case 'villa': return <Home className="h-12 w-12 text-muted-foreground/30" />;
    case 'house': return <DoorOpenIcon className="h-12 w-12 text-muted-foreground/30" />;
    case 'land': return <Maximize className="h-12 w-12 text-muted-foreground/30" />;
    default: return <Building2 className="h-12 w-12 text-muted-foreground/30" />;
  }
}

function DoorOpenIcon(props: React.SVGProps<SVGSVGElement> & { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M19 2H10L2 12h9l1 10h7V2z" />
      <path d="M15 12h2" />
    </svg>
  );
}

function StarIcon(props: React.SVGProps<SVGSVGElement> & { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

export default function PropertyCard({ property }: PropertyCardProps) {
  const { locale, setCurrentPage, setSelectedPropertyId } = useAppStore();
  const t = translations[locale];

  const handleClick = () => {
    setSelectedPropertyId(property.id);
    setCurrentPage('property-detail');
  };

  const title = locale === 'ar' ? property.titleAr : property.titleFr;
  const wilaya = locale === 'ar' ? property.wilayaAr : property.wilayaFr;
  const city = locale === 'ar' ? property.cityAr : property.cityFr;

  return (
    <button
      onClick={handleClick}
      className="property-card w-full text-start rounded-xl border border-border bg-card overflow-hidden cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {/* Image placeholder */}
      <div className="relative aspect-[16/9] bg-gradient-to-br from-muted to-muted/60 flex items-center justify-center">
        {renderPropertyIcon(property.type)}
        {/* Operation badge */}
        <Badge className={`absolute top-3 start-3 ${getOperationColor(property.operation)} text-xs font-medium px-2 py-0.5`}>
          {getOperationLabel(property.operation, locale)}
        </Badge>
        {/* Featured badge */}
        {property.featured && (
          <Badge className="absolute top-3 end-3 bg-amber-500 text-white text-xs font-medium px-2 py-0.5">
            <StarIcon className="h-3 w-3 me-1" />
            {locale === 'ar' ? 'مميز' : 'En vedette'}
          </Badge>
        )}
      </div>

      {/* Content */}
      <div className="p-4 space-y-2.5">
        {/* Price */}
        <p className="text-lg font-bold text-primary">
          {getPriceLabel(property, locale)}
        </p>

        {/* Title */}
        <h3 className="text-sm font-semibold text-foreground line-clamp-1 leading-snug">
          {title}
        </h3>

        {/* Location */}
        <div className="flex items-center gap-1.5 text-muted-foreground text-xs">
          <MapPin className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">{city}, {wilaya}</span>
        </div>

        {/* Key stats */}
        <div className="flex items-center gap-3 pt-1 border-t border-border">
          {property.area > 0 && (
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Ruler className="h-3.5 w-3.5" />
              <span>{property.area} {t.listings.sqm}</span>
            </div>
          )}
          {property.rooms > 0 && (
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <BedDouble className="h-3.5 w-3.5" />
              <span>{property.rooms} {t.listings.rooms}</span>
            </div>
          )}
        </div>
      </div>
    </button>
  );
}
