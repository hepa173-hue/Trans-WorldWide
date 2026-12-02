'use client';

import React, { useState, useRef, useEffect } from 'react';
import {
  Search,
  MapPin,
  Calendar,
  Truck,
  CheckCircle2,
  Clock,
  AlertCircle,
  Warehouse,
  ShieldCheck,
  RefreshCw,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { Language } from '../../types';
import { SafeImage } from '../../components/SafeImage';

export interface TrackingRecord {
  tracking_code?: string;
  code?: string;
  client?: string;
  origen?: string;
  origin?: string;
  desti?: string;
  destí?: string;
  destination?: string;
  data_prevista?: string;
  eta?: string;
  data_entrega?: string;
  ubicacio_actual?: string;
  ubicació_actual?: string;
  current_location?: string;
  location?: string;
  estat?: string;
  status?: string;
}

const SHEETDB_API_URL = 'https://sheetdb.io/api/v1/uy565ryopzw9l';

const TRACKING_COPY: Record<
  Language,
  {
    eyebrow: string;
    title: string;
    subtitle: string;
    availableCodes: string;
    placeholder: string;
    searchAria: string;
    searching: string;
    searchBtn: string;
    dbConnected: string;
    emptyInputError: string;
    notFoundError: string;
    notFoundDetail: string;
    dispatchCode: string;
    verifiedBadge: string;
    timelineTitle: string;
    stepWarehouse: string;
    stepTransit: string;
    stepDelivered: string;
    originLabel: string;
    destLabel: string;
    etaLabel: string;
    locationLabel: string;
    notSpecified: string;
    pending: string;
    networkFooter: string;
    sheetdbSynced: string;
    facilityCaption: string;
  }
> = {
  ca: {
    eyebrow: 'Trans Worldwide · Seguiment d’Enviaments',
    title: 'Localitza el teu enviament',
    subtitle: 'Introdueix el teu codi d’expedició per consultar en temps real l’estat, la ubicació actual i la data prevista d’arribada.',
    availableCodes: 'Codis disponibles:',
    placeholder: 'Escriu el codi d’enviament (ex: TRK-001)...',
    searchAria: "Codi d'enviament",
    searching: 'Cercant...',
    searchBtn: 'Cercar',
    dbConnected: 'Base de dades SheetDB connectada',
    emptyInputError: 'Si us plau, introdueix un codi de seguiment.',
    notFoundError: 'Codi no trobat',
    notFoundDetail: 'No s’ha trobat cap enviament amb aquest codi a la base de dades.',
    dispatchCode: 'Codi d’Expedició',
    verifiedBadge: 'Expedient verificat',
    timelineTitle: 'Estat del Trànsit (Timeline)',
    stepWarehouse: 'En magatzem',
    stepTransit: 'En trànsit',
    stepDelivered: 'Lliurat',
    originLabel: 'Origen',
    destLabel: 'Destí',
    etaLabel: 'Data Prevista (ETA)',
    locationLabel: 'Ubicació Actual',
    notSpecified: 'No especificat',
    pending: 'Pendent',
    networkFooter: 'Trans Worldwide Logistics · Control de Trànsit',
    sheetdbSynced: 'Sincronitzat amb SheetDB',
    facilityCaption: 'Magatzem de classificació i lectura de codis · Zona Franca Barcelona',
  },
  es: {
    eyebrow: 'Trans Worldwide · Seguimiento de Envíos',
    title: 'Localiza tu envío',
    subtitle: 'Introduce tu código de expedición para consultar en tiempo real el estado, la ubicación actual y la fecha prevista de entrega.',
    availableCodes: 'Códigos disponibles:',
    placeholder: 'Escribe el código de envío (ej: TRK-001)...',
    searchAria: 'Código de envío',
    searching: 'Buscando...',
    searchBtn: 'Buscar',
    dbConnected: 'Base de datos SheetDB conectada',
    emptyInputError: 'Por favor, introduce un código de seguimiento.',
    notFoundError: 'Código no encontrado',
    notFoundDetail: 'No se ha encontrado ningún envío con este código en la base de datos.',
    dispatchCode: 'Código de Expedición',
    verifiedBadge: 'Expediente verificado',
    timelineTitle: 'Estado del Tránsito (Timeline)',
    stepWarehouse: 'En almacén',
    stepTransit: 'En tránsito',
    stepDelivered: 'Entregado',
    originLabel: 'Origen',
    destLabel: 'Destino',
    etaLabel: 'Fecha Prevista (ETA)',
    locationLabel: 'Ubicación Actual',
    notSpecified: 'No especificado',
    pending: 'Pendiente',
    networkFooter: 'Trans Worldwide Logistics · Control de Tránsito',
    sheetdbSynced: 'Sincronizado con SheetDB',
    facilityCaption: 'Almacén de clasificación y lectura de expediciones · Zona Franca Barcelona',
  },
  en: {
    eyebrow: 'Trans Worldwide · Shipment Tracking',
    title: 'Track your shipment',
    subtitle: 'Enter your dispatch reference code to check live shipment status, current hub location, and estimated delivery date.',
    availableCodes: 'Sample codes:',
    placeholder: 'Enter tracking code (e.g. TRK-001)...',
    searchAria: 'Tracking code',
    searching: 'Searching...',
    searchBtn: 'Track',
    dbConnected: 'SheetDB database connected',
    emptyInputError: 'Please enter a tracking code.',
    notFoundError: 'Tracking code not found',
    notFoundDetail: 'No shipment matching that reference code was found in our database.',
    dispatchCode: 'Dispatch Code',
    verifiedBadge: 'Verified shipment',
    timelineTitle: 'Transit Status (Timeline)',
    stepWarehouse: 'In warehouse',
    stepTransit: 'In transit',
    stepDelivered: 'Delivered',
    originLabel: 'Origin',
    destLabel: 'Destination',
    etaLabel: 'Estimated Arrival (ETA)',
    locationLabel: 'Current Location',
    notSpecified: 'Not specified',
    pending: 'Pending',
    networkFooter: 'Trans Worldwide Logistics · Transit Desk',
    sheetdbSynced: 'Synced with SheetDB',
    facilityCaption: 'Cross-dock warehouse & dispatch sorting hub · Zona Franca Barcelona',
  },
};

export default function TrackingPage() {
  const { language } = useLanguage();
  const [trackingCodeInput, setTrackingCodeInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<TrackingRecord | null>(null);
  const [errorKey, setErrorKey] = useState<'empty' | 'not_found' | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  const t = TRACKING_COPY[language];

  const performSearch = async (codeToSearch: string) => {
    const cleanCode = codeToSearch.trim();

    if (!cleanCode) {
      setErrorKey('empty');
      setResult(null);
      return;
    }

    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;
    const timeoutId = setTimeout(() => controller.abort(), 12000);

    setLoading(true);
    setErrorKey(null);
    setResult(null);

    try {
      const response = await fetch(
        `${SHEETDB_API_URL}/search?tracking_code=${encodeURIComponent(cleanCode)}`,
        { signal: controller.signal }
      );

      if (!response.ok) {
        throw new Error(`Error HTTP ${response.status}`);
      }

      const data = await response.json();

      if (controller.signal.aborted) return;

      if (Array.isArray(data) && data.length > 0 && data[0]) {
        setResult(data[0]);
        setErrorKey(null);
      } else {
        setErrorKey('not_found');
        setResult(null);
      }
    } catch (err) {
      if ((err as Error)?.name === 'AbortError' && abortControllerRef.current !== controller) {
        return;
      }
      setErrorKey('not_found');
      setResult(null);
    } finally {
      clearTimeout(timeoutId);
      if (abortControllerRef.current === controller) {
        setLoading(false);
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void performSearch(trackingCodeInput);
  };

  const handleQuickSearch = (code: string) => {
    setTrackingCodeInput(code);
    void performSearch(code);
  };

  const getField = (record: TrackingRecord, ...keys: (keyof TrackingRecord)[]) => {
    for (const key of keys) {
      if (record[key] && String(record[key]).trim().length > 0) {
        return String(record[key]).trim();
      }
    }
    return '';
  };

  const trackingCode = result
    ? getField(result, 'tracking_code', 'code') || trackingCodeInput.toUpperCase()
    : '';
  const clientName = result ? getField(result, 'client') : '';
  const origen = result ? getField(result, 'origin', 'origen') || t.notSpecified : '';
  const desti = result ? getField(result, 'destination', 'desti', 'destí') || t.notSpecified : '';
  const eta = result ? getField(result, 'eta', 'data_prevista', 'data_entrega') || t.pending : '';
  const ubicacio = result
    ? getField(result, 'location', 'ubicacio_actual', 'ubicació_actual', 'current_location') ||
      t.notSpecified
    : '';
  const rawStatus = result ? getField(result, 'status', 'estat') || 'En trànsit' : '';

  const normalizedStatus = rawStatus.toLowerCase().trim();
  let progressPercentage = 50;
  let progressColor = 'bg-blue-600';
  let statusTextColor = 'text-blue-700';
  let statusLabel = t.stepTransit;

  if (
    normalizedStatus.includes('lliurat') ||
    normalizedStatus.includes('entregat') ||
    normalizedStatus.includes('entregado') ||
    normalizedStatus.includes('delivered')
  ) {
    progressPercentage = 100;
    progressColor = 'bg-emerald-500';
    statusTextColor = 'text-emerald-700';
    statusLabel = t.stepDelivered;
  } else if (
    normalizedStatus.includes('magatzem') ||
    normalizedStatus.includes('almac') ||
    normalizedStatus.includes('warehouse') ||
    normalizedStatus.includes('preparaci')
  ) {
    progressPercentage = 10;
    progressColor = 'bg-amber-500';
    statusTextColor = 'text-amber-700';
    statusLabel = t.stepWarehouse;
  } else {
    progressPercentage = 50;
    progressColor = 'bg-blue-600';
    statusTextColor = 'text-blue-700';
    statusLabel = t.stepTransit;
  }

  return (
    <div className="min-h-[82vh] bg-[#CBE6FA] text-[#0F2942] py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-10">
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#D9027D] mb-3">
            {t.eyebrow}
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#0F2942] mb-4">
            {t.title}
          </h1>

          <p className="text-[#2B4C6B] text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            {t.subtitle}
          </p>

          {/* Quick search buttons for real records in SheetDB */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-5 text-xs text-[#2B4C6B]">
            <span className="font-semibold">{t.availableCodes}</span>
            {['TRK-001', 'TRK-002', 'TRK-003'].map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => handleQuickSearch(code)}
                className="px-3 py-1 rounded-md bg-[#E7FAEE] hover:bg-[#D9027D] text-[#D9027D] hover:text-white border border-[#D9027D]/50 font-mono font-bold text-[11px] transition-colors cursor-pointer"
              >
                {code}
              </button>
            ))}
          </div>
        </div>

        {/* Cercador in Very Light Green + Strong Magenta Button */}
        <div className="bg-[#E7FAEE] p-4 sm:p-6 rounded-2xl border border-[#9BE0B8] shadow-lg mb-8">
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <Search className="w-5 h-5 text-[#2B4C6B]" />
              </div>
              <input
                type="text"
                value={trackingCodeInput}
                onChange={(e) => setTrackingCodeInput(e.target.value)}
                placeholder={t.placeholder}
                aria-label={t.searchAria}
                className="w-full pl-11 pr-4 py-3 bg-white border border-[#9BE0B8] rounded-xl text-[#0F2942] placeholder-slate-400 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-[#D9027D] focus:border-transparent transition-all"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-[#D9027D] hover:bg-[#B80069] text-white font-bold text-sm uppercase tracking-wider rounded-xl transition-colors shadow-md active:scale-[0.98] cursor-pointer disabled:opacity-60 whitespace-nowrap"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-white" />
                  <span>{t.searching}</span>
                </>
              ) : (
                <>
                  <Search className="w-4 h-4 text-white" />
                  <span>{t.searchBtn}</span>
                </>
              )}
            </button>
          </form>

          <div className="flex items-center justify-between text-[11px] text-[#2B4C6B] mt-3 pt-3 border-t border-[#9BE0B8]">
            <span className="font-mono font-semibold text-[#15803D]">
              {t.dbConnected}
            </span>
            <span className="hidden sm:inline text-[#2B4C6B]">Trans Worldwide Logistics</span>
          </div>
        </div>

        {/* Error Alert */}
        {errorKey && (
          <div
            role="alert"
            className="mb-8 p-4 rounded-xl bg-red-50 border-2 border-red-400 text-red-800 flex items-center gap-3 shadow-md"
          >
            <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
            <div>
              <p className="text-sm font-bold text-red-700">
                {errorKey === 'empty' ? t.emptyInputError : t.notFoundError}
              </p>
              {errorKey === 'not_found' && (
                <p className="text-xs text-red-600 mt-0.5">
                  {t.notFoundDetail}
                </p>
              )}
            </div>
          </div>
        )}

        {/* Targeta de Resultats in Very Light Green */}
        {result && (
          <div className="bg-[#E7FAEE] rounded-2xl border border-[#9BE0B8] p-6 sm:p-8 shadow-xl space-y-6 mb-8">
            {/* Top Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#9BE0B8]">
              <div>
                <span className="text-[11px] uppercase tracking-wider text-[#2B4C6B] font-bold block mb-1">
                  {t.dispatchCode}
                </span>
                <div className="flex flex-wrap items-baseline gap-3">
                  <span className="text-2xl sm:text-3xl font-mono font-bold text-[#0F2942] tracking-wide">
                    {trackingCode}
                  </span>
                  <span className={`text-sm font-bold uppercase tracking-wider ${statusTextColor}`}>
                    · {statusLabel}
                  </span>
                  {clientName && (
                    <span className="text-xs font-semibold text-[#2B4C6B]">
                      · {clientName}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-[#15803D] font-semibold self-start sm:self-auto">
                <ShieldCheck className="w-4 h-4 text-[#15803D]" />
                <span>{t.verifiedBadge}</span>
              </div>
            </div>

            {/* Barra de Progrés Visual (Timeline) */}
            <div className="space-y-3 pt-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[#0F2942] uppercase tracking-wider flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#D9027D]" />
                  {t.timelineTitle}
                </span>
                <span className="font-mono font-bold text-[#0F2942]">{progressPercentage}%</span>
              </div>

              <div className="relative w-full h-4 bg-[#CBE6FA] rounded-full overflow-hidden p-0.5 border border-[#8EC5EC]">
                <div
                  className={`h-full rounded-full transition-all duration-700 ease-out ${progressColor}`}
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>

              <div className="grid grid-cols-3 text-xs pt-1">
                <div className="text-left space-y-0.5">
                  <span className="font-bold text-[#0F2942] flex items-center gap-1">
                    <Warehouse className="w-3.5 h-3.5 text-amber-600" />
                    {t.stepWarehouse}
                  </span>
                  <span className="text-[11px] text-[#2B4C6B] font-mono">10%</span>
                </div>

                <div className="text-center space-y-0.5">
                  <span className="font-bold text-[#0F2942] flex items-center justify-center gap-1">
                    <Truck className="w-3.5 h-3.5 text-blue-600" />
                    {t.stepTransit}
                  </span>
                  <span className="text-[11px] text-[#2B4C6B] font-mono">50%</span>
                </div>

                <div className="text-right space-y-0.5">
                  <span className="font-bold text-[#0F2942] flex items-center justify-end gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    {t.stepDelivered}
                  </span>
                  <span className="text-[11px] text-[#2B4C6B] font-mono">100%</span>
                </div>
              </div>
            </div>

            {/* Data Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4">
              <div className="p-4 rounded-xl bg-[#CBE6FA]/75 border border-[#8EC5EC] space-y-1.5">
                <div className="flex items-center gap-2 text-[#2B4C6B] text-xs">
                  <MapPin className="w-4 h-4 text-[#D9027D]" />
                  <span className="font-bold uppercase tracking-wider">{t.originLabel}</span>
                </div>
                <p className="text-sm font-bold text-[#0F2942] leading-snug">{origen}</p>
              </div>

              <div className="p-4 rounded-xl bg-[#CBE6FA]/75 border border-[#8EC5EC] space-y-1.5">
                <div className="flex items-center gap-2 text-[#2B4C6B] text-xs">
                  <MapPin className="w-4 h-4 text-emerald-700" />
                  <span className="font-bold uppercase tracking-wider">{t.destLabel}</span>
                </div>
                <p className="text-sm font-bold text-[#0F2942] leading-snug">{desti}</p>
              </div>

              <div className="p-4 rounded-xl bg-[#CBE6FA]/75 border border-[#8EC5EC] space-y-1.5">
                <div className="flex items-center gap-2 text-[#2B4C6B] text-xs">
                  <Calendar className="w-4 h-4 text-[#D9027D]" />
                  <span className="font-bold uppercase tracking-wider">{t.etaLabel}</span>
                </div>
                <p className="text-sm font-bold text-[#0F2942] font-mono leading-snug">{eta}</p>
              </div>

              <div className="p-4 rounded-xl bg-[#CBE6FA]/75 border border-[#8EC5EC] space-y-1.5">
                <div className="flex items-center gap-2 text-[#2B4C6B] text-xs">
                  <Truck className="w-4 h-4 text-[#0F2942]" />
                  <span className="font-bold uppercase tracking-wider">{t.locationLabel}</span>
                </div>
                <p className="text-sm font-bold text-[#0F2942] leading-snug">{ubicacio}</p>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between text-xs text-[#2B4C6B] gap-2 border-t border-[#9BE0B8]">
              <span className="font-semibold">{t.networkFooter}</span>
              <span className="font-mono text-[#D9027D] font-bold text-[11px]">{t.sheetdbSynced}</span>
            </div>
          </div>
        )}

        {/* Documentary Warehouse & Dispatch Hub Visual Context */}
        <div className="rounded-2xl overflow-hidden border border-[#9BE0B8] bg-[#E7FAEE] shadow-md grid grid-cols-1 md:grid-cols-2">
          <div className="aspect-[16/9] md:aspect-auto md:h-48 overflow-hidden">
            <SafeImage
              src="/assets/images/warehouse_cold_real.jpg"
              alt={t.facilityCaption}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="aspect-[16/9] md:aspect-auto md:h-48 overflow-hidden border-t md:border-t-0 md:border-l border-[#9BE0B8]">
            <SafeImage
              src="/assets/images/ops_center_real.jpg"
              alt={t.networkFooter}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <p className="text-center text-xs text-[#2B4C6B] mt-2 font-medium">{t.facilityCaption}</p>
      </div>
    </div>
  );
}
