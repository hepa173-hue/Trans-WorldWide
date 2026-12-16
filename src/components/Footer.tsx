import React from 'react';
import { ArrowUp, ShieldAlert } from 'lucide-react';
import { TabType, Language } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { SafeImage } from './SafeImage';

interface FooterProps {
  onSelectTab: (tab: TabType) => void;
  onOpenLegal: (type: 'avis' | 'privacitat' | 'cookies') => void;
}

const FOOTER_COPY: Record<
  Language,
  {
    studentTitle: string;
    studentSub: string;
    brandDesc: string;
    colTabs: string;
    colVectors: string;
    colLegal: string;
    tabs: { label: string; tab: TabType }[];
    vectors: { label: string; tab: TabType }[];
    legalNotice: string;
    privacy: string;
    cookies: string;
    copyrightSub: string;
    eduNote: string;
    backToTop: string;
  }
> = {
  ca: {
    studentTitle: 'Web de prova generada en l’àmbit estudiantil.',
    studentSub: 'Projecte acadèmic de disseny web i simulació corporativa per a l’empresa fictícia Trans Worldwide.',
    brandDesc: 'Operador integral de transport marítim, aeri, terrestre i distribució urbana. Gestió duanera OEA, magatzem refrigerat i seguiment en línia.',
    colTabs: 'Seccions del Lloc',
    colVectors: 'Serveis Principals',
    colLegal: 'Informació Legal',
    tabs: [
      { label: 'Inici', tab: 'inici' },
      { label: 'Serveis i Tarifes', tab: 'serveis' },
      { label: 'Flota Pròpia', tab: 'flota' },
      { label: 'Rutes i Corredors', tab: 'rutes' },
      { label: 'Seguiment d’Enviaments', tab: 'tracking' },
      { label: 'Qui Som', tab: 'qui-som' },
      { label: 'Publicacions', tab: 'blog' },
      { label: 'Preguntes Freqüents', tab: 'faqs' },
      { label: 'Contacte Directe', tab: 'contacte' },
      { label: 'Accés Clients', tab: 'login' },
      { label: 'Factures i Documents', tab: 'documents' },
    ],
    vectors: [
      { label: 'Transport Internacional', tab: 'serveis' },
      { label: 'Distribució Nacional', tab: 'serveis' },
      { label: 'Distribució Urbana ZBE', tab: 'serveis' },
      { label: 'Localitzador d’Enviaments', tab: 'tracking' },
    ],
    legalNotice: 'Avís Legal',
    privacy: 'Política de Privacitat',
    cookies: 'Política de Cookies',
    copyrightSub: 'Web de prova generada en l’àmbit estudiantil.',
    eduNote: 'Nota important: Aquesta és una web educativa creada amb fins formatius i de pràctica de desenvolupament web.',
    backToTop: 'Tornar a dalt',
  },
  es: {
    studentTitle: 'Web de prueba generada en el ámbito estudiantil.',
    studentSub: 'Proyecto académico de diseño web y simulación corporativa para la empresa ficticia Trans Worldwide.',
    brandDesc: 'Operador integral de transporte marítimo, aéreo, terrestre y distribución urbana. Gestión aduanera OEA, almacén refrigerado y seguimiento online.',
    colTabs: 'Secciones del Sitio',
    colVectors: 'Servicios Principales',
    colLegal: 'Información Legal',
    tabs: [
      { label: 'Inicio', tab: 'inici' },
      { label: 'Servicios y Tarifas', tab: 'serveis' },
      { label: 'Flota Propia', tab: 'flota' },
      { label: 'Rutas y Corredores', tab: 'rutes' },
      { label: 'Seguimiento de Envíos', tab: 'tracking' },
      { label: 'Quiénes Somos', tab: 'qui-som' },
      { label: 'Publicaciones', tab: 'blog' },
      { label: 'Preguntas Frecuentes', tab: 'faqs' },
      { label: 'Contacto Directo', tab: 'contacte' },
      { label: 'Acceso Clientes', tab: 'login' },
      { label: 'Facturas y Documentos', tab: 'documents' },
    ],
    vectors: [
      { label: 'Transporte Internacional', tab: 'serveis' },
      { label: 'Distribución Nacional', tab: 'serveis' },
      { label: 'Distribución Urbana ZBE', tab: 'serveis' },
      { label: 'Localizador de Envíos', tab: 'tracking' },
    ],
    legalNotice: 'Aviso Legal',
    privacy: 'Política de Privacidad',
    cookies: 'Política de Cookies',
    copyrightSub: 'Web de prueba generada en el ámbito estudiantil.',
    eduNote: 'Nota importante: Esta es una web educativa creada con fines formativos y de práctica de desarrollo web.',
    backToTop: 'Volver arriba',
  },
  en: {
    studentTitle: 'Demo website created for student educational purposes.',
    studentSub: 'Academic web design and corporate simulation project for the fictional company Trans Worldwide.',
    brandDesc: 'Full-service ocean, air, road freight, and urban delivery operator. Licensed AEO customs clearance, cold warehousing, and live shipment tracking.',
    colTabs: 'Site Sections',
    colVectors: 'Core Services',
    colLegal: 'Legal Information',
    tabs: [
      { label: 'Home', tab: 'inici' },
      { label: 'Services & Rates', tab: 'serveis' },
      { label: 'Owned Fleet', tab: 'flota' },
      { label: 'Routes & Corridors', tab: 'rutes' },
      { label: 'Shipment Tracking', tab: 'tracking' },
      { label: 'About Us', tab: 'qui-som' },
      { label: 'Journal', tab: 'blog' },
      { label: 'FAQs', tab: 'faqs' },
      { label: 'Direct Contact', tab: 'contacte' },
      { label: 'Client Portal', tab: 'login' },
      { label: 'Invoices & Documents', tab: 'documents' },
    ],
    vectors: [
      { label: 'International Freight', tab: 'serveis' },
      { label: 'National Distribution', tab: 'serveis' },
      { label: 'Urban LEZ Delivery', tab: 'serveis' },
      { label: 'Shipment Tracker', tab: 'tracking' },
    ],
    legalNotice: 'Legal Notice',
    privacy: 'Privacy Policy',
    cookies: 'Cookie Policy',
    copyrightSub: 'Demo website created in an educational context.',
    eduNote: 'Important note: This is an educational website built for web development training and practice.',
    backToTop: 'Back to top',
  },
};

export const Footer: React.FC<FooterProps> = ({ onSelectTab, onOpenLegal }) => {
  const { language } = useLanguage();
  const t = FOOTER_COPY[language];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="print:hidden bg-[#E1EEF9] text-[#1E3A5F] border-t border-[#C9DFF4] relative">
      {/* Student Notice Banner in Crisp Ice Blue */}
      <div className="bg-[#F8FBFF] text-[#0F2942] py-3 px-4 border-b border-[#C9DFF4]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-[#D9027D] shrink-0" />
            <span className="font-bold tracking-wide">{t.studentTitle}</span>
          </div>
          <span className="text-[#2B4C6B] text-[11px] font-medium">{t.studentSub}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#C9DFF4]">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3.5 text-[#0F2942]">
              <SafeImage
                src="/assets/images/logo_icon_only.png"
                alt="Trans Worldwide Logo"
                className="h-16 w-auto object-contain"
              />
              <span className="text-lg font-bold tracking-wider uppercase text-[#0F2942] font-['IBM_Plex_Sans']">
                Trans Worldwide
              </span>
            </div>
            <p className="text-xs text-[#2B4C6B] leading-relaxed max-w-sm">
              {t.brandDesc}
            </p>
            <div className="text-[11px] text-[#0F2942] font-mono font-semibold">
              BARCELONA ZONA FRANCA · 41.3851° N · 2.1734° E
            </div>
          </div>

          {/* Quick Nav Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F2942]">
              {t.colTabs}
            </h4>
            <ul className="space-y-2 text-xs font-medium">
              {t.tabs.map((item) => (
                <li key={item.tab}>
                  <button
                    type="button"
                    onClick={() => onSelectTab(item.tab)}
                    className="hover:text-[#D9027D] transition-colors text-left cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Quick Mirror */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F2942]">
              {t.colVectors}
            </h4>
            <ul className="space-y-2 text-xs font-medium">
              {t.vectors.map((v) => (
                <li key={v.label}>
                  <button
                    type="button"
                    onClick={() => onSelectTab(v.tab)}
                    className="hover:text-[#D9027D] transition-colors text-left cursor-pointer"
                  >
                    {v.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F2942]">
              {t.colLegal}
            </h4>
            <ul className="space-y-2 text-xs font-medium">
              <li>
                <button type="button" onClick={() => onOpenLegal('avis')} className="hover:text-[#D9027D] transition-colors text-left cursor-pointer">
                  {t.legalNotice}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenLegal('privacitat')} className="hover:text-[#D9027D] transition-colors text-left cursor-pointer">
                  {t.privacy}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenLegal('cookies')} className="hover:text-[#D9027D] transition-colors text-left cursor-pointer">
                  {t.cookies}
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar & Educational Indicator */}
        <div className="pt-8 border-t border-[#C9DFF4] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="text-[#1E3A5F] text-center sm:text-left space-y-1">
            <p className="font-semibold">
              © {new Date().getFullYear()} Trans Worldwide Logistics. {t.copyrightSub}
            </p>
            <p className="text-[11px] text-[#0F2942] font-medium">
              {t.eduNote}
            </p>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#D9027D] hover:bg-[#B80069] text-white font-bold transition-colors cursor-pointer shadow-sm"
          >
            <span>{t.backToTop}</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
