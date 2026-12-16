import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Sun, Moon, Globe, LogIn, User, FileText } from 'lucide-react';
import { TabType, Language } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { SafeImage } from './SafeImage';

interface NavbarProps {
  activeTab: TabType;
  onSelectTab: (tab: TabType) => void;
  onOpenQuote: () => void;
  isLightMode: boolean;
  onToggleTheme: () => void;
}

const NAV_COPY: Record<
  Language,
  {
    links: { label: string; tab: TabType }[];
    quoteBtn: string;
    themeTitleLight: string;
    themeTitleDark: string;
    menuAria: string;
    langLabel: string;
    loginBtn: string;
    dashboardBtn: string;
    documentsBtn: string;
  }
> = {
  ca: {
    links: [
      { label: 'Inici', tab: 'inici' },
      { label: 'Serveis', tab: 'serveis' },
      { label: 'Flota', tab: 'flota' },
      { label: 'Rutes', tab: 'rutes' },
      { label: 'Seguiment', tab: 'tracking' },
      { label: 'Qui Som', tab: 'qui-som' },
      { label: 'Blog', tab: 'blog' },
      { label: 'FAQs', tab: 'faqs' },
      { label: 'Contacte', tab: 'contacte' },
    ],
    quoteBtn: 'Demanar Cotització',
    themeTitleLight: 'Alternar matís suau',
    themeTitleDark: 'Alternar matís clar',
    menuAria: 'Alternar menú de navegació',
    langLabel: 'Idioma',
    loginBtn: 'Entrar',
    dashboardBtn: 'Perfil',
    documentsBtn: 'Factures',
  },
  es: {
    links: [
      { label: 'Inicio', tab: 'inici' },
      { label: 'Servicios', tab: 'serveis' },
      { label: 'Flota', tab: 'flota' },
      { label: 'Rutas', tab: 'rutes' },
      { label: 'Seguimiento', tab: 'tracking' },
      { label: 'Nosotros', tab: 'qui-som' },
      { label: 'Blog', tab: 'blog' },
      { label: 'FAQs', tab: 'faqs' },
      { label: 'Contacto', tab: 'contacte' },
    ],
    quoteBtn: 'Solicitar Cotización',
    themeTitleLight: 'Alternar matiz suave',
    themeTitleDark: 'Alternar matiz claro',
    menuAria: 'Alternar menú de navegación',
    langLabel: 'Idioma',
    loginBtn: 'Entrar',
    dashboardBtn: 'Perfil',
    documentsBtn: 'Facturas',
  },
  en: {
    links: [
      { label: 'Home', tab: 'inici' },
      { label: 'Services', tab: 'serveis' },
      { label: 'Fleet', tab: 'flota' },
      { label: 'Routes', tab: 'rutes' },
      { label: 'Tracking', tab: 'tracking' },
      { label: 'About', tab: 'qui-som' },
      { label: 'Blog', tab: 'blog' },
      { label: 'FAQs', tab: 'faqs' },
      { label: 'Contact', tab: 'contacte' },
    ],
    quoteBtn: 'Request Quote',
    themeTitleLight: 'Switch soft tone',
    themeTitleDark: 'Switch bright tone',
    menuAria: 'Toggle navigation menu',
    langLabel: 'Language',
    loginBtn: 'Sign In',
    dashboardBtn: 'Profile',
    documentsBtn: 'Invoices',
  },
};

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onSelectTab,
  onOpenQuote,
  isLightMode,
  onToggleTheme,
}) => {
  const { language, setLanguage } = useLanguage();
  const { user } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const copy = NAV_COPY[language];
  const languages: { code: Language; label: string }[] = [
    { code: 'ca', label: 'CA' },
    { code: 'es', label: 'ES' },
    { code: 'en', label: 'EN' },
  ];

  return (
    <header
      className={`print:hidden fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#E1EEF9]/95 backdrop-blur-md shadow-md border-b border-[#C9DFF4] py-2'
          : 'bg-[#EFF6FC]/95 backdrop-blur-sm border-b border-[#D2E4F5] py-2.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Zone 1: Brand Wordmark with large frameless unclipped magenta-accented logo */}
          <button
            type="button"
            onClick={() => onSelectTab('inici')}
            className="flex items-center gap-3.5 tracking-tight group whitespace-nowrap shrink-0 text-left cursor-pointer"
          >
            <SafeImage
              src="/assets/images/logo_icon_only.png"
              alt="Trans Worldwide Logo"
              className="h-12 sm:h-16 w-auto object-contain transform group-hover:scale-105 transition-transform duration-300"
            />
            <div className="flex flex-col">
              <span className="text-base sm:text-lg font-bold tracking-wider uppercase font-['IBM_Plex_Sans'] text-[#0F2942]">
                Trans Worldwide
              </span>
              <span className="text-[10px] tracking-[0.25em] font-semibold uppercase -mt-0.5 text-[#D9027D]">
                Smart Logistics
              </span>
            </div>
          </button>

          {/* Zone 2: Language Switcher + Theme Toggle + Strong Magenta CTA */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            {/* CA | ES | EN Language Selector */}
            <div
              className="inline-flex items-center p-1 rounded-lg border bg-[#F8FBFF] border-[#C9DFF4]"
              role="group"
              aria-label={copy.langLabel}
            >
              <Globe className="w-3.5 h-3.5 text-[#0F2942] ml-1.5 mr-1 shrink-0" />
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => setLanguage(lang.code)}
                  className={`px-2 py-1 rounded text-[11px] font-bold tracking-wider transition-colors cursor-pointer ${
                    language === lang.code
                      ? 'bg-[#D9027D] text-white shadow-sm'
                      : 'text-[#0F2942] hover:bg-[#E1EEF9]'
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onToggleTheme}
              className="p-2 rounded-lg border bg-[#F8FBFF] hover:bg-[#E6F1FC] border-[#C9DFF4] text-[#0F2942] transition-all cursor-pointer flex items-center justify-center"
              title={isLightMode ? copy.themeTitleLight : copy.themeTitleDark}
              aria-label={copy.themeTitleLight}
            >
              {isLightMode ? <Moon className="w-4 h-4 text-[#0F2942]" /> : <Sun className="w-4 h-4 text-[#D9027D]" />}
            </button>

            {user && (
              <button
                type="button"
                onClick={() => onSelectTab('documents')}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  activeTab === 'documents'
                    ? 'bg-[#0F2942] text-white border-[#0F2942]'
                    : 'bg-[#F8FBFF] hover:bg-[#E6F1FC] text-[#0F2942] border-[#C9DFF4]'
                }`}
              >
                <FileText className="w-3.5 h-3.5 text-[#D9027D]" />
                <span>{copy.documentsBtn}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => onSelectTab(user ? 'dashboard' : 'login')}
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === 'login' || activeTab === 'dashboard'
                  ? 'bg-[#0F2942] text-white border-[#0F2942]'
                  : 'bg-[#F8FBFF] hover:bg-[#E6F1FC] text-[#0F2942] border-[#C9DFF4]'
              }`}
            >
              {user ? <User className="w-3.5 h-3.5 text-[#D9027D]" /> : <LogIn className="w-3.5 h-3.5 text-[#D9027D]" />}
              <span>{user ? user.name : copy.loginBtn}</span>
            </button>

            <button
              onClick={onOpenQuote}
              className="group relative inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-[#D9027D] hover:bg-[#B80069] rounded-md transition-all duration-200 shadow-md shadow-[#D9027D]/25 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{copy.quoteBtn}</span>
              <ArrowUpRight className="w-4 h-4 text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>

          {/* Mobile controls */}
          <div className="flex md:hidden items-center gap-2">
            {/* Compact language selector on mobile topbar */}
            <div className="flex items-center p-0.5 rounded-md border bg-[#F8FBFF] border-[#C9DFF4]">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => setLanguage(lang.code)}
                  className={`px-1.5 py-1 rounded text-[10px] font-bold cursor-pointer ${
                    language === lang.code ? 'bg-[#D9027D] text-white' : 'text-[#0F2942]'
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onToggleTheme}
              className="p-2 rounded-md border bg-[#F8FBFF] border-[#C9DFF4] text-[#0F2942] text-xs cursor-pointer"
              aria-label="Toggle tema"
            >
              {isLightMode ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4 text-[#D9027D]" />}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md border bg-[#F8FBFF] border-[#C9DFF4] text-[#0F2942] transition-colors cursor-pointer"
              aria-label={copy.menuAria}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b px-4 pt-3 pb-6 mt-2 space-y-3 shadow-2xl bg-[#F8FBFF] border-[#C9DFF4]">
          <div className="flex flex-col space-y-2">
            {copy.links.map((link) => {
              const isActive = activeTab === link.tab;
              return (
                <button
                  key={link.tab}
                  type="button"
                  onClick={() => {
                    onSelectTab(link.tab);
                    setMobileMenuOpen(false);
                  }}
                  className={`px-3 py-2 text-sm font-medium rounded-md text-left transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#D9027D]/15 text-[#D9027D] font-bold'
                      : 'text-[#0F2942] hover:bg-[#EFF6FC]'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </div>
          <div className="pt-2 border-t border-[#C9DFF4] flex flex-col gap-2">
            {user && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onSelectTab('documents');
                }}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#0F2942] bg-[#EDF5FD] hover:bg-[#D8E9FA] border border-[#C9DFF4] rounded-md transition-colors cursor-pointer"
              >
                <FileText className="w-4 h-4 text-[#D9027D]" />
                <span>{copy.documentsBtn}</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onSelectTab(user ? 'dashboard' : 'login');
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#0F2942] bg-[#EDF5FD] hover:bg-[#D8E9FA] border border-[#C9DFF4] rounded-md transition-colors cursor-pointer"
            >
              {user ? <User className="w-4 h-4 text-[#D9027D]" /> : <LogIn className="w-4 h-4 text-[#D9027D]" />}
              <span>{user ? `${user.name} (${copy.dashboardBtn})` : copy.loginBtn}</span>
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenQuote();
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-[#D9027D] hover:bg-[#B80069] rounded-md transition-colors cursor-pointer"
            >
              <span>{copy.quoteBtn}</span>
              <ArrowUpRight className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
