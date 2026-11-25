import React, { useState } from 'react';
import { Globe2, Navigation, ArrowRight, ShieldCheck, Clock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Language } from '../types';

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
  pathCoordinates: string;
}

const ROUTES_BY_LANG: Record<Language, RouteItem[]> = {
  ca: [
    {
      id: 'corredor-mediterrani-nordic',
      name: 'Corredor Transeuropeu Blau',
      regionKey: 'europe',
      regionLabel: 'Europa',
      transitTime: '18 - 24 hores',
      frequency: 'Sortides diàries cada 2 hores',
      mode: 'Electrificat Troncal + H₂ Verd',
      co2Savings: '-58% vs. gasoil clàssic',
      hubs: ['Barcelona (Zona Franca)', 'Lió Hyper-Hub', 'Frankfurt Terminal 3', 'Rotterdam Port'],
      description: 'Connexió troncal d’alta velocitat que uneix la península ibèrica amb el cor industrial d’Alemanya i els Països Baixos mitjançant combois elèctrics de megawatt charging.',
      pathCoordinates: 'M 400 360 Q 420 310 460 270 T 520 210',
    },
    {
      id: 'corredor-pacific-asia',
      name: 'Corredor Transpacífic Seda Digital',
      regionKey: 'asia',
      regionLabel: 'Àsia',
      transitTime: '3.5 dies (Aeri) / 11 dies (Marítim)',
      frequency: '4 vols xàrter setmanals / 2 vaixells eòlics',
      mode: 'Vaixell Híbrid Veles Rígides + Càrrega Aèria Directa',
      co2Savings: '-42% d’empremta marítima',
      hubs: ['Port de Barcelona', 'Dubai Gateway Air', 'Singapur Hub Marítim', 'Shanghai Tech Zone'],
      description: 'Enllaç marítim i aeri ultraràpid per a càrrega d’alta tecnologia i semiconductors, optimitzat per models predictius de navegació marina.',
      pathCoordinates: 'M 420 360 Q 600 390 750 420 T 880 340',
    },
    {
      id: 'corredor-transatlantic-america',
      name: 'Corredor Transatlàntic Express',
      regionKey: 'americas',
      regionLabel: 'Amèrica',
      transitTime: '24 - 48 hores porta a porta',
      frequency: '5 freqüències setmanals',
      mode: 'Aeronaval Sincronitzat + Distribució Interestatal',
      co2Savings: '-34% d’emissions logístiques',
      hubs: ['Barcelona Terminal T1', 'Hub Atlàntic Açores', 'Nova York JFK Logistics', 'Miami Gateway Hub'],
      description: 'Via transatlàntica prioritària per a trameses farmacèutiques sensibles a la temperatura amb traçabilitat contínua per satèl·lit i duanes anticipades.',
      pathCoordinates: 'M 390 350 Q 260 320 180 330 T 120 380',
    },
  ],
  es: [
    {
      id: 'corredor-mediterrani-nordic',
      name: 'Corredor Transeuropeo Azul',
      regionKey: 'europe',
      regionLabel: 'Europa',
      transitTime: '18 - 24 horas',
      frequency: 'Salidas diarias cada 2 horas',
      mode: 'Electrificado Troncal + H₂ Verde',
      co2Savings: '-58% vs. diésel clásico',
      hubs: ['Barcelona (Zona Franca)', 'Lyon Hyper-Hub', 'Frankfurt Terminal 3', 'Rotterdam Port'],
      description: 'Conexión troncal de alta velocidad que une la península ibérica con el corazón industrial de Alemania y los Países Bajos mediante flotas eléctricas de carga megavatio.',
      pathCoordinates: 'M 400 360 Q 420 310 460 270 T 520 210',
    },
    {
      id: 'corredor-pacific-asia',
      name: 'Corredor Transpacífico Seda Digital',
      regionKey: 'asia',
      regionLabel: 'Asia',
      transitTime: '3.5 días (Aéreo) / 11 días (Marítimo)',
      frequency: '4 vuelos chárter semanales / 2 buques eólicos',
      mode: 'Buque Híbrido Velas Rígidas + Carga Aérea Directa',
      co2Savings: '-42% de huella marítima',
      hubs: ['Puerto de Barcelona', 'Dubai Gateway Air', 'Singapur Hub Marítimo', 'Shanghai Tech Zone'],
      description: 'Enlace marítimo y aéreo ultrarrápido para carga de alta tecnología y semiconductores, optimizado por modelos predictivos de navegación.',
      pathCoordinates: 'M 420 360 Q 600 390 750 420 T 880 340',
    },
    {
      id: 'corredor-transatlantic-america',
      name: 'Corredor Transatlántico Express',
      regionKey: 'americas',
      regionLabel: 'América',
      transitTime: '24 - 48 horas puerta a puerta',
      frequency: '5 frecuencias semanales',
      mode: 'Aeronaval Sincronizado + Distribución Interestatal',
      co2Savings: '-34% de emisiones logísticas',
      hubs: ['Barcelona Terminal T1', 'Hub Atlántico Azores', 'Nueva York JFK Logistics', 'Miami Gateway Hub'],
      description: 'Vía transatlántica prioritaria para envíos farmacéuticos sensibles a la temperatura con trazabilidad satelital y despacho aduanero anticipado.',
      pathCoordinates: 'M 390 350 Q 260 320 180 330 T 120 380',
    },
  ],
  en: [
    {
      id: 'corredor-mediterrani-nordic',
      name: 'Blue Trans-European Corridor',
      regionKey: 'europe',
      regionLabel: 'Europe',
      transitTime: '18 - 24 hours',
      frequency: 'Daily departures every 2 hours',
      mode: 'Electrified Trunk + Green H₂',
      co2Savings: '-58% vs. conventional diesel',
      hubs: ['Barcelona (Zona Franca)', 'Lyon Hyper-Hub', 'Frankfurt Terminal 3', 'Rotterdam Port'],
      description: 'High-speed heavy trunk corridor linking Iberia with the industrial hubs of Germany and the Netherlands via megawatt-charged electric fleets.',
      pathCoordinates: 'M 400 360 Q 420 310 460 270 T 520 210',
    },
    {
      id: 'corredor-pacific-asia',
      name: 'Digital Silk Trans-Pacific Corridor',
      regionKey: 'asia',
      regionLabel: 'Asia',
      transitTime: '3.5 days (Air) / 11 days (Ocean)',
      frequency: '4 weekly air charters / 2 wind-hybrid vessels',
      mode: 'Rigid-Sail Hybrid Vessel + Direct Air Freight',
      co2Savings: '-42% maritime footprint',
      hubs: ['Port of Barcelona', 'Dubai Gateway Air', 'Singapore Maritime Hub', 'Shanghai Tech Zone'],
      description: 'High-priority ocean and air bridge for semiconductors and advanced technology freight, guided by predictive marine routing analytics.',
      pathCoordinates: 'M 420 360 Q 600 390 750 420 T 880 340',
    },
    {
      id: 'corredor-transatlantic-america',
      name: 'Transatlantic Express Corridor',
      regionKey: 'americas',
      regionLabel: 'Americas',
      transitTime: '24 - 48 hours door-to-door',
      frequency: '5 weekly frequencies',
      mode: 'Synchronized Air-Sea + Interstate Distribution',
      co2Savings: '-34% logistics emissions',
      hubs: ['Barcelona Terminal T1', 'Azores Atlantic Hub', 'New York JFK Logistics', 'Miami Gateway Hub'],
      description: 'Priority transatlantic lane tailored for temperature-sensitive pharmaceutical freight with continuous satellite telemetry and pre-cleared customs.',
      pathCoordinates: 'M 390 350 Q 260 320 180 330 T 120 380',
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
    regions: { key: RegionKey; label: string }[];
  }
> = {
  ca: {
    eyebrow1: 'Xarxa de Rutes Globals',
    eyebrow2: 'Corredors Intercontinentals',
    title: 'Mobilitat connectada a escala planetària',
    subtitle: 'Connectem els tres grans eixos del comerç mundial amb rutes predictives i control d’emissions garantit per contracte.',
    mapTitle: 'Visualitzador Satel·lital de Corredors',
    mapStatus: 'TRAÇABILITAT ACTIVA',
    hubLabel: 'Punt Neuràlgic:',
    hubName: 'Port Tecnològic de Barcelona',
    freqLabel: 'Freqüència:',
    regions: [
      { key: 'europe', label: 'Europa' },
      { key: 'asia', label: 'Àsia' },
      { key: 'americas', label: 'Amèrica' },
    ],
  },
  es: {
    eyebrow1: 'Red de Rutas Globales',
    eyebrow2: 'Corredores Intercontinentales',
    title: 'Movilidad conectada a escala planetaria',
    subtitle: 'Conectamos los tres grandes ejes del comercio mundial con rutas predictivas y control de emisiones garantizado por contrato.',
    mapTitle: 'Visualizador Satelital de Corredores',
    mapStatus: 'TRAZABILIDAD ACTIVA',
    hubLabel: 'Punto Neurálgico:',
    hubName: 'Puerto Tecnológico de Barcelona',
    freqLabel: 'Frecuencia:',
    regions: [
      { key: 'europe', label: 'Europa' },
      { key: 'asia', label: 'Asia' },
      { key: 'americas', label: 'América' },
    ],
  },
  en: {
    eyebrow1: 'Global Route Network',
    eyebrow2: 'Intercontinental Corridors',
    title: 'Connected mobility on a global scale',
    subtitle: 'Linking the three major axes of global trade through predictive routing and contractually audited emissions reductions.',
    mapTitle: 'Satellite Corridor Visualizer',
    mapStatus: 'LIVE TRACEABILITY',
    hubLabel: 'Central Hub:',
    hubName: 'Port of Barcelona Tech Terminal',
    freqLabel: 'Frequency:',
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
            <div className="flex items-center gap-2 text-xs font-bold tracking-[0.25em] text-[#D9027D] uppercase mb-3">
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
                className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  activeRegion === reg.key
                    ? 'bg-[#D9027D] text-white shadow-md shadow-[#D9027D]/25'
                    : 'text-[#0F2942] hover:bg-[#E7FAEE]'
                }`}
              >
                {reg.label}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive World Map & Route Explorer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Map Canvas in Pastel Blue */}
          <div className="lg:col-span-7 rounded-2xl p-6 sm:p-8 border shadow-xl relative overflow-hidden flex flex-col justify-between bg-[#CBE6FA] border-[#8EC5EC]">
            <div className="flex items-center justify-between pb-3 border-b border-[#8EC5EC] z-10">
              <div className="flex items-center gap-2">
                <Navigation className="w-4 h-4 text-[#D9027D]" />
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0F2942]">
                  {t.mapTitle}
                </span>
              </div>
              <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded bg-[#E7FAEE] text-[#15803D] border border-[#9BE0B8]">
                {t.mapStatus}
              </span>
            </div>

            {/* Vector Map */}
            <div className="relative my-6 aspect-[16/9] w-full flex items-center justify-center">
              <svg viewBox="0 0 1000 500" className="w-full h-full text-[#1E4E79]">
                <defs>
                  <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#D9027D" stopOpacity="0.95" />
                    <stop offset="50%" stopColor="#E11D8D" stopOpacity="1" />
                    <stop offset="100%" stopColor="#0F2942" stopOpacity="0.9" />
                  </linearGradient>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
                    <feMerge>
                      <feMergeNode in="coloredBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Continents */}
                <path d="M 120 120 Q 200 100 240 180 T 180 320 Q 150 360 120 400 Z" fill="currentColor" opacity="0.25" />
                <path d="M 230 330 Q 300 370 280 460 T 230 490 Z" fill="currentColor" opacity="0.2" />
                <path d="M 420 140 Q 520 130 540 220 T 440 280 Q 400 290 390 250 Z" fill="currentColor" opacity="0.35" />
                <path d="M 420 280 Q 530 290 520 440 T 430 470 Z" fill="currentColor" opacity="0.2" />
                <path d="M 540 130 Q 820 120 860 260 T 720 390 Q 640 370 560 300 Z" fill="currentColor" opacity="0.3" />
                <path d="M 780 390 Q 890 380 870 470 T 790 460 Z" fill="currentColor" opacity="0.2" />

                {routes.map((r) => {
                  const isSelected = selectedRoute.id === r.id;
                  return (
                    <g key={r.id}>
                      <path
                        d={r.pathCoordinates}
                        fill="none"
                        stroke={isSelected ? 'url(#routeGradient)' : '#64748B'}
                        strokeWidth={isSelected ? '4' : '1.5'}
                        strokeDasharray={isSelected ? '8 4' : '4 4'}
                        filter={isSelected ? 'url(#glow)' : undefined}
                        className={isSelected ? 'animate-pulse' : ''}
                      />
                    </g>
                  );
                })}

                <circle cx="410" cy="265" r="7" fill="#D9027D" className="animate-ping opacity-75" />
                <circle cx="410" cy="265" r="5" fill="#D9027D" />
                <text x="418" y="255" fill="#0F2942" fontSize="12" fontWeight="bold" fontFamily="monospace">BCN HUB</text>

                <circle cx="465" cy="210" r="4" fill="#0F2942" />
                <circle cx="445" cy="195" r="4" fill="#0F2942" />
                <circle cx="210" cy="220" r="4" fill="#0F2942" />
                <circle cx="810" cy="270" r="4" fill="#0F2942" />
                <circle cx="590" cy="290" r="4" fill="#0F2942" />
              </svg>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#8EC5EC] text-xs font-mono">
              <span className="text-[#0F2942]">
                {t.hubLabel} <strong className="text-[#D9027D]">{t.hubName}</strong>
              </span>
              <span className="text-[#2B4C6B]">Lat: 41.3851° N · Long: 2.1734° E</span>
            </div>
          </div>

          {/* Route Details Column in Very Light Green */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            {routes.map((route) => {
              const isSelected = selectedRoute.id === route.id;
              return (
                <div
                  key={route.id}
                  onClick={() => setActiveRegion(route.regionKey)}
                  className={`p-5 sm:p-6 rounded-2xl border transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? 'bg-[#E7FAEE] border-[#D9027D] shadow-xl ring-2 ring-[#D9027D]/30'
                      : 'bg-[#E7FAEE]/75 hover:bg-[#E7FAEE] border-[#9BE0B8]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded bg-[#CBE6FA] text-[#0F2942] border border-[#8EC5EC]">
                      {route.regionLabel}
                    </span>
                    <span className="text-xs font-mono font-bold text-[#15803D]">
                      {route.transitTime}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#0F2942] mb-1.5 flex items-center justify-between">
                    <span>{route.name}</span>
                    {isSelected && <ArrowRight className="w-4 h-4 text-[#D9027D]" />}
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

                  <div className="flex flex-wrap gap-1.5 mt-3 pt-2">
                    {route.hubs.map((hub) => (
                      <span
                        key={hub}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#CBE6FA]/70 text-[#0F2942] border border-[#8EC5EC]"
                      >
                        {hub}
                      </span>
                    ))}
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
