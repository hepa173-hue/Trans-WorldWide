import React from 'react';
import { ShieldCheck, Cpu, Leaf, Compass } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Language } from '../types';

const ABOUT_COPY: Record<
  Language,
  {
    eyebrow1: string;
    eyebrow2: string;
    title: string;
    p1Lead: string;
    p1Rest: string;
    p2: string;
    hqBadge: string;
    hqTitle: string;
    hqSub: string;
    fleetBadge: string;
    fleetTitle: string;
    fleetSub: string;
    stat1Label: string;
    stat1Sub: string;
    stat2Label: string;
    stat2Unit: string;
    stat2Sub: string;
    stat3Label: string;
    stat3Sub: string;
    pillarPrefix: string;
    values: { title: string; description: string }[];
    trustTitle: string;
    trustDesc: string;
  }
> = {
  ca: {
    eyebrow1: 'Qui Som',
    eyebrow2: 'Propòsit & Identitat',
    title: 'Redefinim el transport amb enginyeria d’alta gamma',
    p1Lead: 'Trans Worldwide',
    p1Rest: 'és una companyia de transport i logística multimodal d’alta precisió. Inspirant-nos en els estàndards més exigents de l’enginyeria industrial europea, unim flotes modernes, solucions digitals connectades i una infraestructura capil·lar sense emissions.',
    p2: 'La nostra missió és transformar les cadenes de subministrament globals en circuits intel·ligents, silenciosos i sostenibles, garantint la màxima traçabilitat per a les indústries farmacèutica, aeroespacial, tecnològica i de comerç d’alt valor.',
    hqBadge: 'Seu Central · Barcelona Tech Hub',
    hqTitle: "Centre d'Operacions i Intel·ligència Logística",
    hqSub: "Instal·lacions d'avantguarda amb monitoratge de rutes 24/7, despatx de duanes automatitzat i gestió de flotes connectades.",
    fleetBadge: 'Flota Pròpia · E-Tron & Euro VI-E',
    fleetTitle: 'Més de 880 unitats equipades amb aerodinàmica avançada',
    fleetSub: 'Capacitat de càrrega homogènia, sensors telemàtics de pressió de càrrega i estacions de recàrrega ràpida pròpies.',
    stat1Label: 'Superfície Logística',
    stat1Sub: 'Molls de càrrega intel·ligents',
    stat2Label: 'Flota Sostenible',
    stat2Unit: 'Vehicles',
    stat2Sub: 'Pla de transició verda 2030',
    stat3Label: 'Traçabilitat Satèl·lit',
    stat3Sub: "Control d'integritat cada segon",
    pillarPrefix: 'Pilar',
    values: [
      {
        title: 'Precisió Tecnològica',
        description: 'Integrem sistemes predictius d’encaminament dinàmic i sensorització IOT contínua per eliminar retards i optimitzar consums.',
      },
      {
        title: 'Sostenibilitat Real',
        description: 'Liderem la descarbonització logística amb flotes elèctriques pures, vaixells de propulsió híbrida eòlica i biocombustibles.',
      },
      {
        title: 'Seguretat & Fiabilitat',
        description: 'Garantim un nivell de servei (SLA) del 99.85% amb traçabilitat integral de temperatura, humitat i integritat biomètrica.',
      },
      {
        title: 'Visió Global Connectada',
        description: 'Connectem més de 140 països a través de nodes multimodals sincronitzats amb plataformes de dades d’accés obert per als clients.',
      },
    ],
    trustTitle: 'Compromís de neutralitat climàtica i certificacions ISO',
    trustDesc: 'Operacions auditades sota les normes ISO 9001 (Qualitat), ISO 14001 (Gestió Ambiental) i ISO 28000 (Seguretat en la Cadena de Subministrament).',
  },
  es: {
    eyebrow1: 'Quiénes Somos',
    eyebrow2: 'Propósito e Identidad',
    title: 'Redefinimos el transporte con ingeniería de alto nivel',
    p1Lead: 'Trans Worldwide',
    p1Rest: 'es una compañía de transporte y logística multimodal de alta precisión. Inspirados en los estándares más exigentes de la ingeniería industrial europea, unimos flotas modernas, soluciones digitales conectadas e infraestructura sin emisiones.',
    p2: 'Nuestra misión es transformar las cadenas de suministro globales en circuitos inteligentes, silenciosos y sostenibles, garantizando la máxima trazabilidad para los sectores farmacéutico, aeroespacial, tecnológico y de alto valor.',
    hqBadge: 'Sede Central · Barcelona Tech Hub',
    hqTitle: 'Centro de Operaciones e Inteligencia Logística',
    hqSub: 'Instalaciones de vanguardia con monitorización de rutas 24/7, despacho aduanero automatizado y gestión de flotas conectadas.',
    fleetBadge: 'Flota Propia · E-Tron & Euro VI-E',
    fleetTitle: 'Más de 880 unidades equipadas con aerodinámica avanzada',
    fleetSub: 'Capacidad de carga homogénea, sensores telemáticos de presión y estaciones propias de recarga ultrarrápida.',
    stat1Label: 'Superficie Logística',
    stat1Sub: 'Muelles de carga inteligentes',
    stat2Label: 'Flota Sostenible',
    stat2Unit: 'Vehículos',
    stat2Sub: 'Plan de transición verde 2030',
    stat3Label: 'Trazabilidad Satelital',
    stat3Sub: 'Control de integridad por segundo',
    pillarPrefix: 'Pilar',
    values: [
      {
        title: 'Precisión Tecnológica',
        description: 'Integramos sistemas predictivos de enrutamiento dinámico y sensorización IOT continua para eliminar retrasos y optimizar consumos.',
      },
      {
        title: 'Sostenibilidad Real',
        description: 'Lideramos la descarbonización logística con flotas eléctricas puras, buques híbridos eólicos y biocombustibles certificados.',
      },
      {
        title: 'Seguridad y Fiabilidad',
        description: 'Garantizamos un nivel de servicio (SLA) del 99.85% con trazabilidad integral de temperatura, humedad y sellado biométrico.',
      },
      {
        title: 'Visión Global Conectada',
        description: 'Conectamos más de 140 países mediante nodos multimodales sincronizados con plataformas de datos abiertas para clientes.',
      },
    ],
    trustTitle: 'Compromiso de neutralidad climática y certificaciones ISO',
    trustDesc: 'Operaciones auditadas bajo las normas ISO 9001 (Calidad), ISO 14001 (Gestión Ambiental) e ISO 28000 (Seguridad en la Cadena de Suministro).',
  },
  en: {
    eyebrow1: 'About Us',
    eyebrow2: 'Purpose & Identity',
    title: 'Redefining freight with high-precision engineering',
    p1Lead: 'Trans Worldwide',
    p1Rest: 'is a high-precision multimodal transport and logistics operator. Built upon rigorous industrial engineering standards, we unite next-generation fleets, connected telemetry software, and zero-emission corridor infrastructure.',
    p2: 'Our mission is to transform global supply chains into intelligent, quiet, and sustainable corridors, ensuring uninterrupted cold-chain and security traceability for pharmaceutical, aerospace, and high-tech industries.',
    hqBadge: 'Headquarters · Barcelona Tech Hub',
    hqTitle: 'Operations & Logistics Intelligence Center',
    hqSub: 'State-of-the-art command facility featuring 24/7 corridor telemetry, automated customs clearance, and connected fleet dispatch.',
    fleetBadge: 'Owned Fleet · E-Tron & Euro VI-E',
    fleetTitle: 'Over 880 units equipped with advanced aerodynamics',
    fleetSub: 'Standardized cargo bays, dynamic load-balance telemetry sensors, and proprietary fast-charging corridors.',
    stat1Label: 'Logistics Footprint',
    stat1Sub: 'Smart automated loading bays',
    stat2Label: 'Clean Fleet',
    stat2Unit: 'Vehicles',
    stat2Sub: '2030 green transition plan',
    stat3Label: 'Satellite Traceability',
    stat3Sub: 'Second-by-second cargo audit',
    pillarPrefix: 'Pillar',
    values: [
      {
        title: 'Technological Precision',
        description: 'Predictive dynamic routing and continuous IoT telemetry eliminate bottlenecks and minimize energy overhead.',
      },
      {
        title: 'Verified Sustainability',
        description: 'Driving freight decarbonization with all-electric trucks, wind-assisted ocean vessels, and certified e-fuels.',
      },
      {
        title: 'Security & Reliability',
        description: 'We uphold a 99.85% SLA backed by continuous temperature, humidity, and biometric seal monitoring.',
      },
      {
        title: 'Connected Global Reach',
        description: 'Linking over 140 countries through synchronized multimodal hubs with open telemetry APIs for enterprise clients.',
      },
    ],
    trustTitle: 'Climate neutrality commitment & ISO certifications',
    trustDesc: 'Operations independently audited under ISO 9001 (Quality), ISO 14001 (Environmental Management), and ISO 28000 (Supply Chain Security).',
  },
};

export const AboutSection: React.FC = () => {
  const { language } = useLanguage();
  const t = ABOUT_COPY[language];
  const icons = [Cpu, Leaf, ShieldCheck, Compass];

  return (
    <section id="qui-som" className="py-24 bg-[#CBE6FA] text-[#0F2942] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Narrative Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 text-xs font-bold tracking-[0.25em] text-[#D9027D] uppercase mb-3">
              <span>{t.eyebrow1}</span>
              <span aria-hidden="true">·</span>
              <span>{t.eyebrow2}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0F2942] leading-tight text-balance">
              {t.title}
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-4 text-base sm:text-lg text-[#1E3A5F] leading-relaxed bg-[#E7FAEE] p-6 sm:p-8 rounded-2xl border border-[#9BE0B8] shadow-sm">
            <p>
              <strong className="text-[#0F2942] font-bold">{t.p1Lead}</strong> {t.p1Rest}
            </p>
            <p>{t.p2}</p>
          </div>
        </div>

        {/* Corporate Facilities & Fleet Visual Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20">
          <div className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-[#9BE0B8] shadow-lg bg-[#0F2942] group">
            <div className="aspect-[4/5] sm:aspect-[3/4] lg:h-full relative overflow-hidden">
              <img
                src="/assets/images/headquarters_clean.jpg"
                alt={t.hqTitle}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F2942]/95 via-[#0F2942]/30 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
                <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#E7FAEE] bg-[#D9027D] px-2.5 py-1 rounded inline-block">
                  {t.hqBadge}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-white leading-tight">
                  {t.hqTitle}
                </h3>
                <p className="text-xs text-[#CBE6FA] line-clamp-2">
                  {t.hqSub}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between gap-8">
            <div className="relative rounded-2xl overflow-hidden border border-[#9BE0B8] shadow-lg bg-[#0F2942] group">
              <div className="aspect-[16/9] relative overflow-hidden">
                <img
                  src="/assets/images/fleet_clean.jpg"
                  alt={t.fleetTitle}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F2942]/95 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white space-y-1.5">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-white bg-[#D9027D] px-2.5 py-1 rounded inline-block">
                    {t.fleetBadge}
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-white">
                    {t.fleetTitle}
                  </h3>
                  <p className="text-xs text-[#CBE6FA]">
                    {t.fleetSub}
                  </p>
                </div>
              </div>
            </div>

            {/* Strategic highlights strip in Very Light Green */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-[#E7FAEE] border border-[#9BE0B8] shadow-sm">
                <div className="text-xs text-[#2B4C6B] uppercase tracking-wider font-bold">{t.stat1Label}</div>
                <div className="text-2xl font-bold text-[#0F2942] font-mono mt-1">125.000 <span className="text-xs font-sans text-[#D9027D] font-bold">m²</span></div>
                <p className="text-[11px] text-[#3F5E78] mt-0.5">{t.stat1Sub}</p>
              </div>

              <div className="p-4 rounded-xl bg-[#E7FAEE] border border-[#9BE0B8] shadow-sm">
                <div className="text-xs text-[#2B4C6B] uppercase tracking-wider font-bold">{t.stat2Label}</div>
                <div className="text-2xl font-bold text-[#0F2942] font-mono mt-1">880+ <span className="text-xs font-sans text-[#D9027D] font-bold">{t.stat2Unit}</span></div>
                <p className="text-[11px] text-[#3F5E78] mt-0.5">{t.stat2Sub}</p>
              </div>

              <div className="p-4 rounded-xl bg-[#E7FAEE] border border-[#9BE0B8] shadow-sm col-span-2 sm:col-span-1">
                <div className="text-xs text-[#2B4C6B] uppercase tracking-wider font-bold">{t.stat3Label}</div>
                <div className="text-2xl font-bold text-[#0F2942] font-mono mt-1">100% <span className="text-xs font-sans text-[#D9027D] font-bold">IOT</span></div>
                <p className="text-[11px] text-[#3F5E78] mt-0.5">{t.stat3Sub}</p>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Values Cards in Very Light Green */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.values.map((item, idx) => {
            const Icon = icons[idx];
            return (
              <div
                key={item.title}
                className="bg-[#E7FAEE] rounded-xl p-7 border border-[#9BE0B8] shadow-sm hover:shadow-lg hover:border-[#D9027D] transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-lg bg-[#CBE6FA] border border-[#8EC5EC] flex items-center justify-center text-[#D9027D] mb-6 group-hover:bg-[#D9027D] group-hover:text-white transition-colors duration-200">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="text-xs font-mono text-[#D9027D] font-bold mb-1">{t.pillarPrefix} 0{idx + 1}</div>
                  <h3 className="text-lg font-bold text-[#0F2942] mb-2">{item.title}</h3>
                  <p className="text-sm text-[#2B4C6B] leading-relaxed">{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Corporate Trust Strip */}
        <div className="mt-16 p-8 bg-[#E7FAEE] rounded-xl border border-[#9BE0B8] shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1">
            <h4 className="text-base font-bold text-[#0F2942]">
              {t.trustTitle}
            </h4>
            <p className="text-xs sm:text-sm text-[#2B4C6B]">
              {t.trustDesc}
            </p>
          </div>
          <div className="flex items-center gap-4 shrink-0 text-xs font-bold text-[#0F2942] uppercase tracking-wider">
            <span className="px-3 py-1.5 rounded bg-[#CBE6FA] border border-[#8EC5EC]">ISO 9001</span>
            <span className="px-3 py-1.5 rounded bg-[#CBE6FA] border border-[#8EC5EC]">ISO 14001</span>
            <span className="px-3 py-1.5 rounded bg-[#CBE6FA] border border-[#8EC5EC]">ISO 28000</span>
          </div>
        </div>
      </div>
    </section>
  );
};
