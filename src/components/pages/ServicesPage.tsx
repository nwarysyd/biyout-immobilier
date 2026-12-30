'use client';

import { useAppStore } from '@/lib/store';
import { translations } from '@/lib/i18n/translations';
import {
  Building2,
  Home,
  Key,
  Megaphone,
  FileCheck,
  Scale,
  Star,
  TrendingUp,
  Users,
} from 'lucide-react';

export default function ServicesPage() {
  const { locale } = useAppStore();
  const t = translations[locale];

  const services = [
    { icon: Key, title: t.services.selling, desc: t.services.sellingDesc },
    { icon: Home, title: t.services.buying, desc: t.services.buyingDesc },
    { icon: Building2, title: t.services.renting, desc: t.services.rentingDesc },
    { icon: Megaphone, title: t.services.marketing, desc: t.services.marketingDesc },
    { icon: FileCheck, title: t.services.adminSupport, desc: t.services.adminSupportDesc },
    { icon: Scale, title: t.services.valuation, desc: t.services.valuationDesc },
    { icon: Star, title: t.services.promotion, desc: t.services.promotionDesc },
    { icon: TrendingUp, title: t.services.investorSupport, desc: t.services.investorSupportDesc },
  ];

  return (
    <div className="section-fade">
      <div className="bg-muted/40 border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 py-10">
          <h1 className="text-2xl sm:text-3xl font-bold">{t.services.title}</h1>
          <p className="text-sm text-muted-foreground mt-2 max-w-xl leading-relaxed">{t.services.subtitle}</p>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service) => (
            <div
              key={service.title}
              className="rounded-xl border border-border bg-card p-6 space-y-4 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-center w-11 h-11 rounded-lg bg-primary/10 text-primary">
                <service.icon className="h-5 w-5" />
              </div>
              <h3 className="text-base font-semibold">{service.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
