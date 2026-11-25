import React from 'react';
import { ServiceItem, Language } from '../types';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface ServicesCatalogProps {
  services: ServiceItem[];
  onSelectService: (service: ServiceItem) => void;
  onOpenQuoteWithService: (serviceTitle: string) => void;
}

const CATALOG_COPY: Record<
  Language,
  {
    eyebrow1: string;
    eyebrow2: string;
    title: string;
    subtitle: string;
    badgeTitle: string;
    badgeSub: string;
    moreDetails: string;
    quoteBtn: string;
  }
> = {
  ca: {
    eyebrow1: 'Enginyeria de Transport Global',
    eyebrow2: 'Catàleg de Serveis',
    title: 'Vectors de mobilitat d’alt rendiment',
    subtitle: 'Tres solucions d’avantguarda inspirades en la precisió industrial per gestionar qualsevol escala logística amb màxima eficiència i transparència.',
    badgeTitle: 'Configurador de Ruta',
    badgeSub: 'Especificacions tècniques en directe',
    moreDetails: 'Més Detalls',
    quoteBtn: 'Cotitzar',
  },
  es: {
    eyebrow1: 'Ingeniería de Transporte Global',
    eyebrow2: 'Catálogo de Servicios',
    title: 'Vectores de movilidad de alto rendimiento',
    subtitle: 'Tres soluciones de vanguardia diseñadas con precisión industrial para gestionar cualquier escala logística con máxima eficiencia y transparencia.',
    badgeTitle: 'Configurador de Ruta',
    badgeSub: 'Especificaciones técnicas en directo',
    moreDetails: 'Más Detalles',
    quoteBtn: 'Cotizar',
  },
  en: {
    eyebrow1: 'Global Freight Engineering',
    eyebrow2: 'Services Catalog',
    title: 'High-performance mobility vectors',
    subtitle: 'Three precision-engineered logistics solutions designed to manage supply chains at any scale with full transparency and efficiency.',
    badgeTitle: 'Route Configurator',
    badgeSub: 'Live technical specifications',
    moreDetails: 'More Details',
    quoteBtn: 'Quote',
  },
};

export const ServicesCatalog: React.FC<ServicesCatalogProps> = ({
  services,
  onSelectService,
  onOpenQuoteWithService,
}) => {
  const { language } = useLanguage();
  const t = CATALOG_COPY[language];

  return (
    <section id="serveis" className="py-24 bg-[#CBE6FA] text-[#0F2942] relative overflow-hidden">
      {/* Background architectural fine lines */}
      <div className="absolute inset-0 opacity-25 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[1px] h-full bg-gradient-to-b from-transparent via-[#0F2942]/20 to-transparent" />
        <div className="absolute top-0 right-1/4 w-[1px] h-full bg-gradient-to-b from-transparent via-[#0F2942]/20 to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-bold tracking-[0.25em] text-[#D9027D] uppercase mb-3">
              <span>{t.eyebrow1}</span>
              <span aria-hidden="true">·</span>
              <span>{t.eyebrow2}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0F2942] text-balance">
              {t.title}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#2B4C6B]">
              {t.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs text-[#2B4C6B] border-l-2 border-[#D9027D] pl-4 py-1 bg-[#E7FAEE]/80 pr-4 rounded-r-lg">
            <div>
              <div className="text-[#0F2942] font-bold">{t.badgeTitle}</div>
              <div>{t.badgeSub}</div>
            </div>
          </div>
        </div>

        {/* 3 Premium Service Cards in Very Light Green */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <article
              key={service.id}
              className="group relative flex flex-col rounded-xl bg-[#E7FAEE] border border-[#9BE0B8] hover:border-[#D9027D] transition-all duration-300 shadow-lg hover:shadow-2xl overflow-hidden"
            >
              {/* Image Frame */}
              <div className="relative h-60 sm:h-64 overflow-hidden bg-[#CBE6FA]">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-700 ease-out"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#E7FAEE] via-transparent to-black/20" />

                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-white bg-[#0F2942]/85 backdrop-blur-md px-2.5 py-1 rounded">
                    0{index + 1}
                  </span>
                  <span className="text-[11px] font-semibold tracking-wide text-[#0F2942] bg-[#E7FAEE]/95 backdrop-blur-md px-2.5 py-1 rounded border border-[#9BE0B8]">
                    {service.category}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0F2942] group-hover:text-[#D9027D] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs text-[#15803D] font-bold mt-1 mb-3">
                    {service.subtitle}
                  </p>
                  <p className="text-sm text-[#2B4C6B] leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Technical Specs Strip */}
                  <div className="grid grid-cols-2 gap-2.5 py-4 my-2 border-y border-[#9BE0B8] text-xs">
                    {service.specs.slice(0, 4).map((spec) => (
                      <div key={spec.label} className="flex flex-col">
                        <span className="text-[#3F5E78] text-[11px] font-medium">{spec.label}</span>
                        <span className="text-[#0F2942] font-bold truncate">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Actions: Strong Magenta Buttons */}
                <div className="pt-6 mt-4 flex items-center justify-between gap-3 border-t border-[#9BE0B8]/70">
                  <button
                    onClick={() => onSelectService(service)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase text-[#D9027D] hover:text-[#9D015A] transition-colors cursor-pointer py-1.5"
                  >
                    <span>{t.moreDetails}</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>

                  <button
                    onClick={() => onOpenQuoteWithService(service.title)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white bg-[#D9027D] hover:bg-[#B80069] rounded-md transition-colors shadow-md shadow-[#D9027D]/25 cursor-pointer"
                  >
                    <span>{t.quoteBtn}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
