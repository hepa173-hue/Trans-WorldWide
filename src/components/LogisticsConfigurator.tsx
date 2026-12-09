import React, { useState } from 'react';
import { Sliders, Zap, Clock, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Language, QuoteCategory, QuotePreset, TransportBodyType } from '../types';
import {
  CATEGORY_RATES,
  TRANSPORT_RATES,
  URGENT_SURCHARGE_PCT,
  calculateFreightQuote,
} from '../utils/pricing';

interface LogisticsConfiguratorProps {
  onOpenQuoteWithPreset: (preset: QuotePreset) => void;
  isLightMode?: boolean;
}

const CONFIG_COPY: Record<
  Language,
  {
    eyebrow1: string;
    eyebrow2: string;
    title: string;
    subtitle: string;
    labelCategory: string;
    categories: { value: QuoteCategory; label: string; desc: string }[];
    labelTransport: string;
    transports: { value: TransportBodyType; label: string; desc: string }[];
    labelKm: string;
    labelUrgent: string;
    urgentNo: string;
    urgentYes: string;
    estLabel: string;
    cta: string;
    tableTitle: string;
    tableBadge: string;
    secCat: string;
    secTrans: string;
    secUrgent: string;
    colCategory: string;
    colBase: string;
    colPerKm: string;
    baseIncluded: string;
    urgentStandardDesc: string;
    urgentPriorityDesc: string;
    summaryKm: string;
    summaryTotal: string;
  }
> = {
  ca: {
    eyebrow1: 'Tarifes Genèriques',
    eyebrow2: 'Calculador Simplificat',
    title: 'Calcula el preu orientatiu del teu enviament',
    subtitle: 'Dades genèriques de preus segons categoria, tipus de transport (Lona, Cisterna, ADR), quilòmetres i si el servei és urgent o no.',
    labelCategory: '1. Categoria',
    categories: [
      { value: 'urba', label: 'Urbà', desc: '45 € sortida + 1,05 €/km' },
      { value: 'nacional', label: 'Nacional', desc: '90 € sortida + 1,25 €/km' },
      { value: 'internacional', label: 'Internacional', desc: '190 € sortida + 1,55 €/km' },
    ],
    labelTransport: '2. Tipus de transport',
    transports: [
      { value: 'lona', label: 'Lona', desc: 'Tarifa base estàndard' },
      { value: 'cisterna', label: 'Cisterna', desc: 'Suplement +25%' },
      { value: 'adr', label: 'ADR', desc: 'Mercaderies perilloses +40%' },
    ],
    labelKm: '3. Quilòmetres del trajecte',
    labelUrgent: '4. Servei urgent',
    urgentNo: 'No (Estàndard)',
    urgentYes: `Sí (Urgent · +${URGENT_SURCHARGE_PCT}%)`,
    estLabel: 'Preu orientatiu sense IVA',
    cta: 'Demanar aquesta Cotització',
    tableTitle: 'Taula de Dades Genèriques',
    tableBadge: 'Preus Base',
    secCat: 'Per categoria',
    secTrans: 'Per tipus de transport',
    secUrgent: 'Servei urgent',
    colCategory: 'Categoria',
    colBase: 'Sortida',
    colPerKm: 'Preu / km',
    baseIncluded: 'Base (0%)',
    urgentStandardDesc: 'Sense recàrrec (0%)',
    urgentPriorityDesc: `Prioritat directa (+${URGENT_SURCHARGE_PCT}%)`,
    summaryKm: 'Distància aplicada',
    summaryTotal: 'Total calculat',
  },
  es: {
    eyebrow1: 'Tarifas Genéricas',
    eyebrow2: 'Calculadora Simplificada',
    title: 'Calcula el precio orientativo de tu envío',
    subtitle: 'Datos genéricos de precios según categoría, tipo de transporte (Lona, Cisterna, ADR), kilómetros y si el servicio es urgente o no.',
    labelCategory: '1. Categoría',
    categories: [
      { value: 'urba', label: 'Urbano', desc: '45 € salida + 1,05 €/km' },
      { value: 'nacional', label: 'Nacional', desc: '90 € salida + 1,25 €/km' },
      { value: 'internacional', label: 'Internacional', desc: '190 € salida + 1,55 €/km' },
    ],
    labelTransport: '2. Tipo de transporte',
    transports: [
      { value: 'lona', label: 'Lona', desc: 'Tarifa base estándar' },
      { value: 'cisterna', label: 'Cisterna', desc: 'Suplemento +25%' },
      { value: 'adr', label: 'ADR', desc: 'Mercancías peligrosas +40%' },
    ],
    labelKm: '3. Kilómetros del trayecto',
    labelUrgent: '4. Servicio urgente',
    urgentNo: 'No (Estándar)',
    urgentYes: `Sí (Urgente · +${URGENT_SURCHARGE_PCT}%)`,
    estLabel: 'Precio orientativo sin IVA',
    cta: 'Solicitar esta Cotización',
    tableTitle: 'Tabla de Datos Genéricos',
    tableBadge: 'Precios Base',
    secCat: 'Por categoría',
    secTrans: 'Por tipo de transporte',
    secUrgent: 'Servicio urgente',
    colCategory: 'Categoría',
    colBase: 'Salida',
    colPerKm: 'Precio / km',
    baseIncluded: 'Base (0%)',
    urgentStandardDesc: 'Sin recargo (0%)',
    urgentPriorityDesc: `Prioridad directa (+${URGENT_SURCHARGE_PCT}%)`,
    summaryKm: 'Distancia aplicada',
    summaryTotal: 'Total calculado',
  },
  en: {
    eyebrow1: 'Generic Rates',
    eyebrow2: 'Simple Rate Calculator',
    title: 'Calculate your indicative freight rate',
    subtitle: 'Generic pricing data by category, transport type (Curtain-sider/Lona, Tanker/Cisterna, ADR), kilometers, and urgency.',
    labelCategory: '1. Category',
    categories: [
      { value: 'urba', label: 'Urban', desc: '45 € base + 1.05 €/km' },
      { value: 'nacional', label: 'National', desc: '90 € base + 1.25 €/km' },
      { value: 'internacional', label: 'International', desc: '190 € base + 1.55 €/km' },
    ],
    labelTransport: '2. Transport type',
    transports: [
      { value: 'lona', label: 'Lona (Curtain-sider)', desc: 'Standard base rate' },
      { value: 'cisterna', label: 'Cisterna (Tanker)', desc: '+25% surcharge' },
      { value: 'adr', label: 'ADR (Hazardous)', desc: '+40% surcharge' },
    ],
    labelKm: '3. Route kilometers',
    labelUrgent: '4. Urgent service',
    urgentNo: 'No (Standard)',
    urgentYes: `Yes (Urgent · +${URGENT_SURCHARGE_PCT}%)`,
    estLabel: 'Indicative rate (Excl. VAT)',
    cta: 'Request this Quote',
    tableTitle: 'Generic Pricing Table',
    tableBadge: 'Base Rates',
    secCat: 'By category',
    secTrans: 'By transport type',
    secUrgent: 'Urgent service',
    colCategory: 'Category',
    colBase: 'Base fee',
    colPerKm: 'Rate / km',
    baseIncluded: 'Base (0%)',
    urgentStandardDesc: 'No surcharge (0%)',
    urgentPriorityDesc: `Priority dispatch (+${URGENT_SURCHARGE_PCT}%)`,
    summaryKm: 'Applied distance',
    summaryTotal: 'Calculated total',
  },
};

export const LogisticsConfigurator: React.FC<LogisticsConfiguratorProps> = ({
  onOpenQuoteWithPreset,
}) => {
  const { language } = useLanguage();
  const t = CONFIG_COPY[language];

  const [category, setCategory] = useState<QuoteCategory>('nacional');
  const [transportType, setTransportType] = useState<TransportBodyType>('lona');
  const [km, setKm] = useState<number>(CATEGORY_RATES.nacional.defaultKm);
  const [kmEdited, setKmEdited] = useState<boolean>(false);
  const [urgent, setUrgent] = useState<boolean>(false);

  const breakdown = calculateFreightQuote({
    category,
    transportType,
    km,
    urgent,
  });

  const handleCategoryChange = (nextCat: QuoteCategory) => {
    setCategory(nextCat);
    if (!kmEdited) {
      setKm(CATEGORY_RATES[nextCat].defaultKm);
    }
  };

  return (
    <section className="py-20 relative overflow-hidden transition-colors duration-300 bg-[#E6F1FC] text-[#0F2942] border-y border-[#C9DFF4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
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

        {/* 2-Column Clean Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Clean 4-Control Form */}
          <div className="lg:col-span-6 rounded-2xl p-6 sm:p-8 border shadow-lg bg-[#EDF5FD] border-[#C9DFF4] space-y-5">
            {/* 1. Category Select */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0F2942] mb-2">
                {t.labelCategory}
              </label>
              <select
                value={category}
                onChange={(e) => handleCategoryChange(e.target.value as QuoteCategory)}
                className="w-full px-4 py-2.5 text-sm bg-white border border-[#C9DFF4] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D9027D] text-[#0F2942] font-semibold"
              >
                {t.categories.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label} — {c.desc}
                  </option>
                ))}
              </select>
            </div>

            {/* 2. Transport Type Select (Lona, Cisterna, ADR) */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0F2942] mb-2">
                {t.labelTransport}
              </label>
              <select
                value={transportType}
                onChange={(e) => setTransportType(e.target.value as TransportBodyType)}
                className="w-full px-4 py-2.5 text-sm bg-white border border-[#C9DFF4] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D9027D] text-[#0F2942] font-semibold"
              >
                {t.transports.map((tr) => (
                  <option key={tr.value} value={tr.value}>
                    {tr.label} — {tr.desc}
                  </option>
                ))}
              </select>
            </div>

            {/* 3. Kilometers Input + Slider */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold uppercase tracking-wider text-[#0F2942]">
                  {t.labelKm}
                </label>
                <div className="relative w-32">
                  <input
                    type="number"
                    min={1}
                    max={5000}
                    value={km}
                    onChange={(e) => {
                      const val = parseInt(e.target.value, 10);
                      setKmEdited(true);
                      setKm(Number.isFinite(val) && val > 0 ? val : 1);
                    }}
                    className="w-full pl-3 pr-9 py-1.5 text-sm font-mono font-bold text-right bg-white border border-[#C9DFF4] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D9027D] text-[#D9027D]"
                  />
                  <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs font-mono font-bold text-[#2B4C6B]">
                    km
                  </span>
                </div>
              </div>
              <input
                type="range"
                min={10}
                max={2500}
                step={10}
                value={Math.min(2500, Math.max(10, km))}
                onChange={(e) => {
                  setKmEdited(true);
                  setKm(Number(e.target.value));
                }}
                className="w-full h-2 bg-[#F8FBFF] rounded-lg appearance-none cursor-pointer accent-[#D9027D]"
              />
              <div className="flex justify-between text-[11px] font-mono mt-1 text-[#2B4C6B]">
                <span>10 km</span>
                <span>1.250 km</span>
                <span>2.500+ km</span>
              </div>
            </div>

            {/* 4. Urgent Service Yes / No */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0F2942] mb-2">
                {t.labelUrgent}
              </label>
              <div className="grid grid-cols-2 gap-3 p-1.5 rounded-xl border bg-[#F8FBFF] border-[#C9DFF4]">
                <button
                  type="button"
                  onClick={() => setUrgent(false)}
                  className={`py-2.5 px-3 rounded-lg text-xs font-bold transition-colors cursor-pointer flex items-center justify-center gap-2 ${
                    !urgent
                      ? 'bg-[#D9027D] text-white shadow-sm'
                      : 'text-[#0F2942] hover:bg-[#EDF5FD]'
                  }`}
                >
                  <Clock className="w-4 h-4" />
                  <span>{t.urgentNo}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setUrgent(true)}
                  className={`py-2.5 px-3 rounded-lg text-xs font-bold transition-colors cursor-pointer flex items-center justify-center gap-2 ${
                    urgent
                      ? 'bg-[#D9027D] text-white shadow-sm'
                      : 'text-[#0F2942] hover:bg-[#EDF5FD]'
                  }`}
                >
                  <Zap className="w-4 h-4" />
                  <span>{t.urgentYes}</span>
                </button>
              </div>
            </div>

            {/* Total Result & Direct CTA */}
            <div className="pt-4 border-t border-[#C9DFF4] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-[11px] uppercase tracking-wider block text-[#2B4C6B] font-bold">
                  {t.estLabel}
                </span>
                <div className="text-3xl font-bold font-mono text-[#0F2942] tabular-nums">
                  ~{breakdown.total.toLocaleString()} <span className="text-base font-sans text-[#D9027D] font-bold">€</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  onOpenQuoteWithPreset({
                    category,
                    transportType,
                    km: breakdown.safeKm,
                    urgent,
                  })
                }
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white bg-[#D9027D] hover:bg-[#B80069] rounded-xl transition-colors duration-200 shadow-lg shadow-[#D9027D]/25 cursor-pointer whitespace-nowrap"
              >
                <span>{t.cta}</span>
                <ArrowRight className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>

          {/* Right: Generic Pricing Reference Table */}
          <div className="lg:col-span-6 rounded-2xl p-6 sm:p-7 border shadow-lg bg-[#F8FBFF] border-[#C9DFF4] space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-[#C9DFF4]">
              <span className="text-xs uppercase tracking-wider font-mono text-[#0F2942] font-bold">
                {t.tableTitle}
              </span>
              <span className="text-xs font-mono font-semibold text-[#D9027D]">
                {t.tableBadge}
              </span>
            </div>

            {/* Generic Table by Category */}
            <div>
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-[#0E4D92] mb-2">
                {t.secCat}
              </h3>
              <div className="rounded-xl border border-[#C9DFF4] overflow-hidden text-xs">
                <div className="grid grid-cols-3 bg-[#EDF5FD] px-3.5 py-2 font-bold text-[#2B4C6B]">
                  <span>{t.colCategory}</span>
                  <span className="text-right">{t.colBase}</span>
                  <span className="text-right">{t.colPerKm}</span>
                </div>
                {t.categories.map((cat) => {
                  const rate = CATEGORY_RATES[cat.value];
                  const active = category === cat.value;
                  return (
                    <div
                      key={cat.value}
                      className={`grid grid-cols-3 px-3.5 py-2.5 border-t border-[#C9DFF4]/70 transition-colors ${
                        active ? 'bg-[#D9027D]/10 font-bold text-[#0F2942]' : 'text-[#2B4C6B]'
                      }`}
                    >
                      <span className={active ? 'text-[#D9027D]' : ''}>{cat.label}</span>
                      <span className="text-right font-mono">{rate.baseFee} €</span>
                      <span className="text-right font-mono">{rate.ratePerKm.toFixed(2)} €</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Generic Surcharges by Transport Type & Urgency */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl border border-[#C9DFF4] bg-[#EDF5FD]/60 p-3.5 space-y-2 text-xs">
                <h3 className="text-[11px] font-bold uppercase tracking-wider text-[#0E4D92]">
                  {t.secTrans}
                </h3>
                {t.transports.map((tr) => {
                  const surcharge = TRANSPORT_RATES[tr.value].surchargePct;
                  const active = transportType === tr.value;
                  return (
                    <div
                      key={tr.value}
                      className={`flex justify-between items-center py-1 ${
                        active ? 'font-bold text-[#D9027D]' : 'text-[#2B4C6B]'
                      }`}
                    >
                      <span>{tr.label}</span>
                      <span className="font-mono">{surcharge > 0 ? `+${surcharge}%` : t.baseIncluded}</span>
                    </div>
                  );
                })}
              </div>

              <div className="rounded-xl border border-[#C9DFF4] bg-[#EDF5FD]/60 p-3.5 space-y-2 text-xs">
                <h3 className="text-[11px] font-bold uppercase tracking-wider text-[#0E4D92]">
                  {t.secUrgent}
                </h3>
                <div className={`flex justify-between items-center py-1 ${!urgent ? 'font-bold text-[#D9027D]' : 'text-[#2B4C6B]'}`}>
                  <span>{t.urgentNo}</span>
                  <span className="font-mono">0%</span>
                </div>
                <div className={`flex justify-between items-center py-1 ${urgent ? 'font-bold text-[#D9027D]' : 'text-[#2B4C6B]'}`}>
                  <span>{t.urgentYes}</span>
                  <span className="font-mono">+{URGENT_SURCHARGE_PCT}%</span>
                </div>
              </div>
            </div>

            {/* Live Applied Summary */}
            <div className="rounded-xl bg-[#EDF5FD] border border-[#C9DFF4] p-4 flex items-center justify-between text-xs">
              <div>
                <span className="text-[#2B4C6B] block">{t.summaryKm}:</span>
                <span className="font-mono font-bold text-[#0F2942]">
                  {breakdown.safeKm.toLocaleString()} km × {breakdown.ratePerKm.toFixed(2)} €/km
                </span>
              </div>
              <div className="text-right">
                <span className="text-[#2B4C6B] block">{t.summaryTotal}:</span>
                <span className="text-lg font-mono font-bold text-[#D9027D]">
                  ~{breakdown.total.toLocaleString()} €
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
