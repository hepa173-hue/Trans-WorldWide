import React, { useState } from 'react';
import { Truck, ChevronRight, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Language } from '../types';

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
      id: 'e-tron-hauler',
      name: 'TW E-Tron Hauler X1',
      category: 'Camió Pesant',
      tagline: 'Transport pesant d’emissió zero per a corredors troncals intercontinentals',
      image: '/assets/images/fleet_electric_truck_1793896736442.jpg',
      specs: {
        capacity: '44 Tonelades (33 Palets)',
        range: '820 km (Megawatt Charging)',
        speed: '90 km/h (Autolimitada)',
        power: '750 kW (1.020 CV elèctrics)',
      },
      features: [
        'Cabina aerodinàmica de coeficient Cx 0.22 inspirada en enginyeria d’alta precisió.',
        'Megawatt Charging System (MCS): recàrrega de 20% a 80% en només 28 minuts.',
        'Conducció assistida N3 amb visió nocturna LIDAR per a rutes sense incidències.',
        'Sensorització de pes dinàmic per eix amb equilibri automàtic de suspensió pneumàtica.',
      ],
      description: 'El buc insígnia de la flota de carretera de Trans Worldwide. Dissenyat amb arquitectura elèctrica de 800V per garantir el màxim rendiment en autopistes sense generar cap gram d’emissió directa.',
    },
    {
      id: 'cyberlogic-van',
      name: 'CyberLogic Urban Pod',
      category: 'Furgoneta Urbana',
      tagline: 'Mobilitat urbana capil·lar d’alta eficiència per a centres històrics i zones ZBE',
      image: '/assets/images/fleet_urban_van_1793896736916.jpg',
      specs: {
        capacity: '1.800 kg / 12 m³ de volum',
        range: '380 km urbans',
        speed: '80 km/h màxima',
        power: '150 kW síncron permanent',
      },
      features: [
        'Radis de gir ultracompacte per maniobrar en carrers estrets i zones perimetrals.',
        'Compartiment interior modular amb prestatgeries robotitzades i refrigeració dual.',
        'Signatura lluminosa LED de seguretat per a vianants i funcionament 100% silenciós (< 42 dB).',
        'Portes corredisses automàtiques amb reconeixement de proximitat de l’operador.',
      ],
      description: 'La furgoneta elèctrica que reuneix el disseny funcional i l’eficiència operativa de darrera generació, adaptada per a les entregues d’últim quilòmetre més exigents.',
    },
    {
      id: 'aether-cargo-drone',
      name: 'Aether Cargo Drone V4',
      category: 'Dron de Càrrega',
      tagline: 'Vol autònom d’emergència per a mostres biomèdiques i recanvis industrials crítics',
      image: '/assets/images/fleet_cargo_drone_1793896737464.jpg',
      specs: {
        capacity: '120 kg de càrrega neta',
        range: '160 km d’abast de vol',
        speed: '140 km/h de creuer',
        power: '8 rotors coaxials de carboni',
      },
      features: [
        'Càpsula estanca refrigerada de grau clínic amb bateria independent.',
        'Navegació satel·lital multiconstel·lació redundada amb sistemes anticol·lisió IA.',
        'Aterratge i lliurament vertical de precisió centimètrica sobre plataformes TW Hub.',
        'Capacitat operativa en condicions meteorològiques de vent de fins a 65 km/h.',
      ],
      description: 'El nostre vector aeri no tripulat connecta terminals marítimes, laboratoris i centres de producció de forma instantània, esquivant qualsevol congestió de trànsit terrestre.',
    },
  ],
  es: [
    {
      id: 'e-tron-hauler',
      name: 'TW E-Tron Hauler X1',
      category: 'Camión Pesado',
      tagline: 'Transporte pesado de cero emisiones para corredores troncales intercontinentales',
      image: '/assets/images/fleet_electric_truck_1793896736442.jpg',
      specs: {
        capacity: '44 Toneladas (33 Palets)',
        range: '820 km (Megawatt Charging)',
        speed: '90 km/h (Autolimitada)',
        power: '750 kW (1.020 CV eléctricos)',
      },
      features: [
        'Cabina aerodinámica de coeficiente Cx 0.22 diseñada con ingeniería de precisión.',
        'Megawatt Charging System (MCS): recarga del 20% al 80% en solo 28 minutos.',
        'Conducción asistida N3 con visión nocturna LIDAR para rutas sin incidencias.',
        'Sensorización dinámica de carga por eje con ajuste neumático automático.',
      ],
      description: 'El buque insignia de la flota terrestre de Trans Worldwide. Diseñado con arquitectura eléctrica de 800V para garantizar máximo rendimiento sin emisiones directas.',
    },
    {
      id: 'cyberlogic-van',
      name: 'CyberLogic Urban Pod',
      category: 'Furgoneta Urbana',
      tagline: 'Movilidad urbana capilar de alta eficiencia para centros históricos y zonas ZBE',
      image: '/assets/images/fleet_urban_van_1793896736916.jpg',
      specs: {
        capacity: '1.800 kg / 12 m³ de volumen',
        range: '380 km urbanos',
        speed: '80 km/h máxima',
        power: '150 kW síncrono permanente',
      },
      features: [
        'Radio de giro ultracompacto para maniobrar en calles estrechas y centros históricos.',
        'Compartimento modular con estanterías robotizadas y refrigeración dual.',
        'Señalización LED de seguridad peatonal y funcionamiento silencioso (< 42 dB).',
        'Puertas correderas automáticas con reconocimiento de proximidad del operador.',
      ],
      description: 'La furgoneta eléctrica que combina diseño corporativo y eficiencia operativa de última generación para las entregas de última milla más exigentes.',
    },
    {
      id: 'aether-cargo-drone',
      name: 'Aether Cargo Drone V4',
      category: 'Dron de Carga',
      tagline: 'Vuelo autónomo de emergencia para muestras biomédicas y repuestos críticos',
      image: '/assets/images/fleet_cargo_drone_1793896737464.jpg',
      specs: {
        capacity: '120 kg de carga neta',
        range: '160 km de alcance de vuelo',
        speed: '140 km/h de crucero',
        power: '8 rotores coaxiales de carbono',
      },
      features: [
        'Cápsula estanca refrigerada de grado clínico con batería independiente.',
        'Navegación satelital redundante con sistemas anticolisión asistidos por IA.',
        'Aterrizaje y entrega vertical de precisión centimétrica en plataformas TW Hub.',
        'Operativa garantizada con vientos de hasta 65 km/h.',
      ],
      description: 'Nuestro vector aéreo no tripulado conecta terminales marítimas, laboratorios y plantas industriales de forma instantánea evitando cualquier congestión vial.',
    },
  ],
  en: [
    {
      id: 'e-tron-hauler',
      name: 'TW E-Tron Hauler X1',
      category: 'Heavy Truck',
      tagline: 'Zero-emission heavy freight for intercontinental trunk corridors',
      image: '/assets/images/fleet_electric_truck_1793896736442.jpg',
      specs: {
        capacity: '44 Tons (33 Pallets)',
        range: '820 km (Megawatt Charging)',
        speed: '90 km/h (Governed)',
        power: '750 kW (1,020 HP Electric)',
      },
      features: [
        'Aerodynamic cab with Cx 0.22 drag coefficient for long-haul range efficiency.',
        'Megawatt Charging System (MCS): 20% to 80% recharge in just 28 minutes.',
        'Level-3 ADAS assisted driving with night-vision LIDAR telemetry.',
        'Dynamic axle weight sensors with automatic pneumatic suspension leveling.',
      ],
      description: 'The flagship of Trans Worldwide road freight. Engineered on an 800V electric architecture to sustain highway performance with zero tailpipe emissions.',
    },
    {
      id: 'cyberlogic-van',
      name: 'CyberLogic Urban Pod',
      category: 'Urban Van',
      tagline: 'High-efficiency capillary urban mobility for low-emission city zones',
      image: '/assets/images/fleet_urban_van_1793896736916.jpg',
      specs: {
        capacity: '1,800 kg / 12 m³ volume',
        range: '380 km urban cycle',
        speed: '80 km/h top speed',
        power: '150 kW permanent synchronous',
      },
      features: [
        'Ultracompact turning radius for tight historic districts and loading bays.',
        'Modular interior bay with automated racking and dual-zone cooling.',
        'Pedestrian LED safety signature and near-silent operation (< 42 dB).',
        'Hands-free automatic sliding doors with operator proximity key.',
      ],
      description: 'Our purpose-built electric urban van combining corporate design discipline with efficiency for demanding metropolitan last-mile operations.',
    },
    {
      id: 'aether-cargo-drone',
      name: 'Aether Cargo Drone V4',
      category: 'Cargo Drone',
      tagline: 'Autonomous rapid-response flight for biomedical samples and critical parts',
      image: '/assets/images/fleet_cargo_drone_1793896737464.jpg',
      specs: {
        capacity: '120 kg net payload',
        range: '160 km flight range',
        speed: '140 km/h cruise',
        power: '8 coaxial carbon rotors',
      },
      features: [
        'Clinical-grade sealed cold-chain capsule with dedicated battery reserve.',
        'Redundant multi-constellation GNSS navigation with AI obstacle avoidance.',
        'Centimeter-accurate vertical landing on automated TW Hub pads.',
        'All-weather rated operations in sustained winds up to 65 km/h.',
      ],
      description: 'Our unmanned aerial vector links maritime terminals, laboratories, and manufacturing facilities instantaneously, bypassing surface congestion.',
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
    badgeTitle: string;
    badgeSub: string;
    modelPrefix: string;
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
    eyebrow1: 'Flota Tecnològica Premium',
    eyebrow2: 'Enginyeria d’Avantguarda',
    title: 'Vehicles dissenyats per a màxima precisió',
    subtitle: 'Una gamma de vehicles elèctrics, aerodinàmics i connectats pensats per establir nous estàndards de velocitat, autonomia i sostenibilitat.',
    badgeTitle: 'ZERO EMISSIONS DIRECTES',
    badgeSub: 'Flota pròpia de nova generació',
    modelPrefix: 'Model',
    labelCapacity: 'Capacitat',
    labelRange: 'Autonomia',
    labelSpeed: 'Velocitat de Creuer',
    labelPower: 'Propulsió Neta',
    viewDetails: 'Veure Detalls',
    reserveVector: 'Reservar Vector',
    modalSub: 'Enginyeria Oficial',
    modalFeaturesTitle: 'Innovacions & Equipament de Sèrie',
    closeBtn: 'Tancar',
    quoteBtn: 'Demanar Cotització',
  },
  es: {
    eyebrow1: 'Flota Tecnológica Premium',
    eyebrow2: 'Ingeniería de Vanguardia',
    title: 'Vehículos diseñados para máxima precisión',
    subtitle: 'Una gama de vehículos eléctricos, aerodinámicos y conectados para establecer nuevos estándares de velocidad, autonomía y sostenibilidad.',
    badgeTitle: 'CERO EMISIONES DIRECTAS',
    badgeSub: 'Flota propia de nueva generación',
    modelPrefix: 'Modelo',
    labelCapacity: 'Capacidad',
    labelRange: 'Autonomía',
    labelSpeed: 'Velocidad de Crucero',
    labelPower: 'Propulsión Neta',
    viewDetails: 'Ver Detalles',
    reserveVector: 'Reservar Vector',
    modalSub: 'Ingeniería Oficial',
    modalFeaturesTitle: 'Innovaciones y Equipamiento de Serie',
    closeBtn: 'Cerrar',
    quoteBtn: 'Solicitar Cotización',
  },
  en: {
    eyebrow1: 'Premium Tech Fleet',
    eyebrow2: 'Precision Engineering',
    title: 'Vehicles built for operational precision',
    subtitle: 'A dedicated lineup of electric, aerodynamic, and connected freight assets setting new benchmarks in range, speed, and sustainability.',
    badgeTitle: 'ZERO DIRECT EMISSIONS',
    badgeSub: 'Next-generation owned fleet',
    modelPrefix: 'Model',
    labelCapacity: 'Capacity',
    labelRange: 'Range',
    labelSpeed: 'Cruise Speed',
    labelPower: 'Powertrain',
    viewDetails: 'View Specs',
    reserveVector: 'Reserve Unit',
    modalSub: 'Official Engineering',
    modalFeaturesTitle: 'Standard Equipment & Telemetry',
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
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-bold tracking-[0.25em] text-[#D9027D] uppercase mb-3">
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

          <div className="text-xs font-mono text-[#0F2942] border-l-2 border-[#D9027D] pl-4 py-1.5 bg-[#E7FAEE] pr-4 rounded-r-lg">
            <span className="font-bold text-[#15803D]">{t.badgeTitle}</span>
            <div className="text-[#2B4C6B] font-sans text-[11px]">{t.badgeSub}</div>
          </div>
        </div>

        {/* 3 Premium Vehicle Cards in Very Light Green */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {fleet.map((vehicle, idx) => (
            <article
              key={vehicle.id}
              className="group relative rounded-2xl border transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl overflow-hidden flex flex-col justify-between bg-[#E7FAEE] border-[#9BE0B8] hover:border-[#D9027D]"
            >
              {/* Vehicle Image Frame */}
              <div className="relative h-64 sm:h-72 overflow-hidden bg-[#CBE6FA]">
                <img
                  src={vehicle.image}
                  alt={vehicle.name}
                  className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-700 ease-out"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#E7FAEE] via-transparent to-black/20" />

                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-white bg-[#0F2942]/85 backdrop-blur-md px-2.5 py-1 rounded">
                    {t.modelPrefix} 0{idx + 1}
                  </span>
                  <span className="text-[10px] font-semibold tracking-wide text-[#0F2942] bg-[#E7FAEE]/95 backdrop-blur-md px-2.5 py-1 rounded border border-[#9BE0B8]">
                    {vehicle.category}
                  </span>
                </div>
              </div>

              {/* Vehicle Body Info */}
              <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between">
                <div>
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
                      className="px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider text-white bg-[#D9027D] hover:bg-[#B80069] transition-colors shadow-md shadow-[#D9027D]/25 cursor-pointer"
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
              <img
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
