'use client';

import { useAppStore } from '@/lib/store';
import { translations } from '@/lib/i18n/translations';
import { Search, GitCompareArrows, MessageCircle, CheckCircle } from 'lucide-react';

export default function HowItWorks() {
  const { locale } = useAppStore();
  const t = translations[locale];

  const steps = [
    { num: 1, icon: Search, title: t.howItWorks.search, desc: t.howItWorks.searchDesc },
    { num: 2, icon: GitCompareArrows, title: t.howItWorks.compare, desc: t.howItWorks.compareDesc },
    { num: 3, icon: MessageCircle, title: t.howItWorks.contact, desc: t.howItWorks.contactDesc },
    { num: 4, icon: CheckCircle, title: t.howItWorks.decide, desc: t.howItWorks.decideDesc },
  ];

  return (
    <section className="section-fade py-14 sm:py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6">
        <h2 className="text-2xl sm:text-3xl font-bold mb-10">{t.home.howItWorks}</h2>

        {/* Desktop: horizontal */}
        <div className="hidden md:grid md:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <div key={step.num} className="relative flex flex-col items-center text-center space-y-3">
              <div className="flex items-center justify-center w-14 h-14 rounded-full bg-primary text-primary-foreground font-bold text-xl">
                {step.num}
              </div>
              {i < steps.length - 1 && (
                <div className="absolute top-7 start-[calc(50%+2rem)] w-[calc(100%-4rem)] h-0.5 bg-border" />
              )}
              <h3 className="text-base font-semibold">{step.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>

        {/* Mobile: vertical */}
        <div className="md:hidden space-y-6">
          {steps.map((step) => (
            <div key={step.num} className="flex gap-4">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary text-primary-foreground font-bold text-lg shrink-0">
                {step.num}
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base font-semibold">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
