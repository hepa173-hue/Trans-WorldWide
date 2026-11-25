import React from 'react';
import { ArrowRight, ShieldCheck, Zap, Globe2, Gauge } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Language } from '../types';

interface HeroSectionProps {
  onOpenQuote: () => void;
  onNavigateToServices?: () => void;
}

const HERO_COPY: Record<
  Language,
  {
    headline: string;
    subtitle: string;
    ctaQuote: string;
    ctaServices: string;
    telemetryTitle: string;
    telemetryStatus: string;
    hubTitle: string;
    hubSub: string;
    unitsLabel: string;
    co2Label: string;
    kpi1Label: string;
    kpi1Sub: string;
    kpi2Label: string;
    kpi2Sub: string;
    kpi3Label: string;
    kpi3Sub: string;
    kpi4Label: string;
    kpi4Sub: string;
  }
> = {
  ca: {
    headline: 'Logística intel·ligent per a un món en moviment',
    subtitle: 'Solucions globals de transport amb tecnologia d’avantguarda. Connexions multimodals, traçabilitat contínua i flotes d’emissió zero per a cadenes de subministrament exigents.',
    ctaQuote: 'Demanar Cotització',
    ctaServices: 'Veure Serveis',
    telemetryTitle: 'Unitat Operativa En Ruta',
    telemetryStatus: 'GPS Connectat',
    hubTitle: 'Hub Principal Trans Worldwide',
    hubSub: 'Terminal de càrrega ràpida Barcelona',
    unitsLabel: 'Unitats Operatives',
    co2Label: 'CO₂ Evitat Anual',
    kpi1Label: 'Precisió de Lliurament',
    kpi1Sub: 'SLA certificat per contracte',
    kpi2Label: 'Corredors Actius',
    kpi2Sub: 'Països i hubs intercontinentals',
    kpi3Label: 'Flota Descarbonitzada',
    kpi3Sub: 'Objectiu 2030 en trànsit actiu',
    kpi4Label: 'Telemetria Bioclimàtica',
    kpi4Sub: 'Sensorització satel·lital en viu',
  },
  es: {
    headline: 'Logística inteligente para un mundo en movimiento',
    subtitle: 'Soluciones globales de transporte con tecnología de vanguardia. Conexiones multimodales, trazabilidad continua y flotas de cero emisiones para cadenas de suministro exigentes.',
    ctaQuote: 'Solicitar Cotización',
    ctaServices: 'Ver Servicios',
    telemetryTitle: 'Unidad Operativa En Ruta',
    telemetryStatus: 'GPS Conectado',
    hubTitle: 'Hub Principal Trans Worldwide',
    hubSub: 'Terminal de carga rápida Barcelona',
    unitsLabel: 'Unidades Operativas',
    co2Label: 'CO₂ Evitado Anual',
    kpi1Label: 'Precisión de Entrega',
    kpi1Sub: 'SLA certificado por contrato',
    kpi2Label: 'Corredores Activos',
    kpi2Sub: 'Países y hubs intercontinentales',
    kpi3Label: 'Flota Descarbonizada',
    kpi3Sub: 'Objetivo 2030 en tránsito activo',
    kpi4Label: 'Telemetría Bioclimática',
    kpi4Sub: 'Sensorización satelital en vivo',
  },
  en: {
    headline: 'Intelligent logistics for a world in motion',
    subtitle: 'Global freight solutions powered by precision engineering. Multimodal connections, continuous satellite traceability, and zero-emission fleets for demanding supply chains.',
    ctaQuote: 'Request a Quote',
    ctaServices: 'Explore Services',
    telemetryTitle: 'Active Unit En Route',
    telemetryStatus: 'GPS Connected',
    hubTitle: 'Trans Worldwide Main Hub',
    hubSub: 'Barcelona high-speed cargo terminal',
    unitsLabel: 'Operational Units',
    co2Label: 'Annual CO₂ Avoided',
    kpi1Label: 'Delivery Precision',
    kpi1Sub: 'Contractually certified SLA',
    kpi2Label: 'Active Corridors',
    kpi2Sub: 'Countries & intercontinental hubs',
    kpi3Label: 'Decarbonized Fleet',
    kpi3Sub: '2030 target in active service',
    kpi4Label: 'Bioclimatic Telemetry',
    kpi4Sub: 'Live satellite sensor network',
  },
};

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenQuote, onNavigateToServices }) => {
  const { language } = useLanguage();
  const t = HERO_COPY[language];

  return (
    <section id="inici" className="relative min-h-[90vh] flex flex-col justify-between pt-24 pb-12 overflow-hidden bg-[#CBE6FA]">
      {/* Background Hero Image with Soft Pastel Blue Scrim for high legibility */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src="/assets/images/highway_truck_clean.jpg"
          alt="Trans Worldwide Fleet"
          className="w-full h-full object-cover object-center opacity-25 scale-105 transform motion-safe:transition-transform motion-safe:duration-1000"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#CBE6FA] via-[#CBE6FA]/85 to-[#D8EEFC]/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#CBE6FA] via-transparent to-[#B8DDF8]/75" />
        <div className="absolute top-1/3 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#0F2942]/15 to-transparent" />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 max-w-3xl">
            {/* Official Logo Brand Mark without frames */}
            <div className="inline-flex items-center gap-4 mb-6">
              <img
                src="/assets/images/logo_icon_only.png"
                alt="Trans Worldwide Logo"
                className="h-16 sm:h-20 w-auto object-contain drop-shadow-md"
              />
              <div className="flex items-center gap-2 text-xs sm:text-sm tracking-[0.2em] text-[#0F2942] font-bold uppercase">
                <span>Trans Worldwide Global 2026</span>
                <span aria-hidden="true" className="text-[#D9027D]">·</span>
                <span className="text-[#166534]">Smart Logistics</span>
              </div>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#0F2942] leading-[1.08] text-balance mb-6">
              {t.headline}
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-[#1E3A5F] font-medium leading-relaxed max-w-2xl mb-10">
              {t.subtitle}
            </p>

            {/* Dual CTAs: Strong Magenta Primary & Secondary */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                onClick={onOpenQuote}
                className="group inline-flex items-center justify-center gap-3 px-8 py-3.5 text-sm font-bold tracking-wider uppercase text-white bg-[#D9027D] hover:bg-[#B80069] rounded-md transition-all duration-200 shadow-lg shadow-[#D9027D]/30 active:scale-[0.98] whitespace-nowrap cursor-pointer"
              >
                <span>{t.ctaQuote}</span>
                <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                type="button"
                onClick={onNavigateToServices}
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 text-sm font-bold tracking-wider uppercase text-[#D9027D] bg-[#E7FAEE] hover:bg-[#DCF7E6] border-2 border-[#D9027D] rounded-md shadow-sm transition-all duration-200 active:scale-[0.98] whitespace-nowrap cursor-pointer"
              >
                <span>{t.ctaServices}</span>
              </button>
            </div>
          </div>

          {/* Right Floating Badge / Live Telemetry Highlight Card in Very Light Green */}
          <div className="hidden lg:block lg:col-span-4">
            <div className="p-6 rounded-2xl bg-[#E7FAEE]/95 border border-[#9BE0B8] backdrop-blur-md shadow-xl space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#9BE0B8]/60">
                <span className="text-xs uppercase tracking-wider text-[#0F2942] font-mono font-bold">
                  {t.telemetryTitle}
                </span>
                <span className="flex items-center gap-1.5 text-[11px] text-[#15803D] font-mono font-bold">
                  <span className="w-2 h-2 rounded-full bg-[#16A34A] animate-pulse" />
                  {t.telemetryStatus}
                </span>
              </div>

              <div className="relative rounded-xl overflow-hidden aspect-[16/10] border border-[#9BE0B8]">
                <img
                  src="/assets/images/fleet_clean.jpg"
                  alt={t.hubTitle}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F2942]/80 via-transparent to-transparent" />
                <div className="absolute bottom-2.5 left-3 right-3 text-white text-xs">
                  <div className="font-semibold text-white">{t.hubTitle}</div>
                  <div className="text-[11px] text-[#E7FAEE]">{t.hubSub}</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1 text-xs">
                <div className="p-2.5 rounded-lg bg-[#CBE6FA]/60 border border-[#8EC5EC]">
                  <span className="text-[#1E3A5F] text-[10px] block font-semibold">{t.unitsLabel}</span>
                  <span className="text-[#0F2942] font-mono font-bold text-base">880+</span>
                </div>
                <div className="p-2.5 rounded-lg bg-[#DCF7E6] border border-[#9BE0B8]">
                  <span className="text-[#166534] text-[10px] block font-semibold">{t.co2Label}</span>
                  <span className="text-[#15803D] font-mono font-bold text-base">-38.4%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4-Column KPI Metrics Strip in Very Light Green */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-5 sm:p-6 bg-[#E7FAEE]/95 backdrop-blur-md rounded-xl border border-[#9BE0B8] shadow-xl">
          <div className="space-y-1 pr-4 border-r border-[#9BE0B8]/70">
            <div className="flex items-center gap-2 text-[#D9027D] text-xs font-bold uppercase tracking-wider">
              <Gauge className="w-3.5 h-3.5" />
              <span>{t.kpi1Label}</span>
            </div>
            <div className="text-2xl sm:text-3xl font-bold text-[#0F2942] tabular-nums">
              99.85<span className="text-[#D9027D] text-lg">%</span>
            </div>
            <p className="text-xs text-[#2B4C6B]">{t.kpi1Sub}</p>
          </div>

          <div className="space-y-1 px-0 sm:px-4 border-r-0 sm:border-r border-[#9BE0B8]/70">
            <div className="flex items-center gap-2 text-[#D9027D] text-xs font-bold uppercase tracking-wider">
              <Globe2 className="w-3.5 h-3.5" />
              <span>{t.kpi2Label}</span>
            </div>
            <div className="text-2xl sm:text-3xl font-bold text-[#0F2942] tabular-nums">
              140<span className="text-[#D9027D] text-lg">+</span>
            </div>
            <p className="text-xs text-[#2B4C6B]">{t.kpi2Sub}</p>
          </div>

          <div className="space-y-1 pr-4 border-r border-[#9BE0B8]/70 mt-4 sm:mt-0">
            <div className="flex items-center gap-2 text-[#D9027D] text-xs font-bold uppercase tracking-wider">
              <Zap className="w-3.5 h-3.5" />
              <span>{t.kpi3Label}</span>
            </div>
            <div className="text-2xl sm:text-3xl font-bold text-[#0F2942] tabular-nums">
              100<span className="text-[#D9027D] text-lg">%</span>
            </div>
            <p className="text-xs text-[#2B4C6B]">{t.kpi3Sub}</p>
          </div>

          <div className="space-y-1 px-0 sm:px-4 mt-4 sm:mt-0">
            <div className="flex items-center gap-2 text-[#D9027D] text-xs font-bold uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{t.kpi4Label}</span>
            </div>
            <div className="text-2xl sm:text-3xl font-bold text-[#0F2942] tabular-nums">
              24<span className="text-[#D9027D] text-lg">/7</span>
            </div>
            <p className="text-xs text-[#2B4C6B]">{t.kpi4Sub}</p>
          </div>
        </div>
      </div>
    </section>
  );
};
