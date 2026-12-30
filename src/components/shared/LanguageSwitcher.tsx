'use client';

import { useAppStore } from '@/lib/store';
import { Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Locale } from '@/lib/i18n/translations';

export default function LanguageSwitcher() {
  const { locale, setLocale } = useAppStore();

  const toggleLocale = () => {
    const newLocale: Locale = locale === 'ar' ? 'fr' : 'ar';
    setLocale(newLocale);
    document.documentElement.lang = newLocale;
    document.documentElement.dir = newLocale === 'ar' ? 'rtl' : 'ltr';
  };

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleLocale}
      className="gap-1.5 text-sm font-medium min-h-[44px] min-w-[44px]"
      aria-label={locale === 'ar' ? 'Switch to French' : 'Basculer en Arabe'}
    >
      <Globe className="h-4 w-4" />
      <span className="hidden sm:inline">{locale === 'ar' ? 'Français' : 'العربية'}</span>
    </Button>
  );
}
