'use client';

import { useAppStore } from '@/lib/store';
import { useEffect } from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import WhatsAppFloat from '@/components/layout/WhatsAppFloat';

// Home sections
import HeroSection from '@/components/home/HeroSection';
import FeaturedListings from '@/components/home/FeaturedListings';
import BrowseByOperation from '@/components/home/BrowseByOperation';
import BrowseByWilaya from '@/components/home/BrowseByWilaya';
import BrowseByType from '@/components/home/BrowseByType';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import HowItWorks from '@/components/home/HowItWorks';
import TeaserSections from '@/components/home/TeaserSections';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import FinalCTA from '@/components/home/FinalCTA';

// Page components
import ListingsPage from '@/components/listings/ListingsPage';
import PropertyDetailPage from '@/components/property/PropertyDetailPage';
import ServicesPage from '@/components/pages/ServicesPage';
import AboutPage from '@/components/pages/AboutPage';
import AddPropertyPage from '@/components/pages/AddPropertyPage';
import ContactPage from '@/components/pages/ContactPage';
import FAQPage from '@/components/pages/FAQPage';
import HolidayHomesPage from '@/components/pages/HolidayHomesPage';
import NewDevelopmentsPage from '@/components/pages/NewDevelopmentsPage';
import WilayaPage from '@/components/pages/WilayaPage';
import AgencyDirectoryPage from '@/components/pages/AgencyDirectoryPage';
import BlogPage from '@/components/pages/BlogPage';

function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedListings />
      <BrowseByOperation />
      <BrowseByWilaya />
      <BrowseByType />
      <WhyChooseUs />
      <HowItWorks />
      <TeaserSections />
      <TestimonialsSection />
      <FinalCTA />
    </>
  );
}

export default function Home() {
  const { currentPage, locale } = useAppStore();

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
  }, [locale]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'listings':
        return <ListingsPage />;
      case 'property-detail':
        return <PropertyDetailPage />;
      case 'services':
        return <ServicesPage />;
      case 'about':
        return <AboutPage />;
      case 'add-property':
        return <AddPropertyPage />;
      case 'contact':
        return <ContactPage />;
      case 'faq':
        return <FAQPage />;
      case 'holiday-homes':
        return <HolidayHomesPage />;
      case 'new-projects':
        return <NewDevelopmentsPage />;
      case 'wilaya':
        return <WilayaPage />;
      case 'agencies':
        return <AgencyDirectoryPage />;
      case 'blog':
        return <BlogPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">{renderPage()}</main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
