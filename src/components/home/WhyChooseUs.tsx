'use client';

import { useAppStore } from '@/lib/store';
import { translations } from '@/lib/i18n/translations';
import { ShieldCheck, Map, Headphones, Sparkles } from 'lucide-react';

export default function WhyChooseUs() {
  const { locale } = useAppStore();
  const t = translations[locale];

  const items = [
    { icon: ShieldCheck, title: t.whyChooseUs.trust, desc: t.whyChooseUs.trustDesc },
    { icon: Map, title: t.whyChooseUs.national, desc: t.whyChooseUs.nationalDesc },
    { icon: Headphones, title: t.whyChooseUs.support, desc: t.whyChooseUs.supportDesc },
    { icon: Sparkles, title: t.whyChooseUs.premium, desc: t.whyChooseUs.premiumDesc },
  ];

  return (
    <section className="section-fade py-14 sm:py-20">
      <div className="container mx-auto px-4 sm:px-6">
        <h2 className="text-2xl sm:text-3xl font-bold mb-8">{t.home.whyChooseUs}</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {items.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-border bg-card p-6 space-y-3"
            >
              <div className="flex items-center justify-center w-11 h-11 rounded-lg bg-primary/10 text-primary">
                <item.icon className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
