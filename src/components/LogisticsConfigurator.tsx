import React, { useState } from 'react';
import { Sliders, Zap, ShieldCheck, Thermometer, Clock, ArrowRight, Check, Box } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Language } from '../types';

interface LogisticsConfiguratorProps {
  onOpenQuoteWithDetails: (configSummary: string) => void;
  isLightMode?: boolean;
}

const CONFIG_COPY: Record<
  Language,
  {
    eyebrow1: string;
    eyebrow2: string;
    title: string;
    subtitle: string;
    step1: string;
    services: { id: 'internacional' | 'nacional' | 'ultima_milla'; label: string; sub: string }[];
    step2: string;
    speedStandard: string;
    speedExpress: string;
    step3: string;
    cargos: { id: 'general' | 'refrigerada' | 'fragil'; label: string; desc: string }[];
    step4: string;
    step5Title: string;
    step5Desc: string;
    previewTitle: string;
    previewBadge: string;
    labelVector: string;
    labelWindow: string;
    labelCargo: string;
    labelWeight: string;
    labelTelemetry: string;
    telemetryActive: string;
    telemetryBasic: string;
    labelEmissions: string;
    estLabel: string;
    estNote: string;
    cta: string;
    hours: {
      intlExpress: string;
      intlStd: string;
      natExpress: string;
      natStd: string;
      lastExpress: string;
      lastStd: string;
    };
  }
> = {
  ca: {
    eyebrow1: 'Calculadora de Servei',
    eyebrow2: 'Tarifa Orientativa',
    title: 'Configura la teva tramesa',
    subtitle: 'Selecciona la modalitat de transport, el termini d’entrega, les condicions de la càrrega i el pes per obtenir una estimació immediata.',
    step1: '1. Modalitat de Transport',
    services: [
      { id: 'internacional', label: 'Internacional', sub: 'Marítim FCL/LCL i aeri' },
      { id: 'nacional', label: 'Nacional', sub: 'Camions troncals 24h' },
      { id: 'ultima_milla', label: 'Distribució Urbana', sub: 'Furgonetes elèctriques ZBE' },
    ],
    step2: '2. Termini d’Entrega',
    speedStandard: 'Estàndard',
    speedExpress: 'Urgent / Exprés',
    step3: '3. Tipologia de Mercaderia',
    cargos: [
      { id: 'general', label: 'General / Palets', desc: 'Càrrega seca estàndard' },
      { id: 'refrigerada', label: 'Refrigerada / Farma', desc: 'Control tèrmic -20°C a +15°C' },
      { id: 'fragil', label: 'Fràgil / Delicada', desc: 'Subjecció i amortiment especial' },
    ],
    step4: '4. Pes Brut Estimat (kg)',
    step5Title: 'Seguiment GPS i Registre Tèrmic Avançat',
    step5Desc: 'Inclou alertes de temperatura, ubicació contínua i comprovant digital d’entrega signat.',
    previewTitle: 'Resum del Servei',
    previewBadge: 'Càlcul orientatiu',
    labelVector: 'Servei',
    labelWindow: 'Termini Estimat',
    labelCargo: 'Tipus de Càrrega',
    labelWeight: 'Pes Total',
    labelTelemetry: 'Control i Seguiment',
    telemetryActive: 'GPS + Registre Tèrmic',
    telemetryBasic: 'Seguiment Estàndard',
    labelEmissions: 'Reducció d’Emissions',
    estLabel: 'Import Estimat Sense IVA',
    estNote: 'Tarifa orientativa subjecta a cubicatge real, codis postals exactes i tràmits duaners.',
    cta: 'Sol·licitar Pressupost Formal',
    hours: {
      intlExpress: '48 - 72 h',
      intlStd: '5 - 10 dies',
      natExpress: '< 12 h (Nocturn)',
      natStd: '24 h laborables',
      lastExpress: '1 - 2 h',
      lastStd: 'Franja matí / tarda',
    },
  },
  es: {
    eyebrow1: 'Calculadora de Servicio',
    eyebrow2: 'Tarifa Orientativa',
    title: 'Configura tu envío',
    subtitle: 'Selecciona la modalidad de transporte, el plazo de entrega, las condiciones de la mercancía y el peso para obtener una estimación inmediata.',
    step1: '1. Modalidad de Transporte',
    services: [
      { id: 'internacional', label: 'Internacional', sub: 'Marítimo FCL/LCL y aéreo' },
      { id: 'nacional', label: 'Nacional', sub: 'Camiones troncales 24h' },
      { id: 'ultima_milla', label: 'Distribución Urbana', sub: 'Furgonetas eléctricas ZBE' },
    ],
    step2: '2. Plazo de Entrega',
    speedStandard: 'Estándar',
    speedExpress: 'Urgente / Exprés',
    step3: '3. Tipología de Mercancía',
    cargos: [
      { id: 'general', label: 'General / Palés', desc: 'Carga seca estándar' },
      { id: 'refrigerada', label: 'Refrigerada / Farma', desc: 'Control térmico -20°C a +15°C' },
      { id: 'fragil', label: 'Frágil / Delicada', desc: 'Sujeción y amortiguación especial' },
    ],
    step4: '4. Peso Bruto Estimado (kg)',
    step5Title: 'Seguimiento GPS y Registro Térmico Avanzado',
    step5Desc: 'Incluye alertas de temperatura, localización continua y albarán digital firmado en descarga.',
    previewTitle: 'Resumen del Servicio',
    previewBadge: 'Cálculo orientativo',
    labelVector: 'Servicio',
    labelWindow: 'Plazo Estimado',
    labelCargo: 'Tipo de Carga',
    labelWeight: 'Peso Total',
    labelTelemetry: 'Control y Seguimiento',
    telemetryActive: 'GPS + Registro Térmico',
    telemetryBasic: 'Seguimiento Estándar',
    labelEmissions: 'Reducción de Emisiones',
    estLabel: 'Importe Estimado Sin IVA',
    estNote: 'Tarifa orientativa sujeta a cubicaje real, códigos postales exactos y despacho aduanero.',
    cta: 'Solicitar Presupuesto Formal',
    hours: {
      intlExpress: '48 - 72 h',
      intlStd: '5 - 10 días',
      natExpress: '< 12 h (Nocturno)',
      natStd: '24 h laborables',
      lastExpress: '1 - 2 h',
      lastStd: 'Franja mañana / tarde',
    },
  },
  en: {
    eyebrow1: 'Freight Rate Calculator',
    eyebrow2: 'Indicative Estimate',
    title: 'Configure your shipment',
    subtitle: 'Select transport mode, transit priority, cargo handling requirements, and weight to calculate an immediate rate estimate.',
    step1: '1. Transport Mode',
    services: [
      { id: 'internacional', label: 'International', sub: 'Ocean FCL/LCL & air freight' },
      { id: 'nacional', label: 'National', sub: '24h mainland linehaul' },
      { id: 'ultima_milla', label: 'Urban Delivery', sub: 'Electric LEZ delivery vans' },
    ],
    step2: '2. Transit Priority',
    speedStandard: 'Standard',
    speedExpress: 'Priority Express',
    step3: '3. Cargo Classification',
    cargos: [
      { id: 'general', label: 'General / Palletized', desc: 'Standard dry freight' },
      { id: 'refrigerada', label: 'Cold-Chain / Pharma', desc: 'Controlled -20°C to +15°C' },
      { id: 'fragil', label: 'Fragile / Delicate', desc: 'Reinforced air-ride bracing' },
    ],
    step4: '4. Estimated Gross Weight (kg)',
    step5Title: 'GPS Tracking & Thermal Compliance Log',
    step5Desc: 'Includes setpoint excursion alerts, live route updates, and electronic proof of delivery.',
    previewTitle: 'Shipment Summary',
    previewBadge: 'Indicative quote',
    labelVector: 'Service',
    labelWindow: 'Transit Window',
    labelCargo: 'Cargo Type',
    labelWeight: 'Total Weight',
    labelTelemetry: 'Tracking & Telemetry',
    telemetryActive: 'GPS + Thermal Logging',
    telemetryBasic: 'Standard Tracking',
    labelEmissions: 'Emissions Reduction',
    estLabel: 'Estimated Net Rate (Excl. VAT)',
    estNote: 'Indicative estimate subject to exact pallet dimensions, postal codes, and customs duties.',
    cta: 'Request Formal Quote',
    hours: {
      intlExpress: '48 - 72 hrs',
      intlStd: '5 - 10 days',
      natExpress: '< 12 hrs (Overnight)',
      natStd: '24 business hrs',
      lastExpress: '1 - 2 hrs',
      lastStd: 'AM / PM slot',
    },
  },
};

export const LogisticsConfigurator: React.FC<LogisticsConfiguratorProps> = ({
  onOpenQuoteWithDetails,
}) => {
  const { language } = useLanguage();
  const [serviceType, setServiceType] = useState<'internacional' | 'nacional' | 'ultima_milla'>('internacional');
  const [deliverySpeed, setDeliverySpeed] = useState<'standard' | 'expres'>('expres');
  const [cargoType, setCargoType] = useState<'general' | 'refrigerada' | 'fragil'>('refrigerada');
  const [advancedTracking, setAdvancedTracking] = useState<boolean>(true);
  const [weightKg, setWeightKg] = useState<number>(2400);

  const t = CONFIG_COPY[language];

  const baseCost = serviceType === 'internacional' ? 1450 : serviceType === 'nacional' ? 580 : 160;
  const speedMultiplier = deliverySpeed === 'expres' ? 1.45 : 1.0;
  const cargoMultiplier = cargoType === 'refrigerada' ? 1.35 : cargoType === 'fragil' ? 1.25 : 1.0;
  const trackingAddon = advancedTracking ? 45 : 0;
  const weightFactor = (weightKg / 1000) * (serviceType === 'internacional' ? 110 : 65);

  const totalEstimate = Math.round((baseCost * speedMultiplier * cargoMultiplier) + trackingAddon + weightFactor);
  const estimatedHours = serviceType === 'internacional'
    ? (deliverySpeed === 'expres' ? t.hours.intlExpress : t.hours.intlStd)
    : serviceType === 'nacional'
    ? (deliverySpeed === 'expres' ? t.hours.natExpress : t.hours.natStd)
    : (deliverySpeed === 'expres' ? t.hours.lastExpress : t.hours.lastStd);

  const co2Reduction = serviceType === 'internacional' ? '32%' : serviceType === 'nacional' ? '48%' : '100%';

  const activeServiceLabel = t.services.find((s) => s.id === serviceType)?.label || serviceType;
  const activeCargoLabel = t.cargos.find((c) => c.id === cargoType)?.label || cargoType;

  const handleRequestQuote = () => {
    const mappedService =
      serviceType === 'internacional'
        ? language === 'en' ? 'International Freight' : language === 'es' ? 'Transporte Internacional' : 'Transport Internacional'
        : serviceType === 'nacional'
        ? language === 'en' ? 'National Distribution' : language === 'es' ? 'Distribución Nacional' : 'Distribució Nacional'
        : language === 'en' ? 'Urban Distribution' : language === 'es' ? 'Distribución Urbana' : 'Distribució Urbana';
    onOpenQuoteWithDetails(mappedService);
  };

  const cargoIcons = {
    general: Box,
    refrigerada: Thermometer,
    fragil: ShieldCheck,
  };

  return (
    <section className="py-20 relative overflow-hidden transition-colors duration-300 bg-[#DCF7E6] text-[#0F2942] border-y border-[#9BE0B8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#D9027D] uppercase mb-3">
            <Sliders className="w-4 h-4" />
            <span>{t.eyebrow1}</span>
            <span aria-hidden="true">·</span>
            <span>{t.eyebrow2}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-balance text-[#0F2942]">
            {t.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#2B4C6B]">
            {t.subtitle}
          </p>
        </div>

        {/* 2-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls Column in Pastel Blue */}
          <div className="lg:col-span-7 rounded-2xl p-6 sm:p-8 border shadow-lg bg-[#CBE6FA] border-[#8EC5EC] space-y-7">
            {/* Step 1: Service Type */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0F2942] mb-3">
                {t.step1}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {t.services.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setServiceType(s.id)}
                    className={`p-4 rounded-xl border text-left transition-all cursor-pointer relative overflow-hidden ${
                      serviceType === s.id
                        ? 'border-[#D9027D] bg-[#E7FAEE] ring-2 ring-[#D9027D] shadow-sm'
                        : 'border-[#9BE0B8] hover:border-[#D9027D] bg-[#E7FAEE]/75'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-sm text-[#0F2942]">{s.label}</span>
                      {serviceType === s.id && (
                        <div className="w-5 h-5 rounded-full bg-[#D9027D] text-white flex items-center justify-center">
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </div>
                      )}
                    </div>
                    <span className="text-[11px] block leading-tight text-[#2B4C6B]">
                      {s.sub}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Delivery Speed Toggle */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0F2942] mb-3">
                {t.step2}
              </label>
              <div className="grid grid-cols-2 gap-3 p-1.5 rounded-xl border bg-[#E7FAEE] border-[#9BE0B8]">
                <button
                  type="button"
                  onClick={() => setDeliverySpeed('standard')}
                  className={`py-3 px-4 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center gap-2 ${
                    deliverySpeed === 'standard'
                      ? 'bg-[#D9027D] text-white shadow-sm'
                      : 'text-[#0F2942] hover:bg-[#CBE6FA]/50'
                  }`}
                >
                  <Clock className="w-4 h-4" />
                  <span>{t.speedStandard}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDeliverySpeed('expres')}
                  className={`py-3 px-4 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center gap-2 ${
                    deliverySpeed === 'expres'
                      ? 'bg-[#D9027D] text-white shadow-sm'
                      : 'text-[#0F2942] hover:bg-[#CBE6FA]/50'
                  }`}
                >
                  <Zap className="w-4 h-4" />
                  <span>{t.speedExpress}</span>
                </button>
              </div>
            </div>

            {/* Step 3: Cargo Type Selector */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0F2942] mb-3">
                {t.step3}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {t.cargos.map((c) => {
                  const Icon = cargoIcons[c.id];
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setCargoType(c.id)}
                      className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer ${
                        cargoType === c.id
                          ? 'border-[#D9027D] bg-[#E7FAEE] ring-2 ring-[#D9027D] shadow-sm'
                          : 'border-[#9BE0B8] hover:border-[#D9027D] bg-[#E7FAEE]/75'
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <Icon className="w-4 h-4 text-[#D9027D]" />
                        <span className="text-xs font-bold text-[#0F2942]">{c.label}</span>
                      </div>
                      <span className="text-[10px] block text-[#2B4C6B]">
                        {c.desc}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Weight Slider */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold uppercase tracking-wider text-[#0F2942]">
                  {t.step4}
                </label>
                <span className="font-mono text-sm font-bold text-[#D9027D]">
                  {weightKg.toLocaleString()} kg
                </span>
              </div>
              <input
                type="range"
                min="100"
                max="25000"
                step="100"
                value={weightKg}
                onChange={(e) => setWeightKg(Number(e.target.value))}
                className="w-full h-2 bg-[#E7FAEE] rounded-lg appearance-none cursor-pointer accent-[#D9027D]"
              />
              <div className="flex justify-between text-[10px] font-mono mt-1 text-[#2B4C6B]">
                <span>100 kg</span>
                <span>10.000 kg</span>
                <span>25.000 kg</span>
              </div>
            </div>

            {/* Step 5: Advanced Tracking Toggle */}
            <div className="flex items-center justify-between p-4 rounded-xl border bg-[#E7FAEE] border-[#9BE0B8]">
              <div className="space-y-0.5 pr-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0F2942]">
                  <ShieldCheck className="w-4 h-4 text-[#D9027D]" />
                  <span>{t.step5Title}</span>
                </div>
                <p className="text-xs text-[#2B4C6B]">
                  {t.step5Desc}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setAdvancedTracking(!advancedTracking)}
                className={`w-14 h-8 rounded-full p-1 transition-colors duration-200 cursor-pointer relative shrink-0 ${
                  advancedTracking ? 'bg-[#D9027D]' : 'bg-[#8EC5EC]'
                }`}
                aria-label="Toggle advanced tracking"
              >
                <div
                  className={`w-6 h-6 rounded-full bg-white shadow transform transition-transform duration-200 ${
                    advancedTracking ? 'translate-x-6' : 'translate-x-0'
                  } flex items-center justify-center`}
                >
                  <div className={`w-2 h-2 rounded-full ${advancedTracking ? 'bg-[#D9027D]' : 'bg-slate-400'}`} />
                </div>
              </button>
            </div>
          </div>

          {/* Right Column: Summary Card in Very Light Green */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl p-6 sm:p-7 border shadow-lg relative overflow-hidden bg-[#E7FAEE] border-[#9BE0B8]">
              <div className="flex items-center justify-between pb-4 border-b border-[#9BE0B8] mb-5">
                <span className="text-xs uppercase tracking-wider font-mono text-[#0F2942] font-bold">
                  {t.previewTitle}
                </span>
                <span className="text-xs font-mono font-semibold text-[#15803D]">
                  {t.previewBadge}
                </span>
              </div>

              <div className="space-y-3.5 text-xs">
                <div className="flex justify-between items-center py-1.5 border-b border-[#9BE0B8]/60">
                  <span className="text-[#2B4C6B]">{t.labelVector}</span>
                  <span className="font-bold uppercase tracking-wider text-[#D9027D]">
                    {activeServiceLabel}
                  </span>
                </div>

                <div className="flex justify-between items-center py-1.5 border-b border-[#9BE0B8]/60">
                  <span className="text-[#2B4C6B]">{t.labelWindow}</span>
                  <span className="font-mono font-bold text-[#0F2942]">{estimatedHours}</span>
                </div>

                <div className="flex justify-between items-center py-1.5 border-b border-[#9BE0B8]/60">
                  <span className="text-[#2B4C6B]">{t.labelCargo}</span>
                  <span className="font-bold uppercase text-[#0F2942]">{activeCargoLabel}</span>
                </div>

                <div className="flex justify-between items-center py-1.5 border-b border-[#9BE0B8]/60">
                  <span className="text-[#2B4C6B]">{t.labelWeight}</span>
                  <span className="font-mono font-bold text-[#0F2942]">{weightKg.toLocaleString()} kg</span>
                </div>

                <div className="flex justify-between items-center py-1.5 border-b border-[#9BE0B8]/60">
                  <span className="text-[#2B4C6B]">{t.labelTelemetry}</span>
                  <span className={`font-bold ${advancedTracking ? 'text-[#15803D]' : 'text-[#3F5E78]'}`}>
                    {advancedTracking ? t.telemetryActive : t.telemetryBasic}
                  </span>
                </div>

                <div className="flex justify-between items-center py-1.5">
                  <span className="text-[#2B4C6B]">{t.labelEmissions}</span>
                  <span className="font-mono font-bold text-[#15803D]">-{co2Reduction} CO₂</span>
                </div>
              </div>

              {/* Strong Magenta Primary CTA */}
              <div className="mt-8 pt-6 border-t border-[#9BE0B8] space-y-4">
                <div>
                  <span className="text-[11px] uppercase tracking-wider block text-[#2B4C6B] font-semibold">
                    {t.estLabel}
                  </span>
                  <div className="text-3xl sm:text-4xl font-bold font-mono text-[#0F2942] tabular-nums mt-1">
                    ~{totalEstimate.toLocaleString()} <span className="text-base font-sans text-[#D9027D] font-bold">€</span>
                  </div>
                  <p className="text-[11px] mt-1 text-[#3F5E78]">
                    {t.estNote}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleRequestQuote}
                  className="w-full group inline-flex items-center justify-center gap-3 px-6 py-4 text-xs font-bold uppercase tracking-wider text-white bg-[#D9027D] hover:bg-[#B80069] rounded-xl transition-colors duration-200 shadow-lg shadow-[#D9027D]/25 active:scale-[0.98] cursor-pointer"
                >
                  <span>{t.cta}</span>
                  <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
