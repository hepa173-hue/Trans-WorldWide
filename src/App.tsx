/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesCatalog } from './components/ServicesCatalog';
import { LogisticsConfigurator } from './components/LogisticsConfigurator';
import { KpiDashboard } from './components/KpiDashboard';
import { FleetShowcase } from './components/FleetShowcase';
import { GlobalRoutes } from './components/GlobalRoutes';
import { FaqSection } from './components/FaqSection';
import { TrackingSection } from './components/TrackingSection';
import TrackingPage from './app/tracking/page';
import DocumentsPage from './app/documents/page';
import { AboutSection } from './components/AboutSection';
import { BlogSection } from './components/BlogSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { QuoteModal } from './components/QuoteModal';
import { ServiceDetailModal } from './components/ServiceDetailModal';
import { LegalModal } from './components/LegalModal';
import { ChatbotWidget } from './components/ChatbotWidget';
import { CookieBanner } from './components/CookieBanner';
import { LoginSection } from './components/LoginSection';
import { DashboardSection } from './components/DashboardSection';
import { SafeImage } from './components/SafeImage';
import { getServicesData } from './data/servicesData';
import { useLanguage } from './context/LanguageContext';
import { useAuth, readStoredUser } from './context/AuthContext';
import { safeGetStorageItem, safeSetStorageItem } from './utils/storage';
import { ServiceItem, TabType, Language, QuotePreset } from './types';
import { mapContextToQuotePreset } from './utils/pricing';
import {
  Home,
  LayoutGrid,
  Truck,
  Globe2,
  Search,
  Info,
  Newspaper,
  HelpCircle,
  PhoneCall,
  LogIn,
  UserCheck,
  FileText,
} from 'lucide-react';

const TAB_TITLES: Record<Language, Record<TabType, string>> = {
  ca: {
    inici: 'Inici',
    serveis: 'Serveis i Tarifes',
    flota: 'Flota',
    rutes: 'Rutes i Mapa',
    tracking: 'Seguiment',
    'qui-som': 'Qui Som',
    blog: 'Publicacions',
    faqs: 'FAQs',
    contacte: 'Contacte',
    login: 'Accés Clients',
    dashboard: 'Perfil',
    documents: 'Factures',
  },
  es: {
    inici: 'Inicio',
    serveis: 'Servicios y Tarifas',
    flota: 'Flota',
    rutes: 'Rutas y Mapa',
    tracking: 'Seguimiento',
    'qui-som': 'Nosotros',
    blog: 'Publicaciones',
    faqs: 'FAQs',
    contacte: 'Contacto',
    login: 'Acceso Clientes',
    dashboard: 'Perfil',
    documents: 'Facturas',
  },
  en: {
    inici: 'Home',
    serveis: 'Services & Rates',
    flota: 'Fleet',
    rutes: 'Routes & Map',
    tracking: 'Tracking',
    'qui-som': 'About Us',
    blog: 'Journal',
    faqs: 'FAQs',
    contacte: 'Contact',
    login: 'Sign In',
    dashboard: 'Profile',
    documents: 'Invoices',
  },
};

const APP_UI: Record<
  Language,
  {
    activeTabLabel: string;
    galleryEyebrow: string;
    galleryHeading: string;
    galleryItems: { src: string; title: string; subtitle: string; tab: TabType }[];
    shortcutEyebrow: string;
    shortcutHeading: string;
    btnTracking: string;
    btnAbout: string;
    btnBlog: string;
    btnFaqs: string;
    btnContact: string;
    fleetPrefix: string;
  }
> = {
  ca: {
    activeTabLabel: 'Secció:',
    galleryEyebrow: 'Operacions en Imatges',
    galleryHeading: 'Les nostres instal·lacions i mitjans reals de transport',
    galleryItems: [
      {
        src: '/assets/images/port_terminal_real.jpg',
        title: 'Terminal Marítima',
        subtitle: 'Contenidors FCL/LCL i grupatge internacional',
        tab: 'rutes',
      },
      {
        src: '/assets/images/air_cargo_real.jpg',
        title: 'Càrrega Aèria',
        subtitle: 'Enllaços intercontinentals urgents en 24-48h',
        tab: 'flota',
      },
      {
        src: '/assets/images/urban_van_real.jpg',
        title: 'Repartiment Urbà',
        subtitle: 'Furgonetes elèctriques per a zones ZBE',
        tab: 'serveis',
      },
      {
        src: '/assets/images/ops_center_real.jpg',
        title: 'Sala de Trànsit',
        subtitle: 'Coordinació directa i seguiment de rutes',
        tab: 'qui-som',
      },
    ],
    shortcutEyebrow: 'Accés Directe',
    shortcutHeading: 'Consulta cada àrea operativa a la seva pestanya',
    btnTracking: 'Seguiment d’Enviaments',
    btnAbout: 'Qui Som',
    btnBlog: 'Publicacions',
    btnFaqs: 'FAQs',
    btnContact: 'Contacte',
    fleetPrefix: 'Vehicle Flota',
  },
  es: {
    activeTabLabel: 'Sección:',
    galleryEyebrow: 'Operaciones en Imágenes',
    galleryHeading: 'Nuestras instalaciones y medios reales de transporte',
    galleryItems: [
      {
        src: '/assets/images/port_terminal_real.jpg',
        title: 'Terminal Marítima',
        subtitle: 'Contenedores FCL/LCL y grupaje internacional',
        tab: 'rutes',
      },
      {
        src: '/assets/images/air_cargo_real.jpg',
        title: 'Carga Aérea',
        subtitle: 'Enlaces intercontinentales urgentes en 24-48h',
        tab: 'flota',
      },
      {
        src: '/assets/images/urban_van_real.jpg',
        title: 'Reparto Urbano',
        subtitle: 'Furgonetas eléctricas para zonas ZBE',
        tab: 'serveis',
      },
      {
        src: '/assets/images/ops_center_real.jpg',
        title: 'Sala de Tráfico',
        subtitle: 'Coordinación directa y seguimiento de rutas',
        tab: 'qui-som',
      },
    ],
    shortcutEyebrow: 'Acceso Directo',
    shortcutHeading: 'Consulta cada área operativa en su pestaña',
    btnTracking: 'Seguimiento de Envíos',
    btnAbout: 'Nosotros',
    btnBlog: 'Publicaciones',
    btnFaqs: 'FAQs',
    btnContact: 'Contacto',
    fleetPrefix: 'Vehículo Flota',
  },
  en: {
    activeTabLabel: 'Section:',
    galleryEyebrow: 'Operations Gallery',
    galleryHeading: 'Real facilities, terminals, and multimodal freight equipment',
    galleryItems: [
      {
        src: '/assets/images/port_terminal_real.jpg',
        title: 'Container Port Terminal',
        subtitle: 'Scheduled ocean FCL/LCL & customs handling',
        tab: 'rutes',
      },
      {
        src: '/assets/images/air_cargo_real.jpg',
        title: 'Airport Air Freight',
        subtitle: 'Urgent intercontinental uplift within 24-48h',
        tab: 'flota',
      },
      {
        src: '/assets/images/urban_van_real.jpg',
        title: 'Urban Electric Delivery',
        subtitle: 'Zero-tailpipe city vans inside LEZ districts',
        tab: 'serveis',
      },
      {
        src: '/assets/images/ops_center_real.jpg',
        title: 'Traffic Dispatch Floor',
        subtitle: 'Direct route coordination and freight desk',
        tab: 'qui-som',
      },
    ],
    shortcutEyebrow: 'Quick Navigation',
    shortcutHeading: 'Explore each operational department in dedicated tabs',
    btnTracking: 'Shipment Tracking',
    btnAbout: 'About Us',
    btnBlog: 'Journal',
    btnFaqs: 'FAQs',
    btnContact: 'Contact',
    fleetPrefix: 'Fleet Vehicle',
  },
};

export default function App() {
  const { language } = useLanguage();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<TabType>(() => {
    if (typeof window !== 'undefined') {
      const path = window.location.pathname.toLowerCase();
      if (path === '/dashboard') return user ? 'dashboard' : 'login';
      if (path === '/documents') return 'documents';
      if (path === '/login') return user ? 'dashboard' : 'login';
    }
    return 'inici';
  });
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [quotePreset, setQuotePreset] = useState<QuotePreset | undefined>(undefined);
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);
  const [legalModalType, setLegalModalType] = useState<'avis' | 'privacitat' | 'cookies' | null>(null);

  const [isLightMode, setIsLightMode] = useState<boolean>(() => {
    const saved = safeGetStorageItem('tw_theme_mode');
    if (saved) return saved === 'light';
    return true;
  });

  useEffect(() => {
    if (typeof document !== 'undefined') {
      const root = document.documentElement;
      if (isLightMode) {
        root.classList.add('light');
      } else {
        root.classList.remove('light');
      }
    }
    safeSetStorageItem('tw_theme_mode', isLightMode ? 'light' : 'dark');
  }, [isLightMode]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const syncRoute = () => {
      const path = window.location.pathname.toLowerCase();
      const storedUser = readStoredUser();
      if (path === '/dashboard') {
        if (!storedUser) {
          window.history.replaceState(null, '', '/login');
          setActiveTab('login');
        } else {
          setActiveTab('dashboard');
        }
      } else if (path === '/documents') {
        setActiveTab('documents');
      } else if (path === '/login') {
        if (storedUser) {
          window.history.replaceState(null, '', '/dashboard');
          setActiveTab('dashboard');
        } else {
          setActiveTab('login');
        }
      } else {
        setActiveTab('inici');
      }
    };

    syncRoute();
    window.addEventListener('popstate', syncRoute);
    return () => window.removeEventListener('popstate', syncRoute);
  }, []);

  const toggleTheme = () => {
    setIsLightMode((prev) => !prev);
  };

  const navigateToTab = (tab: TabType, hasUserOverride?: boolean) => {
    const isAuthenticated = hasUserOverride ?? Boolean(user);
    let resolvedTab: TabType = tab;
    if (tab === 'dashboard' && !isAuthenticated) {
      resolvedTab = 'login';
    } else if (tab === 'login' && isAuthenticated) {
      resolvedTab = 'dashboard';
    }

    setActiveTab(resolvedTab);
    if (typeof window !== 'undefined') {
      const targetPath =
        resolvedTab === 'dashboard'
          ? '/dashboard'
          : resolvedTab === 'documents'
          ? '/documents'
          : resolvedTab === 'login'
          ? '/login'
          : '/';
      if (window.location.pathname !== targetPath) {
        window.history.pushState(null, '', targetPath);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectTab = (tab: TabType) => {
    navigateToTab(tab);
  };

  const handleOpenQuote = (contextOrPreset?: string | QuotePreset) => {
    if (!contextOrPreset) {
      setQuotePreset(undefined);
    } else if (typeof contextOrPreset === 'string') {
      setQuotePreset(mapContextToQuotePreset(contextOrPreset));
    } else {
      setQuotePreset(contextOrPreset);
    }
    setIsQuoteOpen(true);
  };

  const servicesData = getServicesData(language);
  const selectedService = selectedServiceId
    ? servicesData.find((s) => s.id === selectedServiceId) || null
    : null;

  const handleSelectService = (service: ServiceItem) => {
    setSelectedServiceId(service.id);
  };

  const tabIcons: Record<TabType, React.FC<{ className?: string }>> = {
    inici: Home,
    serveis: LayoutGrid,
    flota: Truck,
    rutes: Globe2,
    tracking: Search,
    'qui-som': Info,
    blog: Newspaper,
    faqs: HelpCircle,
    contacte: PhoneCall,
    login: LogIn,
    dashboard: UserCheck,
    documents: FileText,
  };

  const allTabs: TabType[] = [
    'inici',
    'serveis',
    'flota',
    'rutes',
    'tracking',
    'qui-som',
    'blog',
    'faqs',
    'contacte',
    ...(user ? (['dashboard', 'documents'] as TabType[]) : (['login'] as TabType[])),
  ];

  const t = APP_UI[language];
  const titles = TAB_TITLES[language];

  return (
    <div
      className={`min-h-screen flex flex-col font-['IBM_Plex_Sans',system-ui,sans-serif] transition-colors duration-300 selection:bg-[#D9027D] selection:text-white ${
        isLightMode ? 'bg-[#F5F9FE] text-[#0F2942]' : 'bg-[#EFF6FC] text-[#0F2942]'
      }`}
    >
      {/* 1. Navbar Superior */}
      <Navbar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onOpenQuote={() => handleOpenQuote()}
        isLightMode={isLightMode}
        onToggleTheme={toggleTheme}
      />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col">
        {/* Primary Corporate Tab Navigation Bar in Very Light Ice Blue + Strong Magenta Active Tab */}
        <div className="print:hidden pt-[74px] sm:pt-[88px] border-b bg-[#F8FBFF] border-[#C9DFF4] shadow-sm transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <div className="flex items-center justify-between gap-4 overflow-x-auto scrollbar-none py-1">
              <div className="flex items-center gap-1.5 p-1 rounded-xl border shrink-0 bg-[#EDF5FD] border-[#C9DFF4]">
                {allTabs.map((tab) => {
                  const Icon = tabIcons[tab];
                  const isActive = activeTab === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => handleSelectTab(tab)}
                      className={`inline-flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                        isActive
                          ? 'bg-[#D9027D] text-white shadow-sm font-bold'
                          : 'text-[#0F2942] hover:bg-[#F8FBFF]'
                      }`}
                    >
                      <Icon
                        className={`w-3.5 h-3.5 ${
                          isActive ? 'text-white' : 'text-[#D9027D]'
                        }`}
                      />
                      <span>{titles[tab]}</span>
                    </button>
                  );
                })}
              </div>

              <div className="hidden lg:flex items-center gap-2 text-xs font-mono shrink-0 text-[#2B4C6B]">
                <span>{t.activeTabLabel}</span>
                <span className="text-[#D9027D] font-bold uppercase">
                  {titles[activeTab]}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Tab Views */}
        <div className="flex-1 animate-in fade-in duration-300">
          {activeTab === 'inici' && (
            <div>
              <HeroSection
                onOpenQuote={() => handleOpenQuote()}
                onNavigateToServices={() => handleSelectTab('serveis')}
              />
              <KpiDashboard isLightMode={isLightMode} />

              {/* Operations Photo Showcase Band on Home */}
              <section className="py-16 bg-[#EFF6FC] border-b border-[#C9DFF4]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="max-w-2xl mb-10">
                    <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#D9027D] mb-2">
                      {t.galleryEyebrow}
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#0F2942]">
                      {t.galleryHeading}
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {t.galleryItems.map((item) => (
                      <button
                        key={item.title}
                        type="button"
                        onClick={() => handleSelectTab(item.tab)}
                        className="group text-left rounded-xl overflow-hidden bg-[#F8FBFF] border border-[#C9DFF4] hover:border-[#D9027D] shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col"
                      >
                        <div className="aspect-[4/3] w-full overflow-hidden bg-[#0F2942]">
                          <SafeImage
                            src={item.src}
                            alt={item.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                        <div className="p-4">
                          <h3 className="text-sm font-bold text-[#0F2942] group-hover:text-[#D9027D] transition-colors">
                            {item.title}
                          </h3>
                          <p className="text-xs text-[#2B4C6B] mt-1 leading-snug">
                            {item.subtitle}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </section>

              <TrackingSection />

              {/* Panell d'accessos directes in Very Light Soft Blue + Strong Magenta Buttons */}
              <div className="py-16 border-t bg-[#E6F1FC] border-[#C9DFF4]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
                  <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#D9027D]">
                    {t.shortcutEyebrow}
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-[#0F2942]">
                    {t.shortcutHeading}
                  </h3>
                  <div className="flex flex-wrap justify-center gap-3 pt-3">
                    <button
                      type="button"
                      onClick={() => handleSelectTab('serveis')}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#D9027D] hover:bg-[#B80069] text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-sm cursor-pointer"
                    >
                      <LayoutGrid className="w-3.5 h-3.5" />
                      <span>{titles.serveis}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSelectTab('flota')}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#D9027D] hover:bg-[#B80069] text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-sm cursor-pointer"
                    >
                      <Truck className="w-3.5 h-3.5" />
                      <span>{titles.flota}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSelectTab('rutes')}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#D9027D] hover:bg-[#B80069] text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-sm cursor-pointer"
                    >
                      <Globe2 className="w-3.5 h-3.5" />
                      <span>{titles.rutes}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSelectTab('tracking')}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#D9027D] hover:bg-[#B80069] text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-sm cursor-pointer"
                    >
                      <Search className="w-3.5 h-3.5" />
                      <span>{t.btnTracking}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSelectTab('qui-som')}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#F8FBFF] hover:bg-[#D8E9FA] text-[#0F2942] border border-[#C9DFF4] text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      <Info className="w-3.5 h-3.5 text-[#D9027D]" />
                      <span>{t.btnAbout}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSelectTab('blog')}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#F8FBFF] hover:bg-[#D8E9FA] text-[#0F2942] border border-[#C9DFF4] text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      <Newspaper className="w-3.5 h-3.5 text-[#D9027D]" />
                      <span>{t.btnBlog}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSelectTab('faqs')}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#F8FBFF] hover:bg-[#D8E9FA] text-[#0F2942] border border-[#C9DFF4] text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      <HelpCircle className="w-3.5 h-3.5 text-[#D9027D]" />
                      <span>{t.btnFaqs}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSelectTab('contacte')}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#F8FBFF] hover:bg-[#D8E9FA] text-[#0F2942] border border-[#C9DFF4] text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      <PhoneCall className="w-3.5 h-3.5 text-[#D9027D]" />
                      <span>{t.btnContact}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'serveis' && (
            <div className="py-2">
              <ServicesCatalog
                services={servicesData}
                onSelectService={handleSelectService}
                onOpenQuoteWithService={(title) => handleOpenQuote(title)}
              />
              <LogisticsConfigurator
                onOpenQuoteWithPreset={(preset) => handleOpenQuote(preset)}
                isLightMode={isLightMode}
              />
            </div>
          )}

          {activeTab === 'flota' && (
            <div className="py-2">
              <FleetShowcase
                onOpenQuoteWithVehicle={(name) => handleOpenQuote(`${t.fleetPrefix}: ${name}`)}
                isLightMode={isLightMode}
              />
            </div>
          )}

          {activeTab === 'rutes' && (
            <div className="py-2">
              <GlobalRoutes isLightMode={isLightMode} />
            </div>
          )}

          {activeTab === 'tracking' && (
            <div className="py-2">
              <TrackingPage />
            </div>
          )}

          {activeTab === 'qui-som' && (
            <div className="py-2">
              <AboutSection />
            </div>
          )}

          {activeTab === 'blog' && (
            <div className="py-2">
              <BlogSection isLightMode={isLightMode} />
            </div>
          )}

          {activeTab === 'faqs' && (
            <div className="py-2">
              <FaqSection isLightMode={isLightMode} />
            </div>
          )}

          {activeTab === 'contacte' && (
            <div className="py-2">
              <ContactSection />
            </div>
          )}

          {activeTab === 'login' && (
            <div className="py-2">
              <LoginSection onLoginSuccess={() => navigateToTab('dashboard', true)} />
            </div>
          )}

          {activeTab === 'dashboard' && (
            <div className="py-2">
              <DashboardSection
                onNavigateTab={handleSelectTab}
                onOpenQuote={() => handleOpenQuote()}
                onLogoutRedirect={() => navigateToTab('login', false)}
              />
            </div>
          )}

          {activeTab === 'documents' && (
            <div className="py-2">
              <DocumentsPage
                onNavigateToLogin={() => navigateToTab('login')}
                onNavigateBack={() => navigateToTab(user ? 'dashboard' : 'inici')}
              />
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <Footer
        onSelectTab={handleSelectTab}
        onOpenLegal={(type) => setLegalModalType(type)}
      />

      {/* Interactive Modals */}
      <QuoteModal
        isOpen={isQuoteOpen}
        onClose={() => setIsQuoteOpen(false)}
        preset={quotePreset}
      />

      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedServiceId(null)}
        onOpenQuoteWithService={(title) => handleOpenQuote(title)}
      />

      <LegalModal
        type={legalModalType}
        onClose={() => setLegalModalType(null)}
      />

      {/* Support Chat Widget */}
      <div className="print:hidden">
        <ChatbotWidget
          onOpenQuote={() => handleOpenQuote()}
          isLightMode={isLightMode}
        />
      </div>

      {/* Cookie Consent Banner */}
      <div className="print:hidden">
        <CookieBanner
          onOpenCookiesModal={() => setLegalModalType('cookies')}
          isLightMode={isLightMode}
        />
      </div>
    </div>
  );
}
