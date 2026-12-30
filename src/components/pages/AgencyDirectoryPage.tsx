'use client';

import { useAppStore } from '@/lib/store';
import { translations } from '@/lib/i18n/translations';
import { sampleAgencies } from '@/lib/data/agencies';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { MapPin, Phone, CheckCircle, Building2 } from 'lucide-react';

export default function AgencyDirectoryPage() {
  const { locale } = useAppStore();
  const t = translations[locale];

  return (
    <div className="section-fade">
      <div className="bg-muted/40 border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 py-10">
          <div className="flex items-center gap-2 text-primary mb-2">
            <Building2 className="h-5 w-5" />
            <span className="text-sm font-medium">{t.nav.agencies}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold">{t.agencies.title}</h1>
          <p className="text-sm text-muted-foreground mt-2 max-w-xl leading-relaxed">{t.agencies.subtitle}</p>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {sampleAgencies.map((agency) => {
            const name = locale === 'ar' ? agency.nameAr : agency.nameFr;
            const location = locale === 'ar' ? agency.wilayaAr : agency.wilayaFr;
            const address = locale === 'ar' ? agency.addressAr : agency.addressFr;
            const specialties = locale === 'ar' ? agency.specialtiesAr : agency.specialtiesFr;

            return (
              <Card key={agency.id} className="overflow-hidden hover:shadow-md transition-shadow">
                <CardContent className="p-5 space-y-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                        <Building2 className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold">{name}</h3>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <MapPin className="h-3 w-3" />
                          <span>{location}</span>
                        </div>
                      </div>
                    </div>
                    {agency.verified && (
                      <div className="flex items-center gap-1 text-xs text-emerald-600 dark:text-emerald-400 shrink-0">
                        <CheckCircle className="h-3.5 w-3.5" />
                        <span>{t.agencies.verified}</span>
                      </div>
                    )}
                  </div>

                  <p className="text-xs text-muted-foreground">{address}</p>

                  {/* Specialties */}
                  <div className="flex flex-wrap gap-1.5">
                    {specialties.map((spec) => (
                      <Badge key={spec} variant="secondary" className="text-xs">
                        {spec}
                      </Badge>
                    ))}
                  </div>

                  {/* Listing count */}
                  <div className="flex items-center justify-between pt-2 border-t border-border">
                    <span className="text-xs text-muted-foreground">
                      {agency.listingCount} {t.agencies.listings}
                    </span>
                    <a
                      href={`tel:${agency.phone}`}
                      className="flex items-center gap-1.5 text-xs text-primary font-medium hover:underline min-h-[44px]"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      {t.agencies.contactAgency}
                    </a>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
