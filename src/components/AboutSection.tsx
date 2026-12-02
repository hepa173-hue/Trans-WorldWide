import React from 'react';
import { ShieldCheck, Truck, Leaf, Compass } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Language } from '../types';
import { SafeImage } from './SafeImage';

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
    opsBadge: string;
    opsTitle: string;
    opsSub: string;
    warehouseBadge: string;
    warehouseTitle: string;
    warehouseSub: string;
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
    eyebrow2: 'Empresa i Infraestructura',
    title: 'Compromís operatiu en cada quilòmetre de la cadena logística',
    p1Lead: 'Trans Worldwide',
    p1Rest: 'és un operador de transport i logística multimodal amb base a la Zona Franca de Barcelona. Unim flota pròpia de carretera, acords marítims i aeris consolidats i magatzems regulats sota criteris de qualitat europeus.',
    p2: 'Treballem per a empreses industrials, laboratoris farmacèutics, fabricants tecnològics i cadenes comercials que requereixen puntualitat documental, traçabilitat tèrmica i reducció real d’emissions.',
    hqBadge: 'Seu Central · Barcelona',
    hqTitle: 'Edifici Nexus B · Zona Franca',
    hqSub: 'Direcció operativa, departament de duanes OEA i atenció al client B2B.',
    fleetBadge: 'Flota Pròpia · 880+ Unitats',
    fleetTitle: 'Campa logística i manteniment de tractores',
    fleetSub: 'Tractores pesants Euro VI-E i vehicles elèctrics revisats diàriament en base pròpia.',
    opsBadge: 'Sala de Trànsit · 24/7',
    opsTitle: 'Centre de coordinació i despatx de rutes',
    opsSub: 'Equip de planificació controlant escales portuàries, finestres de descàrrega i incidències.',
    warehouseBadge: 'Magatzem Regulat · Cadena de Fred',
    warehouseTitle: 'Plataforma d’emmagatzematge i picking paletitzat',
    warehouseSub: 'Zones separades de càrrega seca i càmeres calibrades de +2°C a -20°C.',
    stat1Label: 'Superfície Logística',
    stat1Sub: 'Molls de càrrega operatius',
    stat2Label: 'Flota en Servei',
    stat2Unit: 'Vehicles',
    stat2Sub: 'Camions i furgonetes elèctriques',
    stat3Label: 'Traçabilitat',
    stat3Sub: 'Seguiment GPS i registre tèrmic',
    pillarPrefix: 'Pilar',
    values: [
      {
        title: 'Control de Rutes',
        description: 'Planificació directa des de la sala d’operacions amb confirmació horària de càrrega i descàrrega.',
      },
      {
        title: 'Reducció d’Emissions',
        description: 'Renovació progressiva amb furgonetes elèctriques urbanes, biocombustible HVO i consolidació marítima.',
      },
      {
        title: 'Seguretat Documental',
        description: 'Operacions sota certificat OEA, custòdia en trànsit i registre continu de temperatura en càrregues sensibles.',
      },
      {
        title: 'Abast Internacional',
        description: 'Cobertura en més de 140 països gràcies a corresponsals portuaris i aeris consolidats.',
      },
    ],
    trustTitle: 'Certificacions de qualitat, medi ambient i seguretat',
    trustDesc: 'Processos auditats anualment conforme a les normes europees ISO 9001, ISO 14001 i ISO 28000.',
  },
  es: {
    eyebrow1: 'Quiénes Somos',
    eyebrow2: 'Empresa e Infraestructura',
    title: 'Compromiso operativo en cada kilómetro de la cadena logística',
    p1Lead: 'Trans Worldwide',
    p1Rest: 'es un operador de transporte y logística multimodal con sede en la Zona Franca de Barcelona. Unimos flota propia de carretera, líneas marítimas y aéreas y almacenes regulados bajo estándares europeos.',
    p2: 'Trabajamos para empresas industriales, laboratorios farmacéuticos, fabricantes y distribuidores que exigen puntualidad documental, control térmico y reducción efectiva de emisiones.',
    hqBadge: 'Sede Central · Barcelona',
    hqTitle: 'Edificio Nexus B · Zona Franca',
    hqSub: 'Dirección operativa, departamento aduanero OEA y atención comercial B2B.',
    fleetBadge: 'Flota Propia · 880+ Unidades',
    fleetTitle: 'Base logística y flota de largo recorrido',
    fleetSub: 'Tractoras pesadas Euro VI-E y vehículos eléctricos revisados en base propia.',
    opsBadge: 'Sala de Tráfico · 24/7',
    opsTitle: 'Centro de coordinación y despacho de rutas',
    opsSub: 'Equipo de tráfico supervisando escalas portuarias, ventanas de descarga e incidencias.',
    warehouseBadge: 'Almacén Regulado · Cadena de Frío',
    warehouseTitle: 'Plataforma de almacenaje y preparación paletizada',
    warehouseSub: 'Áreas diferenciadas de carga seca y cámaras calibradas de +2°C a -20°C.',
    stat1Label: 'Superficie Logística',
    stat1Sub: 'Muelles de carga operativos',
    stat2Label: 'Flota en Servicio',
    stat2Unit: 'Vehículos',
    stat2Sub: 'Camiones y furgonetas eléctricas',
    stat3Label: 'Trazabilidad',
    stat3Sub: 'Seguimiento GPS y registro térmico',
    pillarPrefix: 'Pilar',
    values: [
      {
        title: 'Control de Rutas',
        description: 'Planificación directa desde nuestra sala de tráfico con confirmación horaria en muelle.',
      },
      {
        title: 'Reducción de Emisiones',
        description: 'Renovación continua con furgonetas eléctricas urbanas, combustible HVO y grupaje marítimo.',
      },
      {
        title: 'Seguridad Documental',
        description: 'Operativa certificada OEA, custodia en tránsito y control continuo de temperatura en cargas críticas.',
      },
      {
        title: 'Alcance Internacional',
        description: 'Cobertura en más de 140 países mediante red consolidada de puertos y aeropuertos.',
      },
    ],
    trustTitle: 'Certificaciones de calidad, medio ambiente y seguridad',
    trustDesc: 'Procesos auditados anualmente conforme a las normas europeas ISO 9001, ISO 14001 e ISO 28000.',
  },
  en: {
    eyebrow1: 'About Us',
    eyebrow2: 'Company & Facilities',
    title: 'Operational reliability across every mile of your supply chain',
    p1Lead: 'Trans Worldwide',
    p1Rest: 'is a multimodal freight forwarder and logistics operator headquartered in Barcelona Zona Franca. We combine an owned European road fleet with scheduled ocean/air capacity and temperature-controlled warehousing.',
    p2: 'We serve industrial manufacturers, pharmaceutical laboratories, and commercial distributors that depend on punctual transit times, compliant customs filings, and verifiable emissions reporting.',
    hqBadge: 'Headquarters · Barcelona',
    hqTitle: 'Nexus B Building · Zona Franca',
    hqSub: 'Executive operations, AEO customs brokerage team, and B2B client support.',
    fleetBadge: 'Owned Fleet · 880+ Units',
    fleetTitle: 'Barcelona truck yard & long-haul fleet',
    fleetSub: 'Euro VI-E heavy tractors and urban electric vans maintained in-house.',
    opsBadge: 'Dispatch Room · 24/7',
    opsTitle: 'Traffic planning & route operations center',
    opsSub: 'Dispatch coordinators tracking port cut-offs, dock appointments, and active transit.',
    warehouseBadge: 'Regulated Depot · Cold Chain',
    warehouseTitle: 'High-bay pallet warehousing & cross-docking',
    warehouseSub: 'Dedicated ambient zones alongside calibrated +2°C to -20°C cold rooms.',
    stat1Label: 'Warehouse Footprint',
    stat1Sub: 'Active loading docks',
    stat2Label: 'Active Fleet',
    stat2Unit: 'Vehicles',
    stat2Sub: 'Heavy trucks & electric vans',
    stat3Label: 'Traceability',
    stat3Sub: 'GPS & calibrated thermal logs',
    pillarPrefix: 'Pillar',
    values: [
      {
        title: 'Route Supervision',
        description: 'Direct coordination from our operations floor with verified loading and unloading appointments.',
      },
      {
        title: 'Verified Decarbonization',
        description: 'Steady transition to electric city delivery vans, renewable HVO diesel, and consolidated sea freight.',
      },
      {
        title: 'Customs & Cargo Security',
        description: 'AEO-authorized customs clearance alongside continuous thermal supervision for sensitive stock.',
      },
      {
        title: 'International Network',
        description: 'Door-to-door logistics spanning 140+ countries through established port and airport partners.',
      },
    ],
    trustTitle: 'Quality, environmental, and supply chain security certifications',
    trustDesc: 'Operations audited annually under European standards ISO 9001, ISO 14001, and ISO 28000.',
  },
};

export const AboutSection: React.FC = () => {
  const { language } = useLanguage();
  const t = ABOUT_COPY[language];
  const icons = [Truck, Leaf, ShieldCheck, Compass];

  return (
    <section id="qui-som" className="py-24 bg-[#CBE6FA] text-[#0F2942] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Narrative Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#D9027D] uppercase mb-3">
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

        {/* Expanded 4-Photo Documentary Infrastructure Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
          <div className="relative rounded-2xl overflow-hidden border border-[#9BE0B8] shadow-md bg-[#0F2942] group">
            <div className="aspect-[16/10] relative overflow-hidden">
              <SafeImage
                src="/assets/images/headquarters_clean.jpg"
                alt={t.hqTitle}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F2942]/90 via-[#0F2942]/20 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white space-y-1">
                <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#E7FAEE]">
                  {t.hqBadge}
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white leading-tight">
                  {t.hqTitle}
                </h3>
                <p className="text-xs text-[#CBE6FA]">{t.hqSub}</p>
              </div>
            </div>
          </div>

          <div className="relative rounded-2xl overflow-hidden border border-[#9BE0B8] shadow-md bg-[#0F2942] group">
            <div className="aspect-[16/10] relative overflow-hidden">
              <SafeImage
                src="/assets/images/ops_center_real.jpg"
                alt={t.opsTitle}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F2942]/90 via-[#0F2942]/20 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white space-y-1">
                <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#E7FAEE]">
                  {t.opsBadge}
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white leading-tight">
                  {t.opsTitle}
                </h3>
                <p className="text-xs text-[#CBE6FA]">{t.opsSub}</p>
              </div>
            </div>
          </div>

          <div className="relative rounded-2xl overflow-hidden border border-[#9BE0B8] shadow-md bg-[#0F2942] group">
            <div className="aspect-[16/10] relative overflow-hidden">
              <SafeImage
                src="/assets/images/fleet_clean.jpg"
                alt={t.fleetTitle}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F2942]/90 via-[#0F2942]/20 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white space-y-1">
                <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#E7FAEE]">
                  {t.fleetBadge}
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white leading-tight">
                  {t.fleetTitle}
                </h3>
                <p className="text-xs text-[#CBE6FA]">{t.fleetSub}</p>
              </div>
            </div>
          </div>

          <div className="relative rounded-2xl overflow-hidden border border-[#9BE0B8] shadow-md bg-[#0F2942] group">
            <div className="aspect-[16/10] relative overflow-hidden">
              <SafeImage
                src="/assets/images/warehouse_cold_real.jpg"
                alt={t.warehouseTitle}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F2942]/90 via-[#0F2942]/20 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white space-y-1">
                <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#E7FAEE]">
                  {t.warehouseBadge}
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white leading-tight">
                  {t.warehouseTitle}
                </h3>
                <p className="text-xs text-[#CBE6FA]">{t.warehouseSub}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Strategic highlights strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-16">
          <div className="p-5 rounded-xl bg-[#E7FAEE] border border-[#9BE0B8] shadow-sm">
            <div className="text-xs text-[#2B4C6B] uppercase tracking-wider font-bold">{t.stat1Label}</div>
            <div className="text-2xl font-bold text-[#0F2942] font-mono mt-1">125.000 <span className="text-xs font-sans text-[#D9027D] font-bold">m²</span></div>
            <p className="text-[11px] text-[#3F5E78] mt-0.5">{t.stat1Sub}</p>
          </div>

          <div className="p-5 rounded-xl bg-[#E7FAEE] border border-[#9BE0B8] shadow-sm">
            <div className="text-xs text-[#2B4C6B] uppercase tracking-wider font-bold">{t.stat2Label}</div>
            <div className="text-2xl font-bold text-[#0F2942] font-mono mt-1">880+ <span className="text-xs font-sans text-[#D9027D] font-bold">{t.stat2Unit}</span></div>
            <p className="text-[11px] text-[#3F5E78] mt-0.5">{t.stat2Sub}</p>
          </div>

          <div className="p-5 rounded-xl bg-[#E7FAEE] border border-[#9BE0B8] shadow-sm">
            <div className="text-xs text-[#2B4C6B] uppercase tracking-wider font-bold">{t.stat3Label}</div>
            <div className="text-2xl font-bold text-[#0F2942] font-mono mt-1">100% <span className="text-xs font-sans text-[#D9027D] font-bold">GPS</span></div>
            <p className="text-[11px] text-[#3F5E78] mt-0.5">{t.stat3Sub}</p>
          </div>
        </div>

        {/* 4 Values Cards in Very Light Green */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.values.map((item, idx) => {
            const Icon = icons[idx];
            return (
              <div
                key={item.title}
                className="bg-[#E7FAEE] rounded-xl p-7 border border-[#9BE0B8] shadow-sm hover:shadow-md hover:border-[#D9027D] transition-all duration-200 group flex flex-col justify-between"
              >
                <div>
                  <div className="w-11 h-11 rounded-lg bg-[#CBE6FA] border border-[#8EC5EC] flex items-center justify-center text-[#D9027D] mb-5 group-hover:bg-[#D9027D] group-hover:text-white transition-colors duration-200">
                    <Icon className="w-5 h-5" />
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
        <div className="mt-14 p-7 bg-[#E7FAEE] rounded-xl border border-[#9BE0B8] shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1">
            <h4 className="text-base font-bold text-[#0F2942]">
              {t.trustTitle}
            </h4>
            <p className="text-xs sm:text-sm text-[#2B4C6B]">
              {t.trustDesc}
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0 text-xs font-mono font-bold text-[#0F2942] uppercase tracking-wider">
            <span>ISO 9001</span>
            <span aria-hidden="true" className="text-[#D9027D]">·</span>
            <span>ISO 14001</span>
            <span aria-hidden="true" className="text-[#D9027D]">·</span>
            <span>ISO 28000</span>
          </div>
        </div>
      </div>
    </section>
  );
};
