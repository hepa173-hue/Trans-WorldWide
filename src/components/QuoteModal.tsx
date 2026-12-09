import React, { useState, useEffect } from 'react';
import { X, ArrowRight, CheckCircle2, Zap, Clock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Language, QuoteCategory, QuotePreset, TransportBodyType } from '../types';
import {
  CATEGORY_RATES,
  TRANSPORT_RATES,
  URGENT_SURCHARGE_PCT,
  calculateFreightQuote,
} from '../utils/pricing';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  preset?: QuotePreset;
}

const QUOTE_COPY: Record<
  Language,
  {
    closeAria: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    labelCategory: string;
    categories: { value: QuoteCategory; label: string }[];
    labelTransport: string;
    transports: { value: TransportBodyType; label: string }[];
    labelKm: string;
    kmRateHint: string;
    labelUrgent: string;
    urgentNo: string;
    urgentYes: string;
    breakdownTitle: string;
    rowBase: string;
    rowKm: string;
    rowTransport: string;
    rowUrgent: string;
    estTitle: string;
    estNote: string;
    submitBtn: string;
    successTitle: string;
    successDesc: string;
    codeLabel: string;
    summaryCategory: string;
    summaryTransport: string;
    summaryKm: string;
    summaryUrgent: string;
    yesLabel: string;
    noLabel: string;
    recalcBtn: string;
    closeBtn: string;
  }
> = {
  ca: {
    closeAria: 'Tancar finestra de cotització',
    eyebrow: 'Cotització Ràpida',
    title: 'Demanar Cotització',
    subtitle: 'Tarifa orientativa segons categoria, tipus de transport, quilòmetres i urgència.',
    labelCategory: 'Categoria',
    categories: [
      { value: 'urba', label: 'Urbà (45 € base · 1,05 €/km)' },
      { value: 'nacional', label: 'Nacional (90 € base · 1,25 €/km)' },
      { value: 'internacional', label: 'Internacional (190 € base · 1,55 €/km)' },
    ],
    labelTransport: 'Tipus de Transport',
    transports: [
      { value: 'lona', label: 'Lona (Tarifa base)' },
      { value: 'cisterna', label: 'Cisterna (+25%)' },
      { value: 'adr', label: 'ADR — Mercaderies perilloses (+40%)' },
    ],
    labelKm: 'Quilòmetres (km)',
    kmRateHint: '€/km aplicat:',
    labelUrgent: 'Servei Urgent',
    urgentNo: 'No · Estàndard',
    urgentYes: `Sí · Urgent (+${URGENT_SURCHARGE_PCT}%)`,
    breakdownTitle: 'Desglossament genèric',
    rowBase: 'Sortida base',
    rowKm: 'Trajecte',
    rowTransport: 'Suplement vehicle',
    rowUrgent: 'Urgència',
    estTitle: 'Preu Estimat (sense IVA)',
    estNote: 'Tarifa genèrica orientativa.',
    submitBtn: 'Confirmar Cotització',
    successTitle: 'Cotització Registrada',
    successDesc: 'Hem registrat la teva estimació genèrica amb aquestes dades:',
    codeLabel: 'Referència',
    summaryCategory: 'Categoria',
    summaryTransport: 'Tipus',
    summaryKm: 'Distància',
    summaryUrgent: 'Servei Urgent',
    yesLabel: 'Sí (+35%)',
    noLabel: 'No (Estàndard)',
    recalcBtn: 'Modificar dades',
    closeBtn: 'Tancar',
  },
  es: {
    closeAria: 'Cerrar ventana de cotización',
    eyebrow: 'Cotización Rápida',
    title: 'Solicitar Cotización',
    subtitle: 'Tarifa orientativa según categoría, tipo de transporte, kilómetros y urgencia.',
    labelCategory: 'Categoría',
    categories: [
      { value: 'urba', label: 'Urbano (45 € base · 1,05 €/km)' },
      { value: 'nacional', label: 'Nacional (90 € base · 1,25 €/km)' },
      { value: 'internacional', label: 'Internacional (190 € base · 1,55 €/km)' },
    ],
    labelTransport: 'Tipo de Transporte',
    transports: [
      { value: 'lona', label: 'Lona (Tarifa base)' },
      { value: 'cisterna', label: 'Cisterna (+25%)' },
      { value: 'adr', label: 'ADR — Mercancías peligrosas (+40%)' },
    ],
    labelKm: 'Kilómetros (km)',
    kmRateHint: '€/km aplicado:',
    labelUrgent: 'Servicio Urgente',
    urgentNo: 'No · Estándar',
    urgentYes: `Sí · Urgente (+${URGENT_SURCHARGE_PCT}%)`,
    breakdownTitle: 'Desglose genérico',
    rowBase: 'Salida base',
    rowKm: 'Trayecto',
    rowTransport: 'Suplemento vehículo',
    rowUrgent: 'Urgencia',
    estTitle: 'Precio Estimado (sin IVA)',
    estNote: 'Tarifa genérica orientativa.',
    submitBtn: 'Confirmar Cotización',
    successTitle: 'Cotización Registrada',
    successDesc: 'Hemos guardado tu estimación genérica con estos datos:',
    codeLabel: 'Referencia',
    summaryCategory: 'Categoría',
    summaryTransport: 'Tipo',
    summaryKm: 'Distancia',
    summaryUrgent: 'Servicio Urgente',
    yesLabel: 'Sí (+35%)',
    noLabel: 'No (Estándar)',
    recalcBtn: 'Modificar datos',
    closeBtn: 'Cerrar',
  },
  en: {
    closeAria: 'Close quote modal',
    eyebrow: 'Quick Quote',
    title: 'Request a Quote',
    subtitle: 'Generic rate estimate by category, transport type, kilometers, and urgency.',
    labelCategory: 'Category',
    categories: [
      { value: 'urba', label: 'Urban (45 € base · 1.05 €/km)' },
      { value: 'nacional', label: 'National (90 € base · 1.25 €/km)' },
      { value: 'internacional', label: 'International (190 € base · 1.55 €/km)' },
    ],
    labelTransport: 'Transport Type',
    transports: [
      { value: 'lona', label: 'Curtain-sider / Lona (Base rate)' },
      { value: 'cisterna', label: 'Tanker / Cisterna (+25%)' },
      { value: 'adr', label: 'ADR Hazardous Cargo (+40%)' },
    ],
    labelKm: 'Kilometers (km)',
    kmRateHint: 'Applied €/km:',
    labelUrgent: 'Urgent Service',
    urgentNo: 'No · Standard',
    urgentYes: `Yes · Urgent (+${URGENT_SURCHARGE_PCT}%)`,
    breakdownTitle: 'Generic Breakdown',
    rowBase: 'Base dispatch',
    rowKm: 'Distance',
    rowTransport: 'Body surcharge',
    rowUrgent: 'Urgency',
    estTitle: 'Estimated Rate (Excl. VAT)',
    estNote: 'Indicative generic pricing.',
    submitBtn: 'Confirm Quote',
    successTitle: 'Quote Confirmed',
    successDesc: 'Your generic rate estimate has been registered with these parameters:',
    codeLabel: 'Reference',
    summaryCategory: 'Category',
    summaryTransport: 'Transport',
    summaryKm: 'Distance',
    summaryUrgent: 'Urgent Service',
    yesLabel: 'Yes (+35%)',
    noLabel: 'No (Standard)',
    recalcBtn: 'Edit details',
    closeBtn: 'Close',
  },
};

export const QuoteModal: React.FC<QuoteModalProps> = ({
  isOpen,
  onClose,
  preset,
}) => {
  const { language } = useLanguage();
  const t = QUOTE_COPY[language];

  const [category, setCategory] = useState<QuoteCategory>('nacional');
  const [transportType, setTransportType] = useState<TransportBodyType>('lona');
  const [kmInput, setKmInput] = useState<string>(String(CATEGORY_RATES.nacional.defaultKm));
  const [kmEdited, setKmEdited] = useState<boolean>(false);
  const [urgent, setUrgent] = useState<boolean>(false);
  const [submitted, setSubmitted] = useState(false);
  const [quoteCode, setQuoteCode] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setSubmitted(false);
    const nextCat = preset?.category || 'nacional';
    const nextTrans = preset?.transportType || 'lona';
    const nextKm = preset?.km ?? CATEGORY_RATES[nextCat].defaultKm;
    const nextUrgent = Boolean(preset?.urgent);

    setCategory(nextCat);
    setTransportType(nextTrans);
    setKmInput(String(nextKm));
    setKmEdited(Boolean(preset?.km));
    setUrgent(nextUrgent);
  }, [isOpen, preset]);

  if (!isOpen) return null;

  const parsedKm = parseFloat(kmInput);
  const breakdown = calculateFreightQuote({
    category,
    transportType,
    km: Number.isFinite(parsedKm) ? parsedKm : CATEGORY_RATES[category].defaultKm,
    urgent,
  });

  const handleCategoryChange = (nextCategory: QuoteCategory) => {
    setCategory(nextCategory);
    if (!kmEdited) {
      setKmInput(String(CATEGORY_RATES[nextCategory].defaultKm));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setQuoteCode(`TW-${Math.floor(1000 + Math.random() * 9000)}`);
    setSubmitted(true);
  };

  const categoryShortLabel = t.categories.find((c) => c.value === category)?.label.split(' (')[0] || category;
  const transportShortLabel = t.transports.find((tr) => tr.value === transportType)?.label.split(' (')[0] || transportType;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F2942]/60 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-[#F8FBFF] text-[#0F2942] rounded-2xl border border-[#C9DFF4] max-w-lg w-full max-h-[92vh] overflow-y-auto shadow-2xl relative p-6 sm:p-8">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-[#D9027D] hover:bg-[#B80069] text-white transition-colors cursor-pointer"
          aria-label={t.closeAria}
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 text-xs font-bold tracking-[0.25em] text-[#D9027D] uppercase mb-1.5">
          <span>{t.eyebrow}</span>
          <span aria-hidden="true">·</span>
          <span>Trans Worldwide</span>
        </div>

        <h2 className="text-2xl font-bold text-[#0F2942] mb-1">
          {t.title}
        </h2>
        <p className="text-xs sm:text-sm text-[#2B4C6B] mb-6">
          {t.subtitle}
        </p>

        {submitted ? (
          <div className="py-4 text-center space-y-5 animate-in fade-in duration-200">
            <div className="w-14 h-14 rounded-full bg-[#EDF5FD] border border-[#C9DFF4] text-[#0E4D92] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-7 h-7" />
            </div>

            <div>
              <h3 className="text-xl font-bold text-[#0F2942]">{t.successTitle}</h3>
              <p className="text-xs sm:text-sm text-[#2B4C6B] mt-1">{t.successDesc}</p>
            </div>

            <div className="p-4 bg-[#EDF5FD] border border-[#C9DFF4] rounded-xl text-left space-y-2 text-xs">
              <div className="flex items-center justify-between pb-2 border-b border-[#C9DFF4]">
                <span className="uppercase tracking-wider font-bold text-[#2B4C6B]">{t.codeLabel}</span>
                <span className="text-base font-mono font-bold text-[#D9027D]">{quoteCode}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#2B4C6B]">{t.summaryCategory}</span>
                <span className="font-bold text-[#0F2942]">{categoryShortLabel}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#2B4C6B]">{t.summaryTransport}</span>
                <span className="font-bold text-[#0F2942]">{transportShortLabel}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#2B4C6B]">{t.summaryKm}</span>
                <span className="font-mono font-bold text-[#0F2942]">{breakdown.safeKm.toLocaleString()} km</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#2B4C6B]">{t.summaryUrgent}</span>
                <span className="font-bold text-[#0F2942]">{urgent ? t.yesLabel : t.noLabel}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#C9DFF4] text-sm">
                <span className="font-bold text-[#0F2942]">{t.estTitle}</span>
                <span className="font-mono font-bold text-[#D9027D]">~{breakdown.total.toLocaleString()} €</span>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#0F2942] bg-[#EDF5FD] hover:bg-[#D8E9FA] rounded-lg transition-colors cursor-pointer"
              >
                {t.recalcBtn}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-[#D9027D] hover:bg-[#B80069] rounded-lg transition-colors cursor-pointer"
              >
                {t.closeBtn}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* 1. Category Dropdown */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0F2942] mb-1.5">
                {t.labelCategory}
              </label>
              <select
                value={category}
                onChange={(e) => handleCategoryChange(e.target.value as QuoteCategory)}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#C9DFF4] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D9027D] text-[#0F2942] font-medium"
              >
                {t.categories.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {/* 2. Transport Type Dropdown (Lona, Cisterna, ADR) */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0F2942] mb-1.5">
                {t.labelTransport}
              </label>
              <select
                value={transportType}
                onChange={(e) => setTransportType(e.target.value as TransportBodyType)}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#C9DFF4] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D9027D] text-[#0F2942] font-medium"
              >
                {t.transports.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {/* 3. Kilometers */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0F2942]">
                  {t.labelKm}
                </label>
                <span className="text-[11px] font-mono text-[#0E4D92] font-semibold">
                  {t.kmRateHint} {breakdown.ratePerKm.toFixed(2)} €/km
                </span>
              </div>
              <div className="relative">
                <input
                  type="number"
                  min={1}
                  max={20000}
                  value={kmInput}
                  onChange={(e) => {
                    setKmEdited(true);
                    setKmInput(e.target.value);
                  }}
                  className="w-full pl-3.5 pr-12 py-2.5 text-sm bg-white border border-[#C9DFF4] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D9027D] text-[#0F2942] font-mono font-bold"
                  required
                />
                <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-mono font-bold text-[#2B4C6B]">
                  km
                </span>
              </div>
            </div>

            {/* 4. Urgent Service Yes/No */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0F2942] mb-1.5">
                {t.labelUrgent}
              </label>
              <div className="grid grid-cols-2 gap-2.5 p-1 bg-[#EDF5FD] rounded-lg border border-[#C9DFF4]">
                <button
                  type="button"
                  onClick={() => setUrgent(false)}
                  className={`py-2 px-3 text-xs font-bold rounded-md transition-colors cursor-pointer flex items-center justify-center gap-1.5 ${
                    !urgent
                      ? 'bg-[#D9027D] text-white shadow-sm'
                      : 'text-[#0F2942] hover:bg-[#F8FBFF]'
                  }`}
                >
                  <Clock className="w-3.5 h-3.5" />
                  <span>{t.urgentNo}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setUrgent(true)}
                  className={`py-2 px-3 text-xs font-bold rounded-md transition-colors cursor-pointer flex items-center justify-center gap-1.5 ${
                    urgent
                      ? 'bg-[#D9027D] text-white shadow-sm'
                      : 'text-[#0F2942] hover:bg-[#F8FBFF]'
                  }`}
                >
                  <Zap className="w-3.5 h-3.5" />
                  <span>{t.urgentYes}</span>
                </button>
              </div>
            </div>

            {/* Generic Breakdown + Total */}
            <div className="p-4 rounded-xl bg-[#EDF5FD] border border-[#C9DFF4] space-y-3">
              <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-[11px] text-[#2B4C6B] border-b border-[#C9DFF4] pb-2.5">
                <div className="flex justify-between">
                  <span>{t.rowBase}:</span>
                  <span className="font-mono font-semibold text-[#0F2942]">{breakdown.baseFee} €</span>
                </div>
                <div className="flex justify-between">
                  <span>{t.rowKm} ({breakdown.safeKm} km):</span>
                  <span className="font-mono font-semibold text-[#0F2942]">{breakdown.distanceCost} €</span>
                </div>
                <div className="flex justify-between">
                  <span>{t.rowTransport}:</span>
                  <span className="font-mono font-semibold text-[#0F2942]">
                    {TRANSPORT_RATES[transportType].surchargePct > 0
                      ? `+${TRANSPORT_RATES[transportType].surchargePct}%`
                      : '0%'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>{t.rowUrgent}:</span>
                  <span className="font-mono font-semibold text-[#0F2942]">
                    {urgent ? `+${URGENT_SURCHARGE_PCT}%` : '0%'}
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-[11px] text-[#2B4C6B] uppercase tracking-wider font-bold block">
                    {t.estTitle}
                  </span>
                  <div className="text-2xl sm:text-3xl font-bold font-mono text-[#0F2942] tabular-nums">
                    ~{breakdown.total.toLocaleString()} <span className="text-sm font-sans text-[#D9027D] font-bold">€</span>
                  </div>
                  <span className="text-[11px] text-[#3F5E78]">{t.estNote}</span>
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white bg-[#D9027D] hover:bg-[#B80069] rounded-lg transition-all duration-200 shadow-md shadow-[#D9027D]/30 cursor-pointer whitespace-nowrap"
                >
                  <span>{t.submitBtn}</span>
                  <ArrowRight className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
