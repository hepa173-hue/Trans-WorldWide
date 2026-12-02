import React from 'react';
import { ServiceItem, Language } from '../types';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SafeImage } from './SafeImage';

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
    moreDetails: string;
    quoteBtn: string;
  }
> = {
  ca: {
    eyebrow1: 'Divisions de Transport',
    eyebrow2: 'Catàleg de Serveis',
    title: 'Solucions logístiques per a cada escala operativa',
    subtitle: 'Operem rutes marítimes, terrestres i de repartiment urbà amb seguiment documentat i terminis acordats.',
    moreDetails: 'Més Detalls',
    quoteBtn: 'Cotitzar',
  },
  es: {
    eyebrow1: 'Divisiones de Transporte',
    eyebrow2: 'Catálogo de Servicios',
    title: 'Soluciones logísticas para cada escala operativa',
    subtitle: 'Operamos rutas marítimas, terrestres y de reparto urbano con seguimiento documentado y plazos acordados.',
    moreDetails: 'Más Detalles',
    quoteBtn: 'Cotizar',
  },
  en: {
    eyebrow1: 'Freight Divisions',
    eyebrow2: 'Services Catalog',
    title: 'Logistics solutions built for every supply chain scale',
    subtitle: 'We manage scheduled ocean, road, and urban last-mile routes backed by documented customs and transit timelines.',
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
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-14">
          <div className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#D9027D] uppercase mb-3">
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

        {/* 3 Service Cards in Very Light Green */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <article
              key={service.id}
              className="group relative flex flex-col rounded-xl bg-[#E7FAEE] border border-[#9BE0B8] hover:border-[#D9027D] transition-all duration-300 shadow-lg hover:shadow-xl overflow-hidden"
            >
              {/* Clean Photo Frame without Floating Pill Sandwiches */}
              <div className="relative h-60 sm:h-64 overflow-hidden bg-[#CBE6FA]">
                <SafeImage
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-500 ease-out"
                />
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#D9027D] mb-2">
                    <span>0{index + 1}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#15803D]">{service.category}</span>
                  </div>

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
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white bg-[#D9027D] hover:bg-[#B80069] rounded-md transition-colors shadow-sm cursor-pointer"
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
