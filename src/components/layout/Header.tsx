'use client';

import { useAppStore, type PageKey } from '@/lib/store';
import { translations } from '@/lib/i18n/translations';
import Logo from '@/components/shared/Logo';
import LanguageSwitcher from '@/components/shared/LanguageSwitcher';
import ThemeToggle from '@/components/shared/ThemeToggle';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from '@/components/ui/sheet';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Menu, ChevronDown, MessageCircle } from 'lucide-react';
import { useState } from 'react';

const mainNavItems: { key: PageKey; labelAr: string; labelFr: string }[] = [
  { key: 'home', labelAr: 'الرئيسية', labelFr: 'Accueil' },
  { key: 'listings', labelAr: 'العقارات', labelFr: 'Biens' },
  { key: 'services', labelAr: 'خدماتنا', labelFr: 'Services' },
  { key: 'about', labelAr: 'من نحن', labelFr: 'A propos' },
  { key: 'contact', labelAr: 'اتصل بنا', labelFr: 'Contact' },
  { key: 'faq', labelAr: 'الأسئلة الشائعة', labelFr: 'FAQ' },
];

const moreNavItems: { key: PageKey; labelAr: string; labelFr: string }[] = [
  { key: 'holiday-homes', labelAr: 'عطلة صيفية', labelFr: 'Locations estivales' },
  { key: 'new-projects', labelAr: 'مشاريع جديدة', labelFr: 'Projets neufs' },
  { key: 'wilaya', labelAr: 'الولايات', labelFr: 'Wilayas' },
  { key: 'agencies', labelAr: 'الوكالات', labelFr: 'Agences' },
  { key: 'blog', labelAr: 'مدوّنة', labelFr: 'Blog' },
];

export default function Header() {
  const { locale, currentPage, setCurrentPage, isMobileMenuOpen, setMobileMenuOpen } = useAppStore();
  const t = translations[locale];

  const { setSelectedWilaya } = useAppStore();

  const navigateTo = (page: PageKey) => {
    if (page === 'wilaya') {
      setSelectedWilaya('16');
    }
    setCurrentPage(page);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between gap-3">
          {/* Logo */}
          <button onClick={() => setCurrentPage('home')} className="shrink-0" aria-label={t.nav.home}>
            <Logo />
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" role="navigation">
            {mainNavItems.map((item) => (
              <button
                key={item.key}
                onClick={() => navigateTo(item.key)}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors min-h-[44px] flex items-center ${
                  currentPage === item.key
                    ? 'text-primary bg-primary/5'
                    : 'text-muted-foreground hover:text-foreground hover:bg-accent'
                }`}
              >
                {locale === 'ar' ? item.labelAr : item.labelFr}
              </button>
            ))}

            {/* More dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="px-3 py-2 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent transition-colors min-h-[44px] flex items-center gap-1">
                  {locale === 'ar' ? 'المزيد' : 'Plus'}
                  <ChevronDown className="h-3.5 w-3.5" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                {moreNavItems.map((item) => (
                  <DropdownMenuItem
                    key={item.key}
                    onClick={() => navigateTo(item.key)}
                    className="cursor-pointer min-h-[44px]"
                  >
                    {locale === 'ar' ? item.labelAr : item.labelFr}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <ThemeToggle />

            {/* WhatsApp button - desktop */}
            <a
              href="https://wa.me/213555567890"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center justify-center w-9 h-9 rounded-full bg-[#25D366] text-white hover:bg-[#20BD5A] transition-colors"
              aria-label="WhatsApp"
            >
              <MessageCircle className="h-4 w-4" />
            </a>

            {/* Add property CTA - desktop */}
            <Button
              onClick={() => setCurrentPage('add-property')}
              className="hidden md:flex bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-sm min-h-[44px]"
            >
              {t.nav.addProperty}
            </Button>

            {/* Mobile menu */}
            <Sheet open={isMobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm" className="lg:hidden min-h-[44px] min-w-[44px]">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side={locale === 'ar' ? 'right' : 'left'} className="w-80 p-0">
                <SheetTitle className="sr-only">{locale === 'ar' ? 'القائمة' : 'Menu'}</SheetTitle>
                <div className="flex flex-col h-full">
                  {/* Mobile header */}
                  <div className="p-4 border-b border-border">
                    <Logo />
                  </div>

                  {/* Mobile nav */}
                  <nav className="flex-1 overflow-y-auto p-4 space-y-1" role="navigation">
                    {mainNavItems.map((item) => (
                      <button
                        key={item.key}
                        onClick={() => navigateTo(item.key)}
                        className={`w-full px-4 py-3 rounded-lg text-sm font-medium text-start transition-colors min-h-[44px] ${
                          currentPage === item.key
                            ? 'text-primary bg-primary/5'
                            : 'text-foreground hover:bg-accent'
                        }`}
                      >
                        {locale === 'ar' ? item.labelAr : item.labelFr}
                      </button>
                    ))}
                    <div className="my-2 border-t border-border" />
                    {moreNavItems.map((item) => (
                      <button
                        key={item.key}
                        onClick={() => navigateTo(item.key)}
                        className="w-full px-4 py-3 rounded-lg text-sm font-medium text-start text-foreground hover:bg-accent transition-colors min-h-[44px]"
                      >
                        {locale === 'ar' ? item.labelAr : item.labelFr}
                      </button>
                    ))}
                  </nav>

                  {/* Mobile CTA */}
                  <div className="p-4 border-t border-border space-y-2">
                    <Button
                      onClick={() => setCurrentPage('add-property')}
                      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold min-h-[44px]"
                    >
                      {t.nav.addProperty}
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
