import React, { useState, useEffect } from 'react';
import { X, ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Language } from '../types';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultService?: string;
}

const QUOTE_COPY: Record<
  Language,
  {
    closeAria: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    successTitle: string;
    successPre: string;
    successMid: string;
    successTo: string;
    codeLabel: string;
    validity: string;
    recalcBtn: string;
    closeBtn: string;
    labelVector: string;
    serviceOptions: { value: string; label: string }[];
    labelOrigin: string;
    phOrigin: string;
    labelDest: string;
    phDest: string;
    labelWeight: string;
    labelCargo: string;
    cargoOptions: string[];
    labelSpeed: string;
    speedStd: string;
    speedExp: string;
    estTitle: string;
    co2Prefix: string;
    co2Suffix: string;
    submitBtn: string;
  }
> = {
  ca: {
    closeAria: 'Tancar calculador de cotització',
    eyebrow: 'Configurador Dinàmic',
    title: 'Demanar Cotització de Transport',
    subtitle: 'Calcula l’estimació instantània del teu transport multimodal segons volum, pes i requisits ecològics.',
    successTitle: 'Cotització Pre-assignada amb Èxit',
    successPre: 'Hem generat el pressupost estimat de',
    successMid: 'per al teu enviament des de',
    successTo: 'fins a',
    codeLabel: 'Codi de Reserva Oficial',
    validity: 'Vàlid durant 14 dies laborables per a qualsevol operació corporativa.',
    recalcBtn: 'Recalcular Cotització',
    closeBtn: 'Tancar Finestra',
    labelVector: 'Vector de Servei',
    serviceOptions: [
      { value: 'Transport Internacional', label: 'Transport Internacional (Corredors Marítims i Aeris)' },
      { value: 'Distribució Nacional', label: 'Distribució Nacional (Troncal Elèctrica Peninsular)' },
      { value: 'Logística d’Última Milla', label: 'Logística d’Última Milla (Urban Pods Silenciosos)' },
    ],
    labelOrigin: 'Origen de la Càrrega',
    phOrigin: "Ciutat o codi postal d'origen",
    labelDest: 'Destinació Final',
    phDest: 'Ciutat o codi postal de destinació',
    labelWeight: 'Pes Brut Estimat (kg)',
    labelCargo: 'Tipologia de Càrrega',
    cargoOptions: [
      'Càrrega Estàndard / Paletitzada',
      'Temperatura Controlada (Fred)',
      'Mercaderia Fràgil d’Alt Valor',
      'Càrrega Voluminosa / Industrial',
    ],
    labelSpeed: 'Règim d’Enviament',
    speedStd: 'Standard Eco-Optimitzat',
    speedExp: 'Express Urgent Prioritari',
    estTitle: 'Estimació Tarifària Neta',
    co2Prefix: 'Estalvi ecològic: ~',
    co2Suffix: 'kg de CO₂ evitats',
    submitBtn: 'Generar Oferta Formal',
  },
  es: {
    closeAria: 'Cerrar calculadora de cotización',
    eyebrow: 'Configurador Dinámico',
    title: 'Solicitar Cotización de Transporte',
    subtitle: 'Calcula la estimación instantánea de tu transporte multimodal según volumen, peso y requisitos ecológicos.',
    successTitle: 'Cotización Pre-asignada con Éxito',
    successPre: 'Hemos generado el presupuesto estimado de',
    successMid: 'para tu envío desde',
    successTo: 'hasta',
    codeLabel: 'Código de Reserva Oficial',
    validity: 'Válido durante 14 días laborables para cualquier operación corporativa.',
    recalcBtn: 'Recalcular Cotización',
    closeBtn: 'Cerrar Ventana',
    labelVector: 'Vector de Servicio',
    serviceOptions: [
      { value: 'Transporte Internacional', label: 'Transporte Internacional (Corredores Marítimos y Aéreos)' },
      { value: 'Distribución Nacional', label: 'Distribución Nacional (Troncal Eléctrica Peninsular)' },
      { value: 'Logística de Última Milla', label: 'Logística de Última Milla (Urban Pods Silenciosos)' },
    ],
    labelOrigin: 'Origen de la Carga',
    phOrigin: 'Ciudad o código postal de origen',
    labelDest: 'Destino Final',
    phDest: 'Ciudad o código postal de destino',
    labelWeight: 'Peso Bruto Estimado (kg)',
    labelCargo: 'Tipología de Carga',
    cargoOptions: [
      'Carga Estándar / Paletizada',
      'Temperatura Controlada (Frío)',
      'Mercancía Frágil de Alto Valor',
      'Carga Voluminosa / Industrial',
    ],
    labelSpeed: 'Régimen de Envío',
    speedStd: 'Estándar Eco-Optimizado',
    speedExp: 'Exprés Urgente Prioritario',
    estTitle: 'Estimación Tarifaria Neta',
    co2Prefix: 'Ahorro ecológico: ~',
    co2Suffix: 'kg de CO₂ evitados',
    submitBtn: 'Generar Oferta Formal',
  },
  en: {
    closeAria: 'Close quote calculator',
    eyebrow: 'Dynamic Configurator',
    title: 'Request a Freight Quote',
    subtitle: 'Calculate an instant estimate for your multimodal shipment based on weight, cargo profile, and emission goals.',
    successTitle: 'Quote Pre-Assigned Successfully',
    successPre: 'We have generated an estimated rate of',
    successMid: 'for your shipment from',
    successTo: 'to',
    codeLabel: 'Official Booking Code',
    validity: 'Valid for 14 business days across all corporate operations.',
    recalcBtn: 'Recalculate Quote',
    closeBtn: 'Close Window',
    labelVector: 'Service Vector',
    serviceOptions: [
      { value: 'International Freight', label: 'International Freight (Sea & Air Corridors)' },
      { value: 'National Distribution', label: 'National Distribution (Peninsular Electric Trunk)' },
      { value: 'Last-Mile Logistics', label: 'Last-Mile Logistics (Silent Urban Pods)' },
    ],
    labelOrigin: 'Cargo Origin',
    phOrigin: 'Origin city or postal code',
    labelDest: 'Final Destination',
    phDest: 'Destination city or postal code',
    labelWeight: 'Estimated Gross Weight (kg)',
    labelCargo: 'Cargo Classification',
    cargoOptions: [
      'Standard Palletized Cargo',
      'Temperature Controlled (Cold-Chain)',
      'Fragile / High-Value Goods',
      'Oversized / Industrial Freight',
    ],
    labelSpeed: 'Shipping Tier',
    speedStd: 'Eco-Optimized Standard',
    speedExp: 'Priority Express',
    estTitle: 'Net Estimated Rate',
    co2Prefix: 'Carbon savings: ~',
    co2Suffix: 'kg CO₂ avoided',
    submitBtn: 'Generate Formal Quote',
  },
};

export const QuoteModal: React.FC<QuoteModalProps> = ({
  isOpen,
  onClose,
  defaultService,
}) => {
  const { language } = useLanguage();
  const t = QUOTE_COPY[language];

  const [service, setService] = useState(defaultService || t.serviceOptions[0].value);
  const [origin, setOrigin] = useState('Barcelona, ES');
  const [destination, setDestination] = useState('Rotterdam, NL');
  const [weightKg, setWeightKg] = useState('1200');
  const [speedTier, setSpeedTier] = useState<'standard' | 'express'>('standard');
  const [cargoType, setCargoType] = useState(t.cargoOptions[0]);

  const [submitted, setSubmitted] = useState(false);
  const [quoteCode, setQuoteCode] = useState('');

  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
    }
  }, [isOpen]);

  useEffect(() => {
    if (defaultService) {
      setService(defaultService);
    } else {
      setService(t.serviceOptions[0].value);
    }
    setCargoType(t.cargoOptions[0]);
  }, [defaultService, language]);

  if (!isOpen) return null;

  const parsedWeight = parseFloat(weightKg);
  const numericWeight = Number.isFinite(parsedWeight) && parsedWeight > 0 ? parsedWeight : 100;
  const isIntl = service.toLowerCase().includes('internacional') || service.toLowerCase().includes('international');
  const isNat = service.toLowerCase().includes('nacional') || service.toLowerCase().includes('national');
  const baseRatePerKg = isIntl ? 1.85 : isNat ? 0.95 : 1.25;
  const speedMultiplier = speedTier === 'express' ? 1.4 : 1.0;
  const estimatedCost = Math.round(numericWeight * baseRatePerKg * speedMultiplier + 85);
  const estimatedCO2Saved = Math.round(numericWeight * 0.14);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const generatedCode = `TW-QUOTE-${Math.floor(1000 + Math.random() * 9000)}`;
    setQuoteCode(generatedCode);
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
  };

  const serviceValueKnown = t.serviceOptions.some((o) => o.value === service);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F2942]/60 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-[#E7FAEE] text-[#0F2942] rounded-2xl border border-[#9BE0B8] max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl relative p-6 sm:p-8">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-[#D9027D] hover:bg-[#B80069] text-white transition-colors cursor-pointer"
          aria-label={t.closeAria}
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 text-xs font-bold tracking-[0.25em] text-[#D9027D] uppercase mb-2">
          <span>{t.eyebrow}</span>
          <span aria-hidden="true">·</span>
          <span>Trans Worldwide</span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-bold text-[#0F2942] mb-2">
          {t.title}
        </h2>
        <p className="text-xs sm:text-sm text-[#2B4C6B] mb-6">
          {t.subtitle}
        </p>

        {submitted ? (
          <div className="py-8 text-center space-y-5 animate-in fade-in duration-300">
            <div className="w-16 h-16 rounded-full bg-[#CBE6FA] border border-[#8EC5EC] text-[#15803D] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-[#0F2942]">
              {t.successTitle}
            </h3>
            <p className="text-sm text-[#2B4C6B] max-w-md mx-auto">
              {t.successPre} <strong className="text-[#0F2942] font-mono">{estimatedCost.toLocaleString()} €</strong> {t.successMid} <em>{origin}</em> {t.successTo} <em>{destination}</em>.
            </p>

            <div className="p-4 bg-[#CBE6FA] border border-[#8EC5EC] rounded-xl max-w-sm mx-auto space-y-1">
              <span className="text-xs text-[#2B4C6B] uppercase tracking-wider font-bold">{t.codeLabel}</span>
              <div className="text-xl font-mono font-bold text-[#D9027D]">{quoteCode}</div>
              <p className="text-[11px] text-[#2B4C6B] mt-1">
                {t.validity}
              </p>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={handleReset}
                className="px-5 py-2 text-xs font-bold uppercase tracking-wider text-[#0F2942] bg-[#CBE6FA] hover:bg-[#B2D9F7] rounded-md transition-colors cursor-pointer"
              >
                {t.recalcBtn}
              </button>
              <button
                onClick={onClose}
                className="px-6 py-2 text-xs font-bold uppercase tracking-wider text-white bg-[#D9027D] hover:bg-[#B80069] rounded-md transition-colors cursor-pointer"
              >
                {t.closeBtn}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0F2942] mb-1.5">
                {t.labelVector}
              </label>
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full px-4 py-2.5 text-sm bg-white border border-[#9BE0B8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D9027D] text-[#0F2942]"
              >
                {!serviceValueKnown && <option value={service}>{service}</option>}
                {t.serviceOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0F2942] mb-1.5">
                  {t.labelOrigin}
                </label>
                <input
                  type="text"
                  value={origin}
                  onChange={(e) => setOrigin(e.target.value)}
                  placeholder={t.phOrigin}
                  className="w-full px-4 py-2 text-sm bg-white border border-[#9BE0B8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D9027D] text-[#0F2942] font-mono"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0F2942] mb-1.5">
                  {t.labelDest}
                </label>
                <input
                  type="text"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder={t.phDest}
                  className="w-full px-4 py-2 text-sm bg-white border border-[#9BE0B8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D9027D] text-[#0F2942] font-mono"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0F2942] mb-1.5">
                  {t.labelWeight}
                </label>
                <input
                  type="number"
                  min="1"
                  max="100000"
                  value={weightKg}
                  onChange={(e) => setWeightKg(e.target.value)}
                  className="w-full px-4 py-2 text-sm bg-white border border-[#9BE0B8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D9027D] text-[#0F2942] font-mono"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0F2942] mb-1.5">
                  {t.labelCargo}
                </label>
                <select
                  value={cargoType}
                  onChange={(e) => setCargoType(e.target.value)}
                  className="w-full px-4 py-2 text-sm bg-white border border-[#9BE0B8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D9027D] text-[#0F2942]"
                >
                  {t.cargoOptions.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0F2942] mb-1.5">
                {t.labelSpeed}
              </label>
              <div className="grid grid-cols-2 gap-3 p-1.5 bg-[#CBE6FA] rounded-lg border border-[#8EC5EC]">
                <button
                  type="button"
                  onClick={() => setSpeedTier('standard')}
                  className={`py-2 px-3 text-xs font-bold rounded-md transition-colors cursor-pointer text-center ${
                    speedTier === 'standard'
                      ? 'bg-[#D9027D] text-white shadow-sm'
                      : 'text-[#0F2942] hover:bg-[#E7FAEE]'
                  }`}
                >
                  {t.speedStd}
                </button>
                <button
                  type="button"
                  onClick={() => setSpeedTier('express')}
                  className={`py-2 px-3 text-xs font-bold rounded-md transition-colors cursor-pointer text-center ${
                    speedTier === 'express'
                      ? 'bg-[#D9027D] text-white shadow-sm'
                      : 'text-[#0F2942] hover:bg-[#E7FAEE]'
                  }`}
                >
                  {t.speedExp}
                </button>
              </div>
            </div>

            {/* Summary Box in Pastel Blue */}
            <div className="p-4 rounded-xl bg-[#CBE6FA] border border-[#8EC5EC] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <span className="text-[11px] text-[#2B4C6B] uppercase tracking-wider font-bold block">
                  {t.estTitle}
                </span>
                <div className="text-2xl sm:text-3xl font-bold font-mono text-[#0F2942] tabular-nums">
                  ~{estimatedCost.toLocaleString()} <span className="text-sm font-sans text-[#D9027D] font-bold">€</span>
                </div>
                <div className="text-xs text-[#15803D] flex items-center gap-1 mt-0.5 font-bold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>{t.co2Prefix}{estimatedCO2Saved} {t.co2Suffix}</span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white bg-[#D9027D] hover:bg-[#B80069] rounded-lg transition-all duration-200 shadow-md shadow-[#D9027D]/30 cursor-pointer whitespace-nowrap"
              >
                <span>{t.submitBtn}</span>
                <ArrowRight className="w-4 h-4 text-white" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
