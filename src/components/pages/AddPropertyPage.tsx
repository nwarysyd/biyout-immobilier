'use client';

import { useAppStore } from '@/lib/store';
import { translations } from '@/lib/i18n/translations';
import { wilayas } from '@/lib/data/wilayas';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import { Check } from 'lucide-react';
import { useState } from 'react';

export default function AddPropertyPage() {
  const { locale } = useAppStore();
  const t = translations[locale];
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="section-fade">
        <div className="container mx-auto px-4 sm:px-6 py-20">
          <div className="max-w-md mx-auto text-center space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
              <Check className="h-8 w-8 text-primary" />
            </div>
            <h2 className="text-xl font-bold">{t.addProperty.success}</h2>
            <Button
              onClick={() => setSubmitted(false)}
              variant="outline"
              className="min-h-[44px]"
            >
              {locale === 'ar' ? 'إضافة عقار آخر' : 'Ajouter un autre bien'}
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const propertyTypes = [
    { value: 'apartment', label: t.search.apartment },
    { value: 'villa', label: t.search.villa },
    { value: 'house', label: t.search.house },
    { value: 'land', label: t.search.land },
    { value: 'commercial', label: t.search.commercial },
    { value: 'office', label: t.search.office },
    { value: 'studio', label: t.search.studio },
    { value: 'duplex', label: t.search.duplex },
  ];

  const operationTypes = [
    { value: 'sale', label: t.search.sale },
    { value: 'rent', label: t.search.rent },
    { value: 'holiday', label: t.search.holiday },
  ];

  const conditions = [
    { value: 'new', label: t.addProperty.newBuilding },
    { value: 'good', label: t.addProperty.goodCondition },
    { value: 'renovation', label: t.addProperty.needsRenovation },
  ];

  return (
    <div className="section-fade">
      <div className="bg-muted/40 border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 py-10">
          <h1 className="text-2xl sm:text-3xl font-bold">{t.addProperty.title}</h1>
          <p className="text-sm text-muted-foreground mt-2 max-w-2xl leading-relaxed">{t.addProperty.subtitle}</p>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 py-10">
        <div className="max-w-2xl mx-auto">
          {/* Invitation text */}
          <div className="rounded-xl bg-primary/5 border border-primary/10 p-5 mb-8">
            <p className="text-sm text-muted-foreground leading-relaxed">{t.addProperty.invitation}</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Personal info */}
            <div className="space-y-4">
              <h2 className="text-lg font-semibold">{locale === 'ar' ? 'معلوماتك الشخصية' : 'Vos informations'}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label>{t.addProperty.fullName}</Label>
                  <Input className="min-h-[44px]" required />
                </div>
                <div className="space-y-1.5">
                  <Label>{t.addProperty.phone}</Label>
                  <Input className="min-h-[44px]" type="tel" required dir="ltr" />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label>{t.addProperty.email}</Label>
                <Input className="min-h-[44px]" type="email" dir="ltr" />
              </div>
            </div>

            {/* Property info */}
            <div className="space-y-4">
              <h2 className="text-lg font-semibold">{t.addProperty.formTitle}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label>{t.addProperty.propertyType}</Label>
                  <Select>
                    <SelectTrigger className="min-h-[44px]">
                      <SelectValue placeholder={t.addProperty.propertyType} />
                    </SelectTrigger>
                    <SelectContent>
                      {propertyTypes.map((pt) => (
                        <SelectItem key={pt.value} value={pt.value}>{pt.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label>{t.addProperty.operationType}</Label>
                  <Select>
                    <SelectTrigger className="min-h-[44px]">
                      <SelectValue placeholder={t.addProperty.operationType} />
                    </SelectTrigger>
                    <SelectContent>
                      {operationTypes.map((ot) => (
                        <SelectItem key={ot.value} value={ot.value}>{ot.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <Label>{t.addProperty.wilaya}</Label>
                  <Select>
                    <SelectTrigger className="min-h-[44px]">
                      <SelectValue placeholder={t.addProperty.wilaya} />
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
                <div className="space-y-1.5">
                  <Label>{t.addProperty.city}</Label>
                  <Input className="min-h-[44px]" required />
                </div>
                <div className="space-y-1.5">
                  <Label>{t.addProperty.neighborhood}</Label>
                  <Input className="min-h-[44px]" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <Label>{t.addProperty.price} ({locale === 'ar' ? 'د.ج' : 'DA'})</Label>
                  <Input className="min-h-[44px]" type="number" required dir="ltr" />
                </div>
                <div className="space-y-1.5">
                  <Label>{t.addProperty.area}</Label>
                  <Input className="min-h-[44px]" type="number" required dir="ltr" />
                </div>
                <div className="space-y-1.5">
                  <Label>{t.addProperty.rooms}</Label>
                  <Input className="min-h-[44px]" type="number" dir="ltr" />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label>{t.addProperty.condition}</Label>
                <Select>
                  <SelectTrigger className="min-h-[44px]">
                    <SelectValue placeholder={t.addProperty.condition} />
                  </SelectTrigger>
                  <SelectContent>
                    {conditions.map((c) => (
                      <SelectItem key={c.value} value={c.value}>{c.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label>{t.addProperty.description}</Label>
                <Textarea className="min-h-[100px]" rows={4} />
              </div>
            </div>

            <Button type="submit" size="lg" className="w-full min-h-[48px] font-semibold">
              {t.addProperty.submit}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
