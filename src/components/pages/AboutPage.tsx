'use client';

import { useAppStore } from '@/lib/store';
import { translations } from '@/lib/i18n/translations';
import { ShieldCheck, Award, MapPin, Heart, Building2, Target, Eye } from 'lucide-react';

export default function AboutPage() {
  const { locale } = useAppStore();
  const t = translations[locale];

  const values = [
    { icon: ShieldCheck, title: t.about.trust, desc: t.about.trustText },
    { icon: Award, title: t.about.excellence, desc: t.about.excellenceText },
    { icon: MapPin, title: t.about.localNational, desc: t.about.localNationalText },
    { icon: Heart, title: t.about.clientFirst, desc: t.about.clientFirstText },
  ];

  return (
    <div className="section-fade">
      <div className="bg-muted/40 border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 py-10">
          <h1 className="text-2xl sm:text-3xl font-bold">{t.about.title}</h1>
          <p className="text-sm text-muted-foreground mt-2 max-w-2xl leading-relaxed">{t.about.subtitle}</p>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 py-10 space-y-14">
        {/* Story */}
        <div className="max-w-3xl mx-auto">
          <div className="rounded-xl border border-border bg-card p-8 sm:p-10 space-y-4">
            <p className="text-sm text-muted-foreground leading-loose">{t.about.story}</p>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="rounded-xl border border-border bg-card p-6 space-y-3">
            <div className="flex items-center justify-center w-11 h-11 rounded-lg bg-primary/10 text-primary">
              <Target className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-semibold">
              {locale === 'ar' ? 'المهمة' : 'Mission'}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{t.about.mission}</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-6 space-y-3">
            <div className="flex items-center justify-center w-11 h-11 rounded-lg bg-primary/10 text-primary">
              <Eye className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-semibold">
              {locale === 'ar' ? 'الرؤية' : 'Vision'}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{t.about.vision}</p>
          </div>
        </div>

        {/* Values */}
        <div>
          <h2 className="text-2xl font-bold mb-6">{t.about.values}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {values.map((val) => (
              <div
                key={val.title}
                className="rounded-xl border border-border bg-card p-6 space-y-3"
              >
                <div className="flex items-center justify-center w-11 h-11 rounded-lg bg-primary/10 text-primary">
                  <val.icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-semibold">{val.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Headquarters */}
        <div>
          <h2 className="text-2xl font-bold mb-6">{t.about.headquarters}</h2>
          <div className="rounded-xl border border-border overflow-hidden">
            <div className="aspect-[16/6] bg-muted/50 flex items-center justify-center">
              <div className="text-center space-y-2">
                <MapPin className="h-8 w-8 mx-auto text-primary/40" />
                <p className="text-sm text-muted-foreground">{t.about.headquartersAddress}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
