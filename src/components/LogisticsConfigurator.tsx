import React, { useState } from 'react';
import { Sliders, Zap, ShieldCheck, Thermometer, Clock, ArrowRight, Check, Sparkles, Box } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Language } from '../types';

interface LogisticsConfiguratorProps {
  onOpenQuoteWithDetails: (configSummary: string) => void;
  isLightMode?: boolean;
}

const CONFIG_COPY: Record<
  Language,
  {
    eyebrow: string;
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
    eyebrow: 'Configurador Dinàmic de Servei',
    title: 'Personalitza la teva solució de transport',
    subtitle: 'Ajusta en temps real les variables de la teva cadena logística: tipus de vector, règim de temps, control tèrmic i telemetria satel·lital.',
    step1: '1. Tipologia de Vector Logístic',
    services: [
      { id: 'internacional', label: 'Internacional', sub: 'Multimodal aeri & marítim' },
      { id: 'nacional', label: 'Nacional', sub: 'Corredor elèctric peninsular' },
      { id: 'ultima_milla', label: 'Última Milla', sub: 'Micro-hubs & pods urbans' },
    ],
    step2: '2. Règim de Velocitat de Lliurament',
    speedStandard: 'Estàndard Eco',
    speedExpress: 'Exprés Prioritari',
    step3: '3. Tipologia de Càrrega i Requisits Especials',
    cargos: [
      { id: 'general', label: 'General / Industrial', desc: 'Paletitzat estàndard' },
      { id: 'refrigerada', label: 'Refrigerada / Farmàcia', desc: 'IOT -20°C a +15°C' },
      { id: 'fragil', label: 'Fràgil / Alt Valor', desc: 'Amortiment cinètic' },
    ],
    step4: '4. Pes de la Càrrega (kg)',
    step5Title: 'Seguiment Avançat Satel·lital & IOT',
    step5Desc: 'Monitoratge per segon de vibracions, temperatura, humitat i obertura biomètrica de portes.',
    previewTitle: 'Vista Prèvia · Servei Configurat',
    labelVector: 'Vector Principal',
    labelWindow: 'Finestra d’Entrega',
    labelCargo: 'Modalitat de Càrrega',
    labelWeight: 'Massa Total',
    labelTelemetry: 'Telemetria IOT',
    telemetryActive: 'Activa (Canal 24/7)',
    telemetryBasic: 'Bàsica',
    labelEmissions: 'Emissions Evitades',
    estLabel: 'Tarifa Estimada Personalitzada',
    estNote: 'Preu orientatiu sense IVA subjecte a auditoria dimensional i inspecció duanera.',
    cta: 'Sol·licitar Cotització Personalitzada',
    hours: {
      intlExpress: '48 - 72 h',
      intlStd: '5 - 7 dies',
      natExpress: '< 12 h (Nocturn)',
      natStd: '24 h',
      lastExpress: '45 - 60 min',
      lastStd: '2 - 3 h',
    },
  },
  es: {
    eyebrow: 'Configurador Dinámico de Servicio',
    title: 'Personaliza tu solución de transporte',
    subtitle: 'Ajusta en tiempo real las variables de tu cadena logística: tipo de vector, régimen horario, control térmico y telemetría satelital.',
    step1: '1. Tipología de Vector Logístico',
    services: [
      { id: 'internacional', label: 'Internacional', sub: 'Multimodal aéreo & marítimo' },
      { id: 'nacional', label: 'Nacional', sub: 'Corredor eléctrico peninsular' },
      { id: 'ultima_milla', label: 'Última Milla', sub: 'Micro-hubs & pods urbanos' },
    ],
    step2: '2. Régimen de Velocidad de Entrega',
    speedStandard: 'Estándar Eco',
    speedExpress: 'Exprés Prioritario',
    step3: '3. Tipología de Carga y Requisitos Especiales',
    cargos: [
      { id: 'general', label: 'General / Industrial', desc: 'Paletizado estándar' },
      { id: 'refrigerada', label: 'Refrigerada / Farmacia', desc: 'IOT -20°C a +15°C' },
      { id: 'fragil', label: 'Frágil / Alto Valor', desc: 'Amortiguación cinética' },
    ],
    step4: '4. Peso de la Carga (kg)',
    step5Title: 'Seguimiento Avanzado Satelital & IOT',
    step5Desc: 'Monitorización por segundo de vibraciones, temperatura, humedad y apertura biométrica de puertas.',
    previewTitle: 'Vista Previa · Servicio Configurado',
    labelVector: 'Vector Principal',
    labelWindow: 'Ventana de Entrega',
    labelCargo: 'Modalidad de Carga',
    labelWeight: 'Masa Total',
    labelTelemetry: 'Telemetría IOT',
    telemetryActive: 'Activa (Canal 24/7)',
    telemetryBasic: 'Básica',
    labelEmissions: 'Emisiones Evitadas',
    estLabel: 'Tarifa Estimada Personalizada',
    estNote: 'Precio orientativo sin IVA sujeto a auditoría dimensional e inspección aduanera.',
    cta: 'Solicitar Cotización Personalizada',
    hours: {
      intlExpress: '48 - 72 h',
      intlStd: '5 - 7 días',
      natExpress: '< 12 h (Nocturno)',
      natStd: '24 h',
      lastExpress: '45 - 60 min',
      lastStd: '2 - 3 h',
    },
  },
  en: {
    eyebrow: 'Dynamic Service Configurator',
    title: 'Configure your freight solution',
    subtitle: 'Tune your supply chain parameters in real time: transport vector, transit speed, cold-chain controls, and satellite telemetry.',
    step1: '1. Logistics Vector Type',
    services: [
      { id: 'internacional', label: 'International', sub: 'Multimodal air & ocean' },
      { id: 'nacional', label: 'National', sub: 'Peninsular electric corridor' },
      { id: 'ultima_milla', label: 'Last-Mile', sub: 'Micro-hubs & urban pods' },
    ],
    step2: '2. Delivery Speed Tier',
    speedStandard: 'Eco Standard',
    speedExpress: 'Priority Express',
    step3: '3. Cargo Classification & Special Handling',
    cargos: [
      { id: 'general', label: 'General / Industrial', desc: 'Standard palletized' },
      { id: 'refrigerada', label: 'Cold-Chain / Pharma', desc: 'IoT -20°C to +15°C' },
      { id: 'fragil', label: 'Fragile / High Value', desc: 'Kinetic dampening' },
    ],
    step4: '4. Cargo Weight (kg)',
    step5Title: 'Advanced Satellite & IoT Tracking',
    step5Desc: 'Per-second monitoring of shock vectors, temperature, humidity, and biometric door seals.',
    previewTitle: 'Live Preview · Configured Service',
    labelVector: 'Primary Vector',
    labelWindow: 'Delivery Window',
    labelCargo: 'Cargo Modality',
    labelWeight: 'Total Mass',
    labelTelemetry: 'IoT Telemetry',
    telemetryActive: 'Active (24/7 Feed)',
    telemetryBasic: 'Standard',
    labelEmissions: 'Avoided Emissions',
    estLabel: 'Estimated Custom Rate',
    estNote: 'Indicative net quote subject to dimensional audit and customs clearance.',
    cta: 'Request Custom Quote',
    hours: {
      intlExpress: '48 - 72 hrs',
      intlStd: '5 - 7 days',
      natExpress: '< 12 hrs (Overnight)',
      natStd: '24 hrs',
      lastExpress: '45 - 60 min',
      lastStd: '2 - 3 hrs',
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

  const co2Reduction = serviceType === 'internacional' ? '38%' : serviceType === 'nacional' ? '62%' : '100%';

  const activeServiceLabel = t.services.find((s) => s.id === serviceType)?.label || serviceType;
  const activeCargoLabel = t.cargos.find((c) => c.id === cargoType)?.label || cargoType;

  const handleRequestQuote = () => {
    const mappedService =
      serviceType === 'internacional'
        ? language === 'en' ? 'International Freight' : language === 'es' ? 'Transporte Internacional' : 'Transport Internacional'
        : serviceType === 'nacional'
        ? language === 'en' ? 'National Distribution' : language === 'es' ? 'Distribución Nacional' : 'Distribució Nacional'
        : language === 'en' ? 'Last-Mile Logistics' : language === 'es' ? 'Logística de Última Milla' : 'Logística d’Última Milla';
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
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.25em] text-[#D9027D] uppercase mb-3">
            <Sliders className="w-4 h-4" />
            <span>{t.eyebrow}</span>
            <span aria-hidden="true">·</span>
            <span>MMI Tech Suite</span>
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
          <div className="lg:col-span-7 rounded-2xl p-6 sm:p-8 border shadow-xl bg-[#CBE6FA] border-[#8EC5EC] space-y-7">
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
                    className={`p-4 rounded-xl border text-left transition-all cursor-pointer relative overflow-hidden group ${
                      serviceType === s.id
                        ? 'border-[#D9027D] bg-[#E7FAEE] ring-2 ring-[#D9027D] shadow-md'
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
                  className={`py-3 px-4 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-2 ${
                    deliverySpeed === 'standard'
                      ? 'bg-[#D9027D] text-white shadow-md shadow-[#D9027D]/25'
                      : 'text-[#0F2942] hover:bg-[#CBE6FA]/50'
                  }`}
                >
                  <Clock className="w-4 h-4" />
                  <span>{t.speedStandard}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDeliverySpeed('expres')}
                  className={`py-3 px-4 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-2 ${
                    deliverySpeed === 'expres'
                      ? 'bg-[#D9027D] text-white shadow-md shadow-[#D9027D]/25'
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
                      className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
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
                className={`w-14 h-8 rounded-full p-1 transition-colors duration-300 cursor-pointer relative shrink-0 ${
                  advancedTracking ? 'bg-[#D9027D] shadow-md shadow-[#D9027D]/30' : 'bg-[#8EC5EC]'
                }`}
                aria-label="Toggle advanced tracking"
              >
                <div
                  className={`w-6 h-6 rounded-full bg-white shadow-md transform transition-transform duration-300 ${
                    advancedTracking ? 'translate-x-6' : 'translate-x-0'
                  } flex items-center justify-center`}
                >
                  <div className={`w-2 h-2 rounded-full ${advancedTracking ? 'bg-[#D9027D]' : 'bg-slate-400'}`} />
                </div>
              </button>
            </div>
          </div>

          {/* Right Column: Live Preview Card in Very Light Green */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl p-6 sm:p-7 border shadow-xl relative overflow-hidden bg-[#E7FAEE] border-[#9BE0B8]">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#D9027D]" />

              <div className="flex items-center justify-between pb-4 border-b border-[#9BE0B8] mb-5">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#D9027D] animate-pulse" />
                  <span className="text-xs uppercase tracking-widest font-mono text-[#0F2942] font-bold">
                    {t.previewTitle}
                  </span>
                </div>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#CBE6FA] text-[#0F2942] border border-[#8EC5EC]">
                  LIVE CALC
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
                  className="w-full group inline-flex items-center justify-center gap-3 px-6 py-4 text-xs font-bold uppercase tracking-wider text-white bg-[#D9027D] hover:bg-[#B80069] rounded-xl transition-all duration-300 shadow-lg shadow-[#D9027D]/30 active:scale-[0.98] cursor-pointer animate-neon-pulse"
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
