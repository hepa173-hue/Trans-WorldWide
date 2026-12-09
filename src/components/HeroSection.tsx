import React from 'react';
import { ArrowRight, ShieldCheck, Zap, Globe2, Gauge } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Language } from '../types';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onOpenQuote: () => void;
  onNavigateToServices?: () => void;
}

const HERO_COPY: Record<
  Language,
  {
    eyebrowBrand: string;
    eyebrowSub: string;
    headline: string;
    subtitle: string;
    ctaQuote: string;
    ctaServices: string;
    telemetryTitle: string;
    telemetryStatus: string;
    hubTitle: string;
    hubSub: string;
    thumb1Title: string;
    thumb2Title: string;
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
    eyebrowBrand: 'Trans Worldwide Logistics',
    eyebrowSub: 'Operador Multimodal Europeu',
    headline: 'Transport i logística internacional amb control total de cada trànsit',
    subtitle: 'Connectem cadenes de subministrament entre Europa, Amèrica i Àsia amb flota pròpia de baixa emissió, magatzems refrigerats i seguiment transparent.',
    ctaQuote: 'Demanar Cotització',
    ctaServices: 'Explorar Serveis',
    telemetryTitle: 'Infraestructura Operativa',
    telemetryStatus: 'Base Barcelona · Zona Franca',
    hubTitle: 'Base de Flota Trans Worldwide',
    hubSub: 'Camions pesants per a rutes nacionals i europees',
    thumb1Title: 'Terminal Portuària',
    thumb2Title: 'Magatzem Refrigerat',
    unitsLabel: 'Vehicles en Flota',
    co2Label: 'Estalvi Emissions',
    kpi1Label: 'Puntualitat Mitjana',
    kpi1Sub: 'Compliment anual verificat',
    kpi2Label: 'Països Connectats',
    kpi2Sub: 'Rutes marítimes, aèries i terrestres',
    kpi3Label: 'Cobertura Peninsular',
    kpi3Sub: 'Servei diari garantit en 24h',
    kpi4Label: 'Control Tèrmic i GPS',
    kpi4Sub: 'Supervisió de càrrega en trànsit',
  },
  es: {
    eyebrowBrand: 'Trans Worldwide Logistics',
    eyebrowSub: 'Operador Multimodal Europeo',
    headline: 'Transporte y logística internacional con control real de cada envío',
    subtitle: 'Conectamos cadenas de suministro entre Europa, América y Asia con flota propia de bajas emisiones, almacenes refrigerados y seguimiento transparente.',
    ctaQuote: 'Solicitar Cotización',
    ctaServices: 'Explorar Servicios',
    telemetryTitle: 'Infraestructura Operativa',
    telemetryStatus: 'Base Barcelona · Zona Franca',
    hubTitle: 'Base de Flota Trans Worldwide',
    hubSub: 'Camiones pesados para rutas nacionales y europeas',
    thumb1Title: 'Terminal Portuaria',
    thumb2Title: 'Almacén Refrigerado',
    unitsLabel: 'Vehículos en Flota',
    co2Label: 'Ahorro Emisiones',
    kpi1Label: 'Puntualidad Media',
    kpi1Sub: 'Cumplimiento anual verificado',
    kpi2Label: 'Países Conectados',
    kpi2Sub: 'Rutas marítimas, aéreas y terrestres',
    kpi3Label: 'Cobertura Peninsular',
    kpi3Sub: 'Servicio diario garantizado en 24h',
    kpi4Label: 'Control Térmico y GPS',
    kpi4Sub: 'Supervisión de carga en tránsito',
  },
  en: {
    eyebrowBrand: 'Trans Worldwide Logistics',
    eyebrowSub: 'European Multimodal Operator',
    headline: 'International freight & logistics with full visibility on every lane',
    subtitle: 'Connecting supply chains across Europe, the Americas, and Asia with low-emission owned fleets, cold-storage depots, and dependable customs handling.',
    ctaQuote: 'Request a Quote',
    ctaServices: 'Explore Services',
    telemetryTitle: 'Operational Infrastructure',
    telemetryStatus: 'Barcelona Hub · Zona Franca',
    hubTitle: 'Trans Worldwide Truck Yard',
    hubSub: 'Heavy fleet serving domestic & European routes',
    thumb1Title: 'Container Terminal',
    thumb2Title: 'Cold-Chain Depot',
    unitsLabel: 'Fleet Units',
    co2Label: 'Emissions Saved',
    kpi1Label: 'On-Time Delivery',
    kpi1Sub: 'Audited annual SLA',
    kpi2Label: 'Connected Countries',
    kpi2Sub: 'Ocean, air & road corridors',
    kpi3Label: 'Mainland Coverage',
    kpi3Sub: 'Guaranteed 24h trunk departures',
    kpi4Label: 'GPS & Cold Monitoring',
    kpi4Sub: 'Continuous transit supervision',
  },
};

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenQuote, onNavigateToServices }) => {
  const { language } = useLanguage();
  const t = HERO_COPY[language];

  return (
    <section id="inici" className="relative min-h-[88vh] flex flex-col justify-between pt-14 sm:pt-16 pb-12 overflow-hidden bg-[#EFF6FC]">
      {/* Background Hero Photograph */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <SafeImage
          src="/assets/images/highway_truck_clean.jpg"
          alt="Trans Worldwide Fleet on European Highway"
          className="w-full h-full object-cover object-center opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#EFF6FC] via-[#EFF6FC]/85 to-[#F5F9FE]/65" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#EFF6FC] via-transparent to-[#E1EEF9]/70" />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 max-w-3xl">
            <div className="inline-flex items-center gap-4 mb-6">
              <SafeImage
                src="/assets/images/logo_icon_only.png"
                alt="Trans Worldwide Logo"
                className="h-16 sm:h-20 w-auto object-contain"
              />
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm tracking-[0.18em] text-[#0F2942] font-bold uppercase">
                <span>{t.eyebrowBrand}</span>
                <span aria-hidden="true" className="text-[#D9027D]">·</span>
                <span className="text-[#0E4D92]">{t.eyebrowSub}</span>
              </div>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#0F2942] leading-[1.08] text-balance mb-6">
              {t.headline}
            </h1>

            <p className="text-lg sm:text-xl text-[#1E3A5F] font-medium leading-relaxed max-w-2xl mb-10">
              {t.subtitle}
            </p>

            {/* Primary & Secondary CTAs in Strong Magenta */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                onClick={onOpenQuote}
                className="group inline-flex items-center justify-center gap-3 px-8 py-3.5 text-sm font-bold tracking-wider uppercase text-white bg-[#D9027D] hover:bg-[#B80069] rounded-md transition-colors duration-200 shadow-lg shadow-[#D9027D]/25 active:scale-[0.98] whitespace-nowrap cursor-pointer"
              >
                <span>{t.ctaQuote}</span>
                <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                type="button"
                onClick={onNavigateToServices}
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 text-sm font-bold tracking-wider uppercase text-[#D9027D] bg-[#F8FBFF] hover:bg-[#E6F1FC] border-2 border-[#D9027D] rounded-md shadow-sm transition-colors duration-200 active:scale-[0.98] whitespace-nowrap cursor-pointer"
              >
                <span>{t.ctaServices}</span>
              </button>
            </div>
          </div>

          {/* Right Photographic Operations Collage */}
          <div className="lg:col-span-5">
            <div className="p-4 sm:p-5 rounded-2xl bg-[#F8FBFF]/95 border border-[#C9DFF4] shadow-xl space-y-3">
              <div className="flex items-center justify-between pb-2.5 border-b border-[#C9DFF4]/80 text-xs">
                <span className="uppercase tracking-wider text-[#0F2942] font-bold">
                  {t.telemetryTitle}
                </span>
                <span className="text-[#0E4D92] font-mono font-semibold">
                  {t.telemetryStatus}
                </span>
              </div>

              <div className="relative rounded-xl overflow-hidden aspect-[16/9] border border-[#C9DFF4]">
                <SafeImage
                  src="/assets/images/fleet_clean.jpg"
                  alt={t.hubTitle}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F2942]/80 via-transparent to-transparent" />
                <div className="absolute bottom-2.5 left-3 right-3 text-white text-xs">
                  <div className="font-semibold text-white">{t.hubTitle}</div>
                  <div className="text-[11px] text-[#E6F1FC]">{t.hubSub}</div>
                </div>
              </div>

              {/* Additional Operational Photos */}
              <div className="grid grid-cols-2 gap-3">
                <div className="relative rounded-lg overflow-hidden aspect-[16/10] border border-[#C9DFF4]">
                  <SafeImage
                    src="/assets/images/port_terminal_real.jpg"
                    alt={t.thumb1Title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F2942]/75 via-transparent to-transparent" />
                  <span className="absolute bottom-1.5 left-2.5 text-[11px] font-semibold text-white">
                    {t.thumb1Title}
                  </span>
                </div>
                <div className="relative rounded-lg overflow-hidden aspect-[16/10] border border-[#C9DFF4]">
                  <SafeImage
                    src="/assets/images/warehouse_cold_real.jpg"
                    alt={t.thumb2Title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F2942]/75 via-transparent to-transparent" />
                  <span className="absolute bottom-1.5 left-2.5 text-[11px] font-semibold text-white">
                    {t.thumb2Title}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1 text-xs">
                <div className="p-2.5 rounded-lg bg-[#EDF5FD] border border-[#C9DFF4]">
                  <span className="text-[#1E3A5F] text-[10px] block font-semibold">{t.unitsLabel}</span>
                  <span className="text-[#0F2942] font-mono font-bold text-base">880+</span>
                </div>
                <div className="p-2.5 rounded-lg bg-[#E6F1FC] border border-[#C9DFF4]">
                  <span className="text-[#0E4D92] text-[10px] block font-semibold">{t.co2Label}</span>
                  <span className="text-[#D9027D] font-mono font-bold text-base">-32.4%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4-Column KPI Metrics Strip in Very Light Corporate Blue */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-5 sm:p-6 bg-[#F8FBFF]/95 rounded-xl border border-[#C9DFF4] shadow-lg">
          <div className="space-y-1 pr-4 border-r border-[#C9DFF4]/80">
            <div className="flex items-center gap-2 text-[#D9027D] text-xs font-bold uppercase tracking-wider">
              <Gauge className="w-3.5 h-3.5" />
              <span>{t.kpi1Label}</span>
            </div>
            <div className="text-2xl sm:text-3xl font-bold text-[#0F2942] tabular-nums">
              99.4<span className="text-[#D9027D] text-lg">%</span>
            </div>
            <p className="text-xs text-[#2B4C6B]">{t.kpi1Sub}</p>
          </div>

          <div className="space-y-1 px-0 sm:px-4 border-r-0 sm:border-r border-[#C9DFF4]/80">
            <div className="flex items-center gap-2 text-[#D9027D] text-xs font-bold uppercase tracking-wider">
              <Globe2 className="w-3.5 h-3.5" />
              <span>{t.kpi2Label}</span>
            </div>
            <div className="text-2xl sm:text-3xl font-bold text-[#0F2942] tabular-nums">
              140<span className="text-[#D9027D] text-lg">+</span>
            </div>
            <p className="text-xs text-[#2B4C6B]">{t.kpi2Sub}</p>
          </div>

          <div className="space-y-1 pr-4 border-r border-[#C9DFF4]/80 mt-4 sm:mt-0">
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
