'use client';

import { useAppStore } from '@/lib/store';
import { translations } from '@/lib/i18n/translations';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { MapPin, Phone, Mail, Clock, Check } from 'lucide-react';
import { useState } from 'react';

export default function ContactPage() {
  const { locale } = useAppStore();
  const t = translations[locale];
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  const contactCards = [
    { icon: MapPin, title: t.contact.visitUs, content: t.contact.address, color: 'bg-primary/10 text-primary' },
    { icon: Phone, title: t.contact.callUs, content: '+213 555 567 890', color: 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400', href: 'tel:+213555567890' },
    { icon: Mail, title: t.contact.emailUs, content: 'contact@biyout.dz', color: 'bg-sky-50 dark:bg-sky-950/30 text-sky-600 dark:text-sky-400', href: 'mailto:contact@biyout.dz' },
  ];

  return (
    <div className="section-fade">
      <div className="bg-muted/40 border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 py-10">
          <h1 className="text-2xl sm:text-3xl font-bold">{t.contact.title}</h1>
          <p className="text-sm text-muted-foreground mt-2">{t.contact.subtitle}</p>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Contact cards & map */}
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {contactCards.map((card) => (
                <div key={card.title} className="rounded-xl border border-border bg-card p-5 space-y-3 text-center">
                  <div className={`flex items-center justify-center w-11 h-11 rounded-lg mx-auto ${card.color}`}>
                    <card.icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-sm font-semibold">{card.title}</h3>
                  {card.href ? (
                    <a href={card.href} className="text-xs text-muted-foreground hover:text-foreground transition-colors block" dir="ltr">
                      {card.content}
                    </a>
                  ) : (
                    <p className="text-xs text-muted-foreground">{card.content}</p>
                  )}
                </div>
              ))}
            </div>

            {/* Work hours */}
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              {t.contact.workHours}
            </div>

            {/* Map placeholder */}
            <div className="rounded-xl border border-border overflow-hidden">
              <div className="aspect-[4/3] bg-muted/50 flex items-center justify-center">
                <div className="text-center space-y-2">
                  <MapPin className="h-8 w-8 mx-auto text-primary/40" />
                  <p className="text-sm text-muted-foreground">{t.contact.address}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
            <h2 className="text-lg font-semibold mb-6">{t.contact.sendMessage}</h2>

            {sent ? (
              <div className="text-center py-10 space-y-3">
                <div className="w-14 h-14 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
                  <Check className="h-6 w-6 text-primary" />
                </div>
                <p className="text-sm text-muted-foreground">
                  {locale === 'ar' ? 'تم إرسال رسالتك بنجاح!' : 'Votre message a ete envoye avec succes!'}
                </p>
                <Button variant="outline" onClick={() => setSent(false)} className="min-h-[44px]">
                  {locale === 'ar' ? 'إرسال رسالة أخرى' : 'Envoyer un autre message'}
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <Label>{t.contact.name}</Label>
                  <Input className="min-h-[44px]" required />
                </div>
                <div className="space-y-1.5">
                  <Label>{t.contact.email}</Label>
                  <Input className="min-h-[44px]" type="email" required dir="ltr" />
                </div>
                <div className="space-y-1.5">
                  <Label>{t.contact.subject}</Label>
                  <Input className="min-h-[44px]" required />
                </div>
                <div className="space-y-1.5">
                  <Label>{t.contact.message}</Label>
                  <Textarea className="min-h-[120px]" rows={5} required />
                </div>
                <Button type="submit" className="w-full min-h-[48px]">
                  {t.contact.sendMessage}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
