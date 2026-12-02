import React, { useState } from 'react';
import { Truck, ChevronRight, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Language } from '../types';
import { SafeImage } from './SafeImage';

export interface FleetVehicle {
  id: string;
  name: string;
  category: string;
  tagline: string;
  image: string;
  specs: {
    capacity: string;
    range: string;
    speed: string;
    power: string;
  };
  features: string[];
  description: string;
}

const FLEET_DATA_BY_LANG: Record<Language, FleetVehicle[]> = {
  ca: [
    {
      id: 'heavy-tractor-fleet',
      name: 'Tractora Longa Distància FH/E',
      category: 'Camió Pesant',
      tagline: 'Transport pesant per a càrrega completa en corredors nacionals i europeus',
      image: '/assets/images/fleet_clean.jpg',
      specs: {
        capacity: '40 Tonelades (33 Palets)',
        range: '750 - 1.200 km per jornada',
        speed: '90 km/h (Autolimitada)',
        power: 'Elèctrica i Euro VI-E HVO',
      },
      features: [
        'Semiremolcs lona tauliner i caixa tancada frigorífica bi-temperatura.',
        'Control de pressió de càrrega per eix i seguiment GPS per a cada matrícula.',
        'Assistència activa a la frenada i manteniment de carril per a rutes nocturnes.',
        'Compatibilitat amb combustible renovable HVO i punts de càrrega ràpida.',
      ],
      description: 'La base principal de la flota de carretera de Trans Worldwide. Unitats renovades periòdicament per garantir fiabilitat mecànica i puntualitat entre plataformes europees.',
    },
    {
      id: 'urban-electric-van',
      name: 'Furgoneta Urbana Elèctrica',
      category: 'Furgoneta de Repartiment',
      tagline: 'Distribució silenciosa i sense emissions per a centres històrics i zones ZBE',
      image: '/assets/images/urban_van_real.jpg',
      specs: {
        capacity: '1.400 kg / 11 m³ de volum',
        range: '320 km cicle urbà',
        speed: '80 km/h màxima',
        power: '100% Elèctrica (0 emissions)',
      },
      features: [
        'Accés autoritzat a totes les zones de baixes emissions i àrees de càrrega urbana.',
        'Doble porta lateral i posterior per facilitar la descàrrega ràpida amb transpaleta.',
        'Compartiment adaptable per a paqueteria comercial, farmàcia o temperatura controlada.',
        'Sistema de confirmació digital d’entrega vinculat al seguiment en línia.',
      ],
      description: 'Vehicle comercial lleuger preparat per al repartiment diari a ciutats amb restriccions mediambientals, optimitzat per a parades freqüents en comerç i distribució.',
    },
    {
      id: 'air-cargo-freighter',
      name: 'Càrrega Aèria Xàrter & ULD',
      category: 'Transport Aeri',
      tagline: 'Enllaços aeris urgents per a mercaderia crítica, sanitària i recanvis industrials',
      image: '/assets/images/air_cargo_real.jpg',
      specs: {
        capacity: 'Contenidors ULD i Palets AKE',
        range: 'Cobertura Intercontinental',
        speed: '24 - 48 hores porta a porta',
        power: 'Xàrters i càrrega regular',
      },
      features: [
        'Manipulació directa a pista i coordinació prioritària en terminals de càrrega aèria.',
        'Contenidors isotèrmics qualificats per a producte farmacèutic i mostres clíniques.',
        'Tramitació duanera anticipada abans de l’aterratge per accelerar l’alliberament.',
        'Enllaç immediat amb furgoneta dedicada des de l’aeroport fins a destinació.',
      ],
      description: 'Servei aeri destinat a expedicions on el termini de lliurament és determinant, combinant espai reservat en línies regulars i operacions xàrter.',
    },
  ],
  es: [
    {
      id: 'heavy-tractor-fleet',
      name: 'Tractora Larga Distancia FH/E',
      category: 'Camión Pesado',
      tagline: 'Transporte pesado para carga completa en corredores nacionales y europeos',
      image: '/assets/images/fleet_clean.jpg',
      specs: {
        capacity: '40 Toneladas (33 Palés)',
        range: '750 - 1.200 km por jornada',
        speed: '90 km/h (Autolimitada)',
        power: 'Eléctrica y Euro VI-E HVO',
      },
      features: [
        'Semirremolques lona tauliner y caja cerrada frigorífica bitemperatura.',
        'Control de peso por eje y seguimiento GPS asociado a cada matrícula.',
        'Asistencia activa de frenado y mantenimiento de carril para rutas nocturnas.',
        'Compatibilidad con biocombustible renovable HVO y recarga en base.',
      ],
      description: 'La base principal de la flota de carretera de Trans Worldwide. Unidades renovadas periódicamente para garantizar fiabilidad mecánica y puntualidad entre plataformas.',
    },
    {
      id: 'urban-electric-van',
      name: 'Furgoneta Urbana Eléctrica',
      category: 'Furgoneta de Reparto',
      tagline: 'Distribución silenciosa y sin emisiones para centros urbanos y zonas ZBE',
      image: '/assets/images/urban_van_real.jpg',
      specs: {
        capacity: '1.400 kg / 11 m³ de volumen',
        range: '320 km ciclo urbano',
        speed: '80 km/h máxima',
        power: '100% Eléctrica (0 emisiones)',
      },
      features: [
        'Acceso autorizado a todas las zonas de bajas emisiones y áreas de carga y descarga.',
        'Doble puerta lateral y trasera para agilizar el reparto con carretilla.',
        'Compartimento adaptable para paquetería, farmacia o temperatura controlada.',
        'Confirmación digital de entrega vinculada al seguimiento online.',
      ],
      description: 'Vehículo comercial ligero preparado para el reparto diario en ciudades con restricciones ambientales, optimizado para paradas frecuentes en comercio.',
    },
    {
      id: 'air-cargo-freighter',
      name: 'Carga Aérea Chárter & ULD',
      category: 'Transporte Aéreo',
      tagline: 'Enlaces aéreos urgentes para mercancía crítica, sanitaria y repuestos industriales',
      image: '/assets/images/air_cargo_real.jpg',
      specs: {
        capacity: 'Contenedores ULD y Palés AKE',
        range: 'Cobertura Intercontinental',
        speed: '24 - 48 horas puerta a puerta',
        power: 'Chárteres y carga regular',
      },
      features: [
        'Manipulación directa en pista y coordinación prioritaria en terminales aéreas.',
        'Contenedores isotérmicos cualificados para producto farmacéutico y clínico.',
        'Despacho aduanero anticipado antes del aterrizaje para acelerar la entrega.',
        'Enlace inmediato con furgoneta dedicada desde el aeropuerto hasta destino.',
      ],
      description: 'Servicio aéreo destinado a expediciones donde el plazo es determinante, combinando espacio reservado en vuelos regulares y chárteres dedicados.',
    },
  ],
  en: [
    {
      id: 'heavy-tractor-fleet',
      name: 'Long-Haul Tractor Fleet FH/E',
      category: 'Heavy Truck',
      tagline: 'Full-truckload heavy freight across domestic and European corridors',
      image: '/assets/images/fleet_clean.jpg',
      specs: {
        capacity: '40 Tons (33 Euro Pallets)',
        range: '750 - 1,200 km daily cycle',
        speed: '90 km/h (Governed)',
        power: 'Electric & Euro VI-E HVO',
      },
      features: [
        'Curtain-sider tautliners and dual-temperature reefer box semi-trailers.',
        'Axle load monitoring and continuous GPS visibility per tractor unit.',
        'Active emergency braking and lane-keep assist for overnight linehaul.',
        'Compatible with renewable HVO hydrotreated fuel and depot charging.',
      ],
      description: 'The backbone of Trans Worldwide road haulage. Regularly renewed tractors delivering dependable mechanical uptime across European logistics parks.',
    },
    {
      id: 'urban-electric-van',
      name: 'Electric Urban Delivery Van',
      category: 'Delivery Van',
      tagline: 'Quiet zero-tailpipe city logistics for historic districts and low-emission zones',
      image: '/assets/images/urban_van_real.jpg',
      specs: {
        capacity: '1,400 kg / 11 m³ cargo bay',
        range: '320 km urban cycle',
        speed: '80 km/h city rating',
        power: '100% Electric (0 g CO₂)',
      },
      features: [
        'Full permit clearance inside European urban low-emission zones.',
        'Wide side and rear doors enabling fast trolley and pallet handling.',
        'Configurable interior bays for commercial parcels, pharmacy, or chilled stock.',
        'Digital signature proof of delivery synced directly to client tracking.',
      ],
      description: 'Purpose-equipped light commercial vans engineered for frequent multi-drop routes in dense retail districts and pedestrianized streets.',
    },
    {
      id: 'air-cargo-freighter',
      name: 'Air Cargo Freighter & ULD',
      category: 'Air Freight',
      tagline: 'Priority air uplifts for urgent medical cargo, electronics, and spare parts',
      image: '/assets/images/air_cargo_real.jpg',
      specs: {
        capacity: 'ULD Containers & AKE Pallets',
        range: 'Intercontinental Reach',
        speed: '24 - 48 hrs door-to-door',
        power: 'Scheduled & Charter Uplift',
      },
      features: [
        'Direct tarmac high-loader handling and priority cargo terminal clearance.',
        'Passive and active thermal ULDs certified for healthcare shipments.',
        'Pre-arrival electronic customs filing to eliminate airport dwell times.',
        'Dedicated sprint van connection from destination airport to consignee.',
      ],
      description: 'Time-critical air logistics uniting blocked capacity on commercial cargo carriers with rapid airport-to-door ground transport.',
    },
  ],
};

const FLEET_UI: Record<
  Language,
  {
    eyebrow1: string;
    eyebrow2: string;
    title: string;
    subtitle: string;
    unitPrefix: string;
    labelCapacity: string;
    labelRange: string;
    labelSpeed: string;
    labelPower: string;
    viewDetails: string;
    reserveVector: string;
    modalSub: string;
    modalFeaturesTitle: string;
    closeBtn: string;
    quoteBtn: string;
  }
> = {
  ca: {
    eyebrow1: 'Flota i Mitjans Propis',
    eyebrow2: 'Equipament Operatiu',
    title: 'Vehicles preparats per a cada tipologia de ruta',
    subtitle: 'Des de tractores de llarg recorregut i furgonetes elèctriques urbanes fins a enllaços de càrrega aèria urgent.',
    unitPrefix: 'Unitat',
    labelCapacity: 'Capacitat',
    labelRange: 'Autonomia / Abast',
    labelSpeed: 'Velocitat / Termini',
    labelPower: 'Propulsió / Modalitat',
    viewDetails: 'Veure Fitxa',
    reserveVector: 'Sol·licitar Vehicle',
    modalSub: 'Especificació Oficial',
    modalFeaturesTitle: 'Equipament i Capacitats Operatives',
    closeBtn: 'Tancar',
    quoteBtn: 'Demanar Cotització',
  },
  es: {
    eyebrow1: 'Flota y Medios Propios',
    eyebrow2: 'Equipamiento Operativo',
    title: 'Vehículos preparados para cada tipología de ruta',
    subtitle: 'Desde tractoras de largo recorrido y furgonetas eléctricas urbanas hasta enlaces de carga aérea urgente.',
    unitPrefix: 'Unidad',
    labelCapacity: 'Capacidad',
    labelRange: 'Autonomía / Alcance',
    labelSpeed: 'Velocidad / Plazo',
    labelPower: 'Propulsión / Modalidad',
    viewDetails: 'Ver Ficha',
    reserveVector: 'Solicitar Vehículo',
    modalSub: 'Especificación Oficial',
    modalFeaturesTitle: 'Equipamiento y Capacidades Operativas',
    closeBtn: 'Cerrar',
    quoteBtn: 'Solicitar Cotización',
  },
  en: {
    eyebrow1: 'Owned Fleet & Uplift',
    eyebrow2: 'Operational Assets',
    title: 'Vehicles matched to every freight corridor',
    subtitle: 'From long-haul highway tractors and electric urban delivery vans to priority tarmac air cargo capacity.',
    unitPrefix: 'Unit',
    labelCapacity: 'Capacity',
    labelRange: 'Range / Reach',
    labelSpeed: 'Speed / Transit',
    labelPower: 'Drivetrain / Mode',
    viewDetails: 'View Specs',
    reserveVector: 'Book Asset',
    modalSub: 'Fleet Specification',
    modalFeaturesTitle: 'Standard Equipment & Operational Features',
    closeBtn: 'Close',
    quoteBtn: 'Request Quote',
  },
};

interface FleetShowcaseProps {
  onOpenQuoteWithVehicle?: (vehicleName: string) => void;
  isLightMode?: boolean;
}

export const FleetShowcase: React.FC<FleetShowcaseProps> = ({
  onOpenQuoteWithVehicle,
}) => {
  const { language } = useLanguage();
  const [selectedVehicleId, setSelectedVehicleId] = useState<string | null>(null);

  const fleet = FLEET_DATA_BY_LANG[language];
  const t = FLEET_UI[language];
  const selectedVehicle = selectedVehicleId
    ? fleet.find((v) => v.id === selectedVehicleId) || null
    : null;

  return (
    <section className="py-24 relative overflow-hidden transition-colors duration-300 bg-[#CBE6FA] text-[#0F2942] border-b border-[#8EC5EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-14">
          <div className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#D9027D] uppercase mb-3">
            <Truck className="w-4 h-4 text-[#D9027D]" />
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

        {/* 3 Realistic Fleet Cards in Very Light Green */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {fleet.map((vehicle, idx) => (
            <article
              key={vehicle.id}
              className="group relative rounded-2xl border transition-all duration-300 hover:shadow-xl overflow-hidden flex flex-col justify-between bg-[#E7FAEE] border-[#9BE0B8] hover:border-[#D9027D]"
            >
              {/* Clean Photo Frame */}
              <div className="relative h-64 sm:h-72 overflow-hidden bg-[#CBE6FA]">
                <SafeImage
                  src={vehicle.image}
                  alt={vehicle.name}
                  className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-500 ease-out"
                />
              </div>

              {/* Vehicle Body Info */}
              <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#D9027D] mb-2">
                    <span>{t.unitPrefix} 0{idx + 1}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#15803D]">{vehicle.category}</span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0F2942] group-hover:text-[#D9027D] transition-colors">
                    {vehicle.name}
                  </h3>
                  <p className="text-xs text-[#15803D] font-bold mt-1 mb-3">
                    {vehicle.tagline}
                  </p>
                  <p className="text-xs leading-relaxed mb-6 line-clamp-2 text-[#2B4C6B]">
                    {vehicle.description}
                  </p>

                  {/* Technical Specs Strip */}
                  <div className="grid grid-cols-2 gap-2.5 py-3 border-y border-[#9BE0B8] text-xs">
                    <div>
                      <span className="text-[#3F5E78] text-[10px] uppercase tracking-wider block">{t.labelCapacity}</span>
                      <span className="text-[#0F2942] font-bold font-mono">{vehicle.specs.capacity}</span>
                    </div>
                    <div>
                      <span className="text-[#3F5E78] text-[10px] uppercase tracking-wider block">{t.labelRange}</span>
                      <span className="text-[#D9027D] font-bold font-mono">{vehicle.specs.range}</span>
                    </div>
                    <div>
                      <span className="text-[#3F5E78] text-[10px] uppercase tracking-wider block">{t.labelSpeed}</span>
                      <span className="text-[#0F2942] font-bold font-mono">{vehicle.specs.speed}</span>
                    </div>
                    <div>
                      <span className="text-[#3F5E78] text-[10px] uppercase tracking-wider block">{t.labelPower}</span>
                      <span className="text-[#0F2942] font-bold font-mono">{vehicle.specs.power}</span>
                    </div>
                  </div>
                </div>

                {/* Card Actions: Strong Magenta */}
                <div className="pt-6 mt-4 flex items-center justify-between gap-3 border-t border-[#9BE0B8]/70">
                  <button
                    type="button"
                    onClick={() => setSelectedVehicleId(vehicle.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase text-[#D9027D] hover:text-[#9D015A] transition-colors cursor-pointer py-1.5"
                  >
                    <span>{t.viewDetails}</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>

                  {onOpenQuoteWithVehicle && (
                    <button
                      type="button"
                      onClick={() => onOpenQuoteWithVehicle(vehicle.name)}
                      className="px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider text-white bg-[#D9027D] hover:bg-[#B80069] transition-colors shadow-sm cursor-pointer"
                    >
                      {t.reserveVector}
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Vehicle Technical Details Modal */}
      {selectedVehicle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F2942]/60 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-[#E7FAEE] text-[#0F2942] rounded-2xl border border-[#9BE0B8] max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative p-6 sm:p-8">
            <button
              onClick={() => setSelectedVehicleId(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-[#D9027D] hover:bg-[#B80069] text-white transition-colors cursor-pointer"
              aria-label={t.closeBtn}
            >
              <X className="w-5 h-5" />
            </button>

            <div className="aspect-[16/9] rounded-xl overflow-hidden mb-6 border border-[#9BE0B8]">
              <SafeImage
                src={selectedVehicle.image}
                alt={selectedVehicle.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex items-center gap-2 text-xs font-mono text-[#D9027D] font-bold uppercase mb-1">
              <span>{selectedVehicle.category}</span>
              <span aria-hidden="true">·</span>
              <span>{t.modalSub}</span>
            </div>

            <h3 className="text-2xl font-bold text-[#0F2942] mb-2">
              {selectedVehicle.name}
            </h3>
            <p className="text-sm text-[#2B4C6B] leading-relaxed mb-6">
              {selectedVehicle.description}
            </p>

            {/* Spec Sheet Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 bg-[#CBE6FA] rounded-xl border border-[#8EC5EC] text-xs mb-6">
              <div>
                <span className="text-[#2B4C6B] text-[10px] block">{t.labelCapacity}</span>
                <span className="font-bold text-[#0F2942] font-mono">{selectedVehicle.specs.capacity}</span>
              </div>
              <div>
                <span className="text-[#2B4C6B] text-[10px] block">{t.labelRange}</span>
                <span className="font-bold text-[#D9027D] font-mono">{selectedVehicle.specs.range}</span>
              </div>
              <div>
                <span className="text-[#2B4C6B] text-[10px] block">{t.labelSpeed}</span>
                <span className="font-bold text-[#0F2942] font-mono">{selectedVehicle.specs.speed}</span>
              </div>
              <div>
                <span className="text-[#2B4C6B] text-[10px] block">{t.labelPower}</span>
                <span className="font-bold text-[#0F2942] font-mono">{selectedVehicle.specs.power}</span>
              </div>
            </div>

            <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F2942] mb-3">
              {t.modalFeaturesTitle}
            </h4>
            <ul className="space-y-2 text-xs text-[#2B4C6B] mb-6">
              {selectedVehicle.features.map((feat, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D9027D] mt-1.5 shrink-0" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-[#9BE0B8] flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedVehicleId(null)}
                className="px-5 py-2 rounded-lg text-xs font-bold text-[#0F2942] bg-[#CBE6FA] hover:bg-[#B2D9F7] transition-colors cursor-pointer"
              >
                {t.closeBtn}
              </button>
              {onOpenQuoteWithVehicle && (
                <button
                  type="button"
                  onClick={() => {
                    const name = selectedVehicle.name;
                    setSelectedVehicleId(null);
                    onOpenQuoteWithVehicle(name);
                  }}
                  className="px-5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider text-white bg-[#D9027D] hover:bg-[#B80069] transition-colors shadow-md cursor-pointer"
                >
                  {t.quoteBtn}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
