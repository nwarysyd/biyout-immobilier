'use client';

import { useAppStore } from '@/lib/store';
import { translations } from '@/lib/i18n/translations';
import { getPropertyById, sampleProperties } from '@/lib/data/properties';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  ArrowRight,
  ArrowLeft,
  MapPin,
  Ruler,
  BedDouble,
  Bath,
  Calendar,
  Building2,
  Phone,
  MessageCircle,
  Home,
  Check,
  Navigation,
  Share2,
} from 'lucide-react';
import { useState } from 'react';
import PropertyCard from '@/components/shared/PropertyCard';

export default function PropertyDetailPage() {
  const { locale, selectedPropertyId, setCurrentPage, setSelectedPropertyId } = useAppStore();
  const t = translations[locale];
  const [inquirySent, setInquirySent] = useState(false);

  const property = selectedPropertyId ? getPropertyById(selectedPropertyId) : undefined;

  if (!property) {
    return (
      <div className="section-fade container mx-auto px-4 sm:px-6 py-20 text-center">
        <p className="text-muted-foreground">{t.general.error}</p>
        <Button onClick={() => setCurrentPage('listings')} className="mt-4 min-h-[44px]">
          {t.general.back}
        </Button>
      </div>
    );
  }

  const title = locale === 'ar' ? property.titleAr : property.titleFr;
  const description = locale === 'ar' ? property.descriptionAr : property.descriptionFr;
  const wilaya = locale === 'ar' ? property.wilayaAr : property.wilayaFr;
  const city = locale === 'ar' ? property.cityAr : property.cityFr;
  const neighborhood = locale === 'ar' ? property.neighborhoodAr : property.neighborhoodFr;
  const formattedPrice = property.price.toLocaleString(locale === 'ar' ? 'ar-DZ' : 'fr-DZ');
  const currency = locale === 'ar' ? 'د.ج' : 'DA';

  let priceSuffix = '';
  if (property.operation === 'rent') priceSuffix = ` ${t.listings.perMonth}`;
  else if (property.operation === 'holiday') priceSuffix = ` ${t.listings.perDay}`;

  const operationLabel = {
    sale: t.search.sale,
    rent: t.search.rent,
    holiday: t.search.holiday,
    'new-project': t.search.newProject,
  }[property.operation];

  const relatedProperties = sampleProperties
    .filter((p) => p.id !== property.id && (p.wilayaCode === property.wilayaCode || p.type === property.type))
    .slice(0, 3);

  const keyFacts = [
    { icon: Ruler, label: t.propertyDetail.area, value: `${property.area} ${t.listings.sqm}` },
    { icon: BedDouble, label: t.listings.rooms, value: String(property.rooms) },
    { icon: Bath, label: t.listings.bathrooms, value: String(property.bathrooms) },
    { icon: Calendar, label: t.listings.floor, value: property.floor === 0 ? (locale === 'ar' ? 'أرضي' : 'RDC') : String(property.floor) },
    ...(property.yearBuilt ? [{ icon: Calendar, label: t.listings.yearBuilt, value: String(property.yearBuilt) }] : []),
  ];

  const handleSubmitInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    setInquirySent(true);
  };

  const BackArrow = locale === 'ar' ? ArrowRight : ArrowLeft;

  return (
    <div className="section-fade">
      <div className="container mx-auto px-4 sm:px-6 py-6">
        {/* Back button */}
        <button
          onClick={() => setCurrentPage('listings')}
          className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6 min-h-[44px]"
        >
          <BackArrow className="h-4 w-4" />
          {t.general.back}
        </button>

        {/* Image gallery placeholder */}
        <div className="rounded-2xl overflow-hidden mb-6">
          <div className="aspect-[16/9] sm:aspect-[2/1] bg-gradient-to-br from-muted to-muted/60 flex items-center justify-center">
            <Building2 className="h-20 w-20 text-muted-foreground/20" />
          </div>
          {/* Thumbnail row */}
          <div className="flex gap-2 p-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex-1 aspect-[16/9] rounded-lg bg-muted/50 flex items-center justify-center">
                <Building2 className="h-6 w-6 text-muted-foreground/15" />
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Title and price */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 flex-wrap">
                <Badge className="bg-teal-600 text-white">{operationLabel}</Badge>
                {property.featured && (
                  <Badge className="bg-amber-500 text-white">
                    {locale === 'ar' ? 'مميز' : 'En vedette'}
                  </Badge>
                )}
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold">{title}</h1>
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span className="text-sm">{neighborhood}, {city}, {wilaya}</span>
              </div>
              <p className="text-2xl font-bold text-primary">
                {formattedPrice} {currency}{priceSuffix}
              </p>
            </div>

            <Separator />

            {/* Key facts */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {keyFacts.map((fact, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                  <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 text-primary shrink-0">
                    <fact.icon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">{fact.label}</p>
                    <p className="text-sm font-semibold">{fact.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <Separator />

            {/* Features */}
            <div>
              <h2 className="text-lg font-semibold mb-3">{t.propertyDetail.features}</h2>
              <div className="flex flex-wrap gap-2">
                {property.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted text-sm">
                    <Check className="h-3.5 w-3.5 text-primary" />
                    {feature}
                  </div>
                ))}
              </div>
            </div>

            <Separator />

            {/* Description */}
            <div>
              <h2 className="text-lg font-semibold mb-3">{t.propertyDetail.description}</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
            </div>

            <Separator />

            {/* Map placeholder */}
            <div>
              <h2 className="text-lg font-semibold mb-3">{t.propertyDetail.location}</h2>
              <div className="aspect-[16/9] rounded-xl bg-muted/50 flex items-center justify-center">
                <div className="text-center space-y-2">
                  <Navigation className="h-8 w-8 mx-auto text-muted-foreground/40" />
                  <p className="text-sm text-muted-foreground">{city}, {wilaya}</p>
                </div>
              </div>
            </div>

            {/* Commute widget placeholder */}
            <div className="p-5 rounded-xl border border-border bg-muted/30">
              <h3 className="text-base font-semibold mb-1">{t.propertyDetail.commuteWidget}</h3>
              <p className="text-xs text-muted-foreground">{t.propertyDetail.commuteWidgetDesc}</p>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            {/* Agent card */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Building2 className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-semibold">{property.agentName}</p>
                  <p className="text-xs text-muted-foreground">{wilaya}</p>
                </div>
              </div>

              {/* Contact buttons */}
              <div className="space-y-2">
                <a
                  href={`https://wa.me/${property.agentPhone.replace(/\s/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-[#25D366] text-white text-sm font-medium hover:bg-[#20BD5A] transition-colors min-h-[44px]"
                >
                  <MessageCircle className="h-4 w-4" />
                  {t.propertyDetail.whatsapp}
                </a>
                <a
                  href={`tel:${property.agentPhone}`}
                  className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg border border-primary text-primary text-sm font-medium hover:bg-primary/5 transition-colors min-h-[44px]"
                >
                  <Phone className="h-4 w-4" />
                  {t.propertyDetail.callNow}
                </a>
              </div>
            </div>

            {/* Inquiry form */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <h3 className="text-base font-semibold">{t.propertyDetail.sendInquiry}</h3>

              {inquirySent ? (
                <div className="text-center py-6 space-y-2">
                  <div className="w-12 h-12 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
                    <Check className="h-5 w-5 text-primary" />
                  </div>
                  <p className="text-sm text-muted-foreground">{t.propertyDetail.inquirySent}</p>
                </div>
              ) : (
                <form onSubmit={handleSubmitInquiry} className="space-y-3">
                  <div className="space-y-1.5">
                    <Label className="text-xs">{t.propertyDetail.name}</Label>
                    <Input className="min-h-[44px]" required />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs">{t.propertyDetail.phone}</Label>
                    <Input className="min-h-[44px]" type="tel" required dir="ltr" />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs">{t.propertyDetail.message}</Label>
                    <Textarea className="min-h-[80px]" rows={3} required />
                  </div>
                  <Button type="submit" className="w-full min-h-[44px]">
                    {t.propertyDetail.sendInquiry}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Related properties */}
        {relatedProperties.length > 0 && (
          <div className="mt-12">
            <h2 className="text-xl font-bold mb-6">{t.listings.similarProperties}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {relatedProperties.map((p) => (
                <PropertyCard key={p.id} property={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
