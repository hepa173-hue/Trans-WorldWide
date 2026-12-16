'use client';

import React, { useState, useRef, useEffect } from 'react';
import {
  Search,
  AlertCircle,
  RefreshCw,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth, readStoredUser } from '../../context/AuthContext';
import { Language, SheetTrackingRecord, UserProfile } from '../../types';
import { SafeImage } from '../../components/SafeImage';
import { ShipmentResultCard } from '../../components/ShipmentResultCard';
import {
  SHEETDB_BASE_URL,
  findLinkedProfileForShipment,
  findShipmentsForUser,
  isShipmentOwnedByUser,
} from '../../utils/trackingSync';

export type TrackingRecord = SheetTrackingRecord;

const TRACKING_COPY: Record<
  Language,
  {
    eyebrow: string;
    title: string;
    subtitle: string;
    placeholder: string;
    searchAria: string;
    searching: string;
    searchBtn: string;
    dbConnected: string;
    emptyInputError: string;
    notFoundError: string;
    notFoundDetail: string;
    forbiddenError: string;
    forbiddenDetail: string;
    networkFooter: string;
    facilityCaption: string;
  }
> = {
  ca: {
    eyebrow: 'Trans Worldwide · Seguiment d’Enviaments',
    title: 'Localitza el teu enviament',
    subtitle: 'Introdueix el teu codi d’expedició per consultar en temps real l’estat, la ubicació actual, la data prevista i el perfil del client associat.',
    placeholder: 'Escriu el teu codi d’enviament...',
    searchAria: "Codi d'enviament",
    searching: 'Cercant...',
    searchBtn: 'Cercar',
    dbConnected: 'Base de dades SheetDB connectada',
    emptyInputError: 'Si us plau, introdueix un codi de seguiment.',
    notFoundError: 'Codi no trobat',
    notFoundDetail: 'No s’ha trobat cap enviament amb aquest codi a la base de dades.',
    forbiddenError: 'Aquest enviament no pertany al teu usuari',
    forbiddenDetail: 'Amb la sessió iniciada només pots consultar els enviaments vinculats al teu compte.',
    networkFooter: 'Trans Worldwide Logistics · Control de Trànsit',
    facilityCaption: 'Magatzem de classificació i lectura de codis · Zona Franca Barcelona',
  },
  es: {
    eyebrow: 'Trans Worldwide · Seguimiento de Envíos',
    title: 'Localiza tu envío',
    subtitle: 'Introduce tu código de expedición para consultar en tiempo real el estado, la ubicación actual, la fecha prevista y el perfil del cliente asociado.',
    placeholder: 'Escribe tu código de envío...',
    searchAria: 'Código de envío',
    searching: 'Buscando...',
    searchBtn: 'Buscar',
    dbConnected: 'Base de datos SheetDB conectada',
    emptyInputError: 'Por favor, introduce un código de seguimiento.',
    notFoundError: 'Código no encontrado',
    notFoundDetail: 'No se ha encontrado ningún envío con este código en la base de datos.',
    forbiddenError: 'Este envío no pertenece a tu usuario',
    forbiddenDetail: 'Con la sesión iniciada solo puedes consultar los envíos vinculados a tu cuenta.',
    networkFooter: 'Trans Worldwide Logistics · Control de Tránsito',
    facilityCaption: 'Almacén de clasificación y lectura de expediciones · Zona Franca Barcelona',
  },
  en: {
    eyebrow: 'Trans Worldwide · Shipment Tracking',
    title: 'Track your shipment',
    subtitle: 'Enter your dispatch reference code to check live shipment status, current hub location, estimated delivery date, and the linked client profile.',
    placeholder: 'Enter your tracking code...',
    searchAria: 'Tracking code',
    searching: 'Searching...',
    searchBtn: 'Track',
    dbConnected: 'SheetDB database connected',
    emptyInputError: 'Please enter a tracking code.',
    notFoundError: 'Tracking code not found',
    notFoundDetail: 'No shipment matching that reference code was found in our database.',
    forbiddenError: 'Shipment not linked to your account',
    forbiddenDetail: 'While signed in, you can only view shipments assigned to your user.',
    networkFooter: 'Trans Worldwide Logistics · Transit Desk',
    facilityCaption: 'Cross-dock warehouse & dispatch sorting hub · Zona Franca Barcelona',
  },
};

export default function TrackingPage() {
  const { language } = useLanguage();
  const { user } = useAuth();
  const [trackingCodeInput, setTrackingCodeInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SheetTrackingRecord | null>(null);
  const [linkedProfile, setLinkedProfile] = useState<UserProfile | null>(null);
  const [errorKey, setErrorKey] = useState<'empty' | 'not_found' | 'forbidden' | null>(null);
  const [hasManualSearch, setHasManualSearch] = useState(false);
  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  // If user is already logged in and hasn't manually searched a different code, auto-load their linked shipment
  useEffect(() => {
    if (hasManualSearch) return;
    if (!user) {
      setResult(null);
      setLinkedProfile(null);
      return;
    }

    const controller = new AbortController();
    setLoading(true);
    setErrorKey(null);

    findShipmentsForUser(user, controller.signal)
      .then((matched) => {
        if (controller.signal.aborted) return;
        if (matched.length > 0) {
          setResult(matched[0]);
          setLinkedProfile(user);
        }
      })
      .catch(() => {
        // Silent fallback: user can still search manually by code
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => {
      controller.abort();
    };
  }, [user, hasManualSearch]);

  const t = TRACKING_COPY[language];

  const performSearch = async (codeToSearch: string) => {
    const cleanCode = codeToSearch.trim();
    setHasManualSearch(true);

    if (!cleanCode) {
      setErrorKey('empty');
      setResult(null);
      setLinkedProfile(null);
      return;
    }

    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;
    const timeoutId = setTimeout(() => controller.abort(), 12000);

    setLoading(true);
    setErrorKey(null);
    setResult(null);
    setLinkedProfile(null);

    try {
      const response = await fetch(
        `${SHEETDB_BASE_URL}/search?tracking_code=${encodeURIComponent(cleanCode)}`,
        { cache: 'no-store', signal: controller.signal }
      );

      if (!response.ok) {
        throw new Error(`Error HTTP ${response.status}`);
      }

      const data = await response.json();

      if (controller.signal.aborted) return;

      if (Array.isArray(data) && data.length > 0 && data[0]) {
        const matchedShipment = data[0] as SheetTrackingRecord;
        const matchedProfile = await findLinkedProfileForShipment(
          matchedShipment,
          controller.signal
        ).catch(() => null);

        if (controller.signal.aborted) return;

        const activeUser = user || readStoredUser();
        if (activeUser && !isShipmentOwnedByUser(matchedShipment, activeUser, matchedProfile)) {
          setResult(null);
          setLinkedProfile(null);
          setErrorKey('forbidden');
          return;
        }

        setResult(matchedShipment);
        setLinkedProfile(matchedProfile);
        setErrorKey(null);
      } else {
        setErrorKey('not_found');
        setResult(null);
        setLinkedProfile(null);
      }
    } catch (err) {
      if ((err as Error)?.name === 'AbortError' && abortControllerRef.current !== controller) {
        return;
      }
      setErrorKey('not_found');
      setResult(null);
      setLinkedProfile(null);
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

  return (
    <div className="min-h-[82vh] bg-[#EFF6FC] text-[#0F2942] py-16 px-4 sm:px-6 lg:px-8">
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
        </div>

        {/* Cercador in Crisp Ice Blue + Strong Magenta Button */}
        <div className="bg-[#F8FBFF] p-4 sm:p-6 rounded-2xl border border-[#C9DFF4] shadow-lg mb-8">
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
                className="w-full pl-11 pr-4 py-3 bg-white border border-[#C9DFF4] rounded-xl text-[#0F2942] placeholder-slate-400 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-[#D9027D] focus:border-transparent transition-all"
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

          <div className="flex items-center justify-between text-[11px] text-[#2B4C6B] mt-3 pt-3 border-t border-[#C9DFF4]">
            <span className="font-mono font-semibold text-[#0E4D92]">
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
                {errorKey === 'empty'
                  ? t.emptyInputError
                  : errorKey === 'forbidden'
                  ? t.forbiddenError
                  : t.notFoundError}
              </p>
              {errorKey === 'not_found' && (
                <p className="text-xs text-red-600 mt-0.5">
                  {t.notFoundDetail}
                </p>
              )}
              {errorKey === 'forbidden' && (
                <p className="text-xs text-red-600 mt-0.5">
                  {t.forbiddenDetail}
                </p>
              )}
            </div>
          </div>
        )}

        {/* Targeta de Resultats + Perfil del Client Associat */}
        {result && (
          <div className="mb-8">
            <ShipmentResultCard
              record={result}
              fallbackCode={trackingCodeInput}
              linkedProfile={linkedProfile}
            />
          </div>
        )}

        {/* Documentary Warehouse & Dispatch Hub Visual Context */}
        <div className="rounded-2xl overflow-hidden border border-[#C9DFF4] bg-[#F8FBFF] shadow-md grid grid-cols-1 md:grid-cols-2">
          <div className="aspect-[16/9] md:aspect-auto md:h-48 overflow-hidden">
            <SafeImage
              src="/assets/images/warehouse_cold_real.jpg"
              alt={t.facilityCaption}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="aspect-[16/9] md:aspect-auto md:h-48 overflow-hidden border-t md:border-t-0 md:border-l border-[#C9DFF4]">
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
