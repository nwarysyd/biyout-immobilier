'use client';

import { useAppStore } from '@/lib/store';
import { translations } from '@/lib/i18n/translations';
import { faqItems } from '@/lib/data/faq';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion';

export default function FAQPage() {
  const { locale } = useAppStore();
  const t = translations[locale];

  return (
    <div className="section-fade">
      <div className="bg-muted/40 border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 py-10">
          <h1 className="text-2xl sm:text-3xl font-bold">{t.faq.title}</h1>
          <p className="text-sm text-muted-foreground mt-2">{t.faq.subtitle}</p>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 py-10">
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-3">
            {faqItems.map((item) => (
              <AccordionItem
                key={item.id}
                value={String(item.id)}
                className="rounded-xl border border-border bg-card px-6 data-[state=open]:shadow-sm"
              >
                <AccordionTrigger className="text-start text-sm font-semibold min-h-[44px] py-4">
                  {locale === 'ar' ? item.questionAr : item.questionFr}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-4">
                  {locale === 'ar' ? item.answerAr : item.answerFr}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </div>
  );
}
