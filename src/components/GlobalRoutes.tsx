import React, { useState } from 'react';
import { Globe2, Navigation, ArrowRight, ShieldCheck, Clock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Language } from '../types';
import { SafeImage } from './SafeImage';

type RegionKey = 'europe' | 'asia' | 'americas';

interface RouteItem {
  id: string;
  name: string;
  regionKey: RegionKey;
  regionLabel: string;
  transitTime: string;
  frequency: string;
  mode: string;
  co2Savings: string;
  hubs: string[];
  description: string;
  image: string;
  imageCaption: string;
  pathCoordinates: string;
}

const ROUTES_BY_LANG: Record<Language, RouteItem[]> = {
  ca: [
    {
      id: 'corredor-mediterrani-nordic',
      name: 'Corredor Transeuropeu per Carretera',
      regionKey: 'europe',
      regionLabel: 'Europa',
      transitTime: '18 - 24 hores',
      frequency: 'Sortides diàries cada 2 hores',
      mode: 'Tractores Elèctriques i Euro VI-E HVO',
      co2Savings: '-48% emissions vs. dièsel estàndard',
      hubs: ['Barcelona (Zona Franca)', 'Lió', 'Frankfurt', 'Port de Rotterdam'],
      description: 'Connexió troncal directa entre la península ibèrica i els principals pols industrials de França, Alemanya i els Països Baixos amb doble conductor.',
      image: '/assets/images/highway_truck_clean.jpg',
      imageCaption: 'Transport pesant regular entre Barcelona, Lió i Rotterdam',
      pathCoordinates: 'M 410 265 Q 430 230 450 210 T 475 190',
    },
    {
      id: 'corredor-pacific-asia',
      name: 'Ruta Marítima i Aèria Àsia-Mediterrani',
      regionKey: 'asia',
      regionLabel: 'Àsia',
      transitTime: '3 - 4 dies (Aeri) / 18 dies (Marítim)',
      frequency: '4 consolidacions aèries setmanals / 2 sortides marítimes',
      mode: 'Contenidor Marítim FCL/LCL + Càrrega Aèria',
      co2Savings: '-32% per consolidació portuària',
      hubs: ['Port de Barcelona', 'Dubai Jebel Ali', 'Singapur', 'Xangai'],
      description: 'Enllaç regular de contenidors FCL/LCL i càrrega aèria per a electrònica, tèxtil i maquinària industrial amb seguiment duaner complet.',
      image: '/assets/images/port_terminal_real.jpg',
      imageCaption: 'Operativa de càrrega i descàrrega de contenidors al Port de Barcelona',
      pathCoordinates: 'M 410 265 Q 600 320 710 330 T 810 260',
    },
    {
      id: 'corredor-transatlantic-america',
      name: 'Corredor Transatlàntic Express',
      regionKey: 'americas',
      regionLabel: 'Amèrica',
      transitTime: '24 - 48 hores porta a porta',
      frequency: '5 freqüències setmanals',
      mode: 'Xàrter Aeri + Distribució Terrestre',
      co2Savings: '-28% en rutes optimitzades',
      hubs: ['Barcelona El Prat', 'Madrid Barajas', 'Nova York JFK', 'Miami'],
      description: 'Via aèria prioritària per a mercaderia farmacèutica, recanvis d’automoció i comerç urgent amb tramitació duanera anticipada.',
      image: '/assets/images/air_cargo_real.jpg',
      imageCaption: 'Càrrega de contenidors aeris ULD amb destinació Nord-amèrica',
      pathCoordinates: 'M 410 265 Q 310 235 240 230 T 185 245',
    },
  ],
  es: [
    {
      id: 'corredor-mediterrani-nordic',
      name: 'Corredor Transeuropeo por Carretera',
      regionKey: 'europe',
      regionLabel: 'Europa',
      transitTime: '18 - 24 horas',
      frequency: 'Salidas diarias cada 2 horas',
      mode: 'Tractoras Eléctricas y Euro VI-E HVO',
      co2Savings: '-48% emisiones vs. diésel estándar',
      hubs: ['Barcelona (Zona Franca)', 'Lyon', 'Fráncfort', 'Puerto de Róterdam'],
      description: 'Conexión troncal directa entre la península ibérica y los principales polos industriales de Francia, Alemania y Países Bajos con doble conductor.',
      image: '/assets/images/highway_truck_clean.jpg',
      imageCaption: 'Transporte pesado regular entre Barcelona, Lyon y Róterdam',
      pathCoordinates: 'M 410 265 Q 430 230 450 210 T 475 190',
    },
    {
      id: 'corredor-pacific-asia',
      name: 'Ruta Marítima y Aérea Asia-Mediterráneo',
      regionKey: 'asia',
      regionLabel: 'Asia',
      transitTime: '3 - 4 días (Aéreo) / 18 días (Marítimo)',
      frequency: '4 consolidaciones aéreas semanales / 2 salidas marítimas',
      mode: 'Contenedor Marítimo FCL/LCL + Carga Aérea',
      co2Savings: '-32% por consolidación portuaria',
      hubs: ['Puerto de Barcelona', 'Dubái Jebel Ali', 'Singapur', 'Shanghái'],
      description: 'Enlace regular de contenedores FCL/LCL y carga aérea para electrónica, textil y maquinaria industrial con despacho aduanero completo.',
      image: '/assets/images/port_terminal_real.jpg',
      imageCaption: 'Operativa de carga y descarga de contenedores en el Puerto de Barcelona',
      pathCoordinates: 'M 410 265 Q 600 320 710 330 T 810 260',
    },
    {
      id: 'corredor-transatlantic-america',
      name: 'Corredor Transatlántico Express',
      regionKey: 'americas',
      regionLabel: 'América',
      transitTime: '24 - 48 horas puerta a puerta',
      frequency: '5 frecuencias semanales',
      mode: 'Chárter Aéreo + Distribución Terrestre',
      co2Savings: '-28% en rutas optimizadas',
      hubs: ['Barcelona El Prat', 'Madrid Barajas', 'Nueva York JFK', 'Miami'],
      description: 'Vía aérea prioritaria para mercancía farmacéutica, repuestos de automoción y envíos urgentes con tramitación aduanera anticipada.',
      image: '/assets/images/air_cargo_real.jpg',
      imageCaption: 'Carga de contenedores aéreos ULD con destino Norteamérica',
      pathCoordinates: 'M 410 265 Q 310 235 240 230 T 185 245',
    },
  ],
  en: [
    {
      id: 'corredor-mediterrani-nordic',
      name: 'Trans-European Road Corridor',
      regionKey: 'europe',
      regionLabel: 'Europe',
      transitTime: '18 - 24 hours',
      frequency: 'Daily departures every 2 hours',
      mode: 'Electric Tractors & Euro VI-E HVO',
      co2Savings: '-48% emissions vs. standard diesel',
      hubs: ['Barcelona (Zona Franca)', 'Lyon', 'Frankfurt', 'Port of Rotterdam'],
      description: 'Direct heavy linehaul connecting Iberia with industrial hubs across France, Germany, and the Netherlands via relay driver teams.',
      image: '/assets/images/highway_truck_clean.jpg',
      imageCaption: 'Scheduled heavy haulage linking Barcelona, Lyon, and Rotterdam',
      pathCoordinates: 'M 410 265 Q 430 230 450 210 T 475 190',
    },
    {
      id: 'corredor-pacific-asia',
      name: 'Asia-Mediterranean Ocean & Air Bridge',
      regionKey: 'asia',
      regionLabel: 'Asia',
      transitTime: '3 - 4 days (Air) / 18 days (Ocean)',
      frequency: '4 weekly air consolidations / 2 ocean sailings',
      mode: 'FCL/LCL Ocean Container + Air Cargo',
      co2Savings: '-32% via port consolidation',
      hubs: ['Port of Barcelona', 'Dubai Jebel Ali', 'Singapore', 'Shanghai'],
      description: 'Scheduled ocean container and consolidated air freight for electronics, apparel, and industrial tooling with full customs clearance.',
      image: '/assets/images/port_terminal_real.jpg',
      imageCaption: 'Gantry crane container vessel operations at Port of Barcelona',
      pathCoordinates: 'M 410 265 Q 600 320 710 330 T 810 260',
    },
    {
      id: 'corredor-transatlantic-america',
      name: 'Transatlantic Express Corridor',
      regionKey: 'americas',
      regionLabel: 'Americas',
      transitTime: '24 - 48 hours door-to-door',
      frequency: '5 weekly frequencies',
      mode: 'Air Cargo Uplift + Road Distribution',
      co2Savings: '-28% on optimized routings',
      hubs: ['Barcelona El Prat', 'Madrid Barajas', 'New York JFK', 'Miami'],
      description: 'Priority air lane engineered for pharmaceutical shipments, automotive spares, and urgent commercial consignments with pre-cleared customs.',
      image: '/assets/images/air_cargo_real.jpg',
      imageCaption: 'Airport tarmac loading of aluminum ULD containers bound for North America',
      pathCoordinates: 'M 410 265 Q 310 235 240 230 T 185 245',
    },
  ],
};

const ROUTES_UI: Record<
  Language,
  {
    eyebrow1: string;
    eyebrow2: string;
    title: string;
    subtitle: string;
    mapTitle: string;
    mapStatus: string;
    hubLabel: string;
    hubName: string;
    freqLabel: string;
    modeLabel: string;
    regions: { key: RegionKey; label: string }[];
  }
> = {
  ca: {
    eyebrow1: 'Xarxa de Rutes Globals',
    eyebrow2: 'Corredors Comercials',
    title: 'Connexions logístiques entre tres continents',
    subtitle: 'Operem corredors regulars terrestres, marítims i aeris des de la nostra base a Barcelona cap als principals ports i aeroports del món.',
    mapTitle: 'Esquema de Corredors Actius',
    mapStatus: 'Xarxa Regular',
    hubLabel: 'Hub Principal:',
    hubName: 'Port de Barcelona · Zona Franca',
    freqLabel: 'Freqüència:',
    modeLabel: 'Modalitat:',
    regions: [
      { key: 'europe', label: 'Europa' },
      { key: 'asia', label: 'Àsia' },
      { key: 'americas', label: 'Amèrica' },
    ],
  },
  es: {
    eyebrow1: 'Red de Rutas Globales',
    eyebrow2: 'Corredores Comerciales',
    title: 'Conexiones logísticas entre tres continentes',
    subtitle: 'Operamos corredores regulares terrestres, marítimos y aéreos desde nuestra base en Barcelona hacia los principales puertos y aeropuertos.',
    mapTitle: 'Esquema de Corredores Activos',
    mapStatus: 'Red Regular',
    hubLabel: 'Hub Principal:',
    hubName: 'Puerto de Barcelona · Zona Franca',
    freqLabel: 'Frecuencia:',
    modeLabel: 'Modalidad:',
    regions: [
      { key: 'europe', label: 'Europa' },
      { key: 'asia', label: 'Asia' },
      { key: 'americas', label: 'América' },
    ],
  },
  en: {
    eyebrow1: 'Global Route Network',
    eyebrow2: 'Trade Corridors',
    title: 'Freight connections across three continents',
    subtitle: 'Scheduled road, ocean, and air corridors departing daily from our Barcelona hub to key international seaports and cargo airports.',
    mapTitle: 'Active Corridor Overview',
    mapStatus: 'Scheduled Network',
    hubLabel: 'Primary Hub:',
    hubName: 'Port of Barcelona · Zona Franca',
    freqLabel: 'Frequency:',
    modeLabel: 'Mode:',
    regions: [
      { key: 'europe', label: 'Europe' },
      { key: 'asia', label: 'Asia' },
      { key: 'americas', label: 'Americas' },
    ],
  },
};

interface GlobalRoutesProps {
  isLightMode?: boolean;
}

export const GlobalRoutes: React.FC<GlobalRoutesProps> = () => {
  const { language } = useLanguage();
  const [activeRegion, setActiveRegion] = useState<RegionKey>('europe');

  const routes = ROUTES_BY_LANG[language];
  const t = ROUTES_UI[language];
  const selectedRoute = routes.find((r) => r.regionKey === activeRegion) || routes[0];

  return (
    <section className="py-24 relative overflow-hidden transition-colors duration-300 bg-[#DCF7E6] text-[#0F2942] border-y border-[#9BE0B8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#D9027D] uppercase mb-3">
              <Globe2 className="w-4 h-4 text-[#D9027D]" />
              <span>{t.eyebrow1}</span>
              <span aria-hidden="true">·</span>
              <span>{t.eyebrow2}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance text-[#0F2942]">
              {t.title}
            </h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#2B4C6B]">
              {t.subtitle}
            </p>
          </div>

          {/* Region Tabs Switcher: Strong Magenta Active Button */}
          <div className="flex items-center gap-1.5 p-1.5 rounded-xl border bg-[#CBE6FA] border-[#8EC5EC] shrink-0">
            {t.regions.map((reg) => (
              <button
                key={reg.key}
                type="button"
                onClick={() => setActiveRegion(reg.key)}
                className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                  activeRegion === reg.key
                    ? 'bg-[#D9027D] text-white shadow-sm'
                    : 'text-[#0F2942] hover:bg-[#E7FAEE]'
                }`}
              >
                {reg.label}
              </button>
            ))}
          </div>
        </div>

        {/* Route Map + Corridor Photo Explorer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Panel: Architectural Corridor Map + Selected Corridor Real Photo */}
          <div className="lg:col-span-7 rounded-2xl p-6 sm:p-7 border shadow-lg flex flex-col justify-between gap-5 bg-[#CBE6FA] border-[#8EC5EC]">
            <div className="flex items-center justify-between pb-3 border-b border-[#8EC5EC]">
              <div className="flex items-center gap-2">
                <Navigation className="w-4 h-4 text-[#D9027D]" />
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0F2942]">
                  {t.mapTitle}
                </span>
              </div>
              <span className="text-xs font-mono font-semibold text-[#15803D]">
                {t.mapStatus}
              </span>
            </div>

            {/* Corridor Photography Preview */}
            <div className="relative rounded-xl overflow-hidden aspect-[16/9] border border-[#8EC5EC] bg-[#0F2942]">
              <SafeImage
                src={selectedRoute.image}
                alt={selectedRoute.name}
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F2942]/85 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-4 right-4 text-white">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#E7FAEE]">
                  {selectedRoute.regionLabel} · {selectedRoute.transitTime}
                </div>
                <div className="text-sm sm:text-base font-bold">{selectedRoute.imageCaption}</div>
              </div>
            </div>

            {/* Clean Vector Route Schematic (Zero Glow / Zero Pulse) */}
            <div className="relative aspect-[16/7] w-full flex items-center justify-center bg-[#D6ECFC] rounded-xl border border-[#8EC5EC] p-2">
              <svg viewBox="0 0 1000 460" className="w-full h-full text-[#1E4E79]">
                <path d="M 120 110 Q 200 90 240 170 T 180 300 Q 150 330 120 370 Z" fill="currentColor" opacity="0.2" />
                <path d="M 230 310 Q 300 340 280 420 T 230 445 Z" fill="currentColor" opacity="0.18" />
                <path d="M 410 130 Q 520 120 540 210 T 440 265 Q 400 275 390 240 Z" fill="currentColor" opacity="0.3" />
                <path d="M 420 270 Q 530 280 520 410 T 430 435 Z" fill="currentColor" opacity="0.18" />
                <path d="M 540 120 Q 820 110 860 250 T 720 365 Q 640 345 560 280 Z" fill="currentColor" opacity="0.24" />
                <path d="M 780 365 Q 890 355 870 435 T 790 425 Z" fill="currentColor" opacity="0.18" />

                {routes.map((r) => {
                  const isSelected = selectedRoute.id === r.id;
                  return (
                    <path
                      key={r.id}
                      d={r.pathCoordinates}
                      fill="none"
                      stroke={isSelected ? '#D9027D' : '#64748B'}
                      strokeWidth={isSelected ? '3.5' : '1.5'}
                      strokeDasharray={isSelected ? '8 4' : '4 4'}
                    />
                  );
                })}

                <circle cx="410" cy="265" r="6" fill="#D9027D" />
                <text x="422" y="260" fill="#0F2942" fontSize="13" fontWeight="bold" fontFamily="monospace">
                  BARCELONA HUB
                </text>

                <circle cx="475" cy="190" r="4.5" fill="#0F2942" />
                <text x="484" y="188" fill="#0F2942" fontSize="11" fontFamily="monospace">RTM</text>

                <circle cx="185" cy="245" r="4.5" fill="#0F2942" />
                <text x="150" y="240" fill="#0F2942" fontSize="11" fontFamily="monospace">JFK</text>

                <circle cx="810" cy="260" r="4.5" fill="#0F2942" />
                <text x="818" y="256" fill="#0F2942" fontSize="11" fontFamily="monospace">SHA</text>
              </svg>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#8EC5EC] text-xs font-mono">
              <span className="text-[#0F2942]">
                {t.hubLabel} <strong className="text-[#D9027D]">{t.hubName}</strong>
              </span>
              <span className="text-[#2B4C6B]">41.3851° N · 2.1734° E</span>
            </div>
          </div>

          {/* Right Panel: Route Details Cards in Very Light Green */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            {routes.map((route) => {
              const isSelected = selectedRoute.id === route.id;
              return (
                <div
                  key={route.id}
                  onClick={() => setActiveRegion(route.regionKey)}
                  className={`p-5 sm:p-6 rounded-2xl border transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-[#E7FAEE] border-[#D9027D] shadow-lg ring-1 ring-[#D9027D]'
                      : 'bg-[#E7FAEE]/80 hover:bg-[#E7FAEE] border-[#9BE0B8]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2 text-xs font-mono">
                    <span className="font-bold uppercase tracking-wider text-[#D9027D]">
                      {route.regionLabel}
                    </span>
                    <span className="font-bold text-[#15803D]">
                      {route.transitTime}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#0F2942] mb-1.5 flex items-center justify-between">
                    <span>{route.name}</span>
                    {isSelected && <ArrowRight className="w-4 h-4 text-[#D9027D] shrink-0" />}
                  </h3>

                  <p className="text-xs mb-3 leading-relaxed text-[#2B4C6B]">
                    {route.description}
                  </p>

                  <div className="space-y-1.5 text-[11px] pt-3 border-t border-[#9BE0B8]/70">
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-[#D9027D] shrink-0" />
                      <span className="text-[#2B4C6B]">
                        {t.freqLabel} <strong className="text-[#0F2942]">{route.frequency}</strong>
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#15803D] shrink-0" />
                      <span className="text-[#15803D] font-bold">{route.co2Savings}</span>
                    </div>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-[#9BE0B8]/50 text-[11px] font-mono text-[#0F2942]">
                    {route.hubs.join(' · ')}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
