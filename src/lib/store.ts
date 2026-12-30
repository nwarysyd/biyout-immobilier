'use client';
import { create } from 'zustand';
import type { Locale } from './i18n/translations';

export type PageKey =
  | 'home'
  | 'listings'
  | 'property-detail'
  | 'services'
  | 'about'
  | 'add-property'
  | 'contact'
  | 'faq'
  | 'holiday-homes'
  | 'new-projects'
  | 'wilaya'
  | 'agencies'
  | 'blog';

interface AppState {
  locale: Locale;
  currentPage: PageKey;
  selectedPropertyId: string | null;
  selectedWilaya: string | null;
  searchFilters: SearchFilters;
  isMobileMenuOpen: boolean;
  setLocale: (locale: Locale) => void;
  setCurrentPage: (page: PageKey) => void;
  setSelectedPropertyId: (id: string | null) => void;
  setSelectedWilaya: (wilaya: string | null) => void;
  setSearchFilters: (filters: Partial<SearchFilters>) => void;
  resetSearchFilters: () => void;
  toggleMobileMenu: () => void;
  setMobileMenuOpen: (open: boolean) => void;
}

export interface SearchFilters {
  operation: 'sale' | 'rent' | 'holiday' | 'new-project' | 'all';
  propertyType: string;
  wilaya: string;
  city: string;
  neighborhood: string;
  priceMin: number;
  priceMax: number;
  areaMin: number;
  areaMax: number;
  roomsMin: number;
  roomsMax: number;
  furnished: 'all' | 'furnished' | 'unfurnished';
  sortBy: 'newest' | 'price-asc' | 'price-desc' | 'area-desc';
}

const defaultFilters: SearchFilters = {
  operation: 'all',
  propertyType: 'all',
  wilaya: '',
  city: '',
  neighborhood: '',
  priceMin: 0,
  priceMax: 0,
  areaMin: 0,
  areaMax: 0,
  roomsMin: 0,
  roomsMax: 0,
  furnished: 'all',
  sortBy: 'newest',
};

export const useAppStore = create<AppState>((set) => ({
  locale: 'ar',
  currentPage: 'home',
  selectedPropertyId: null,
  selectedWilaya: null,
  searchFilters: { ...defaultFilters },
  isMobileMenuOpen: false,
  setLocale: (locale) => set({ locale }),
  setCurrentPage: (page) => set({ currentPage: page, isMobileMenuOpen: false }),
  setSelectedPropertyId: (id) => set({ selectedPropertyId: id }),
  setSelectedWilaya: (wilaya) => set({ selectedWilaya: wilaya }),
  setSearchFilters: (filters) =>
    set((state) => ({
      searchFilters: { ...state.searchFilters, ...filters },
    })),
  resetSearchFilters: () => set({ searchFilters: { ...defaultFilters } }),
  toggleMobileMenu: () =>
    set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),
  setMobileMenuOpen: (open) => set({ isMobileMenuOpen: open }),
}));
