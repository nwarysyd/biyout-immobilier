'use client';

import { useAppStore } from '@/lib/store';
import { translations } from '@/lib/i18n/translations';
import { Quote } from 'lucide-react';

export default function TestimonialsSection() {
  const { locale } = useAppStore();
  const t = translations[locale];

  const items = t.testimonials.items;

  return (
    <section className="section-fade py-14 sm:py-20">
      <div className="container mx-auto px-4 sm:px-6">
        <h2 className="text-2xl sm:text-3xl font-bold mb-8">{t.home.testimonials}</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {items.map((item, i) => (
            <div
              key={i}
              className="rounded-xl border border-border bg-card p-6 space-y-4"
            >
              <Quote className="h-6 w-6 text-primary/20" />
              <p className="text-sm text-muted-foreground leading-relaxed">
                &ldquo;{item.text}&rdquo;
              </p>
              <div className="pt-2 border-t border-border">
                <p className="text-sm font-semibold">{item.name}</p>
                <p className="text-xs text-muted-foreground">{item.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
