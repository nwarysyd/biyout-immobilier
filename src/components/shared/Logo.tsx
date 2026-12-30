'use client';

import { useAppStore } from '@/lib/store';

export default function Logo() {
  const { locale } = useAppStore();

  return (
    <div className="flex items-center gap-2 select-none">
      <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-primary text-primary-foreground font-bold text-sm">
        ب
      </div>
      <div className="flex flex-col leading-tight">
        <span className="text-base font-bold text-primary tracking-tight">
          {locale === 'ar' ? 'بيوت' : 'Biyout'}
        </span>
        <span className="text-[11px] text-muted-foreground font-medium -mt-0.5">
          {locale === 'ar' ? 'العقارية' : 'Immobilier'}
        </span>
      </div>
    </div>
  );
}
