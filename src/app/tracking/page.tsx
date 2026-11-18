'use client';

import React, { useState } from 'react';
import {
  Search,
  Package,
  MapPin,
  Calendar,
  Truck,
  CheckCircle2,
  Clock,
  AlertCircle,
  Warehouse,
  ShieldCheck,
  RefreshCw,
  Building2,
} from 'lucide-react';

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

export default function TrackingPage() {
  const [trackingCodeInput, setTrackingCodeInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<TrackingRecord | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const performSearch = async (codeToSearch: string) => {
    const cleanCode = codeToSearch.trim();

    if (!cleanCode) {
      setErrorMessage('Si us plau, introdueix un codi de seguiment.');
      setResult(null);
      return;
    }

    setLoading(true);
    setErrorMessage(null);
    setResult(null);

    try {
      const response = await fetch(
        `${SHEETDB_API_URL}/search?tracking_code=${encodeURIComponent(cleanCode)}`
      );

      if (!response.ok) {
        throw new Error(`Error HTTP ${response.status}`);
      }

      const data = await response.json();

      if (Array.isArray(data) && data.length > 0 && data[0]) {
        setResult(data[0]);
        setErrorMessage(null);
      } else {
        setErrorMessage('Codi no trobat');
        setResult(null);
      }
    } catch {
      setErrorMessage('Codi no trobat');
      setResult(null);
    } finally {
      setLoading(false);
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

  // Helper to resolve fields flexibly from SheetDB columns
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
  const origen = result ? getField(result, 'origin', 'origen') || 'No especificat' : '';
  const desti = result ? getField(result, 'destination', 'desti', 'destí') || 'No especificat' : '';
  const eta = result ? getField(result, 'eta', 'data_prevista', 'data_entrega') || 'Pendent' : '';
  const ubicacio = result
    ? getField(result, 'location', 'ubicacio_actual', 'ubicació_actual', 'current_location') ||
      'No especificat'
    : '';
  const rawStatus = result ? getField(result, 'status', 'estat') || 'En trànsit' : '';

  // Barra de Progrés Visual (Timeline):
  // - 'Lliurat' -> 100% verda
  // - 'En trànsit' -> 50% blava
  // - 'En magatzem' -> 10%
  const normalizedStatus = rawStatus.toLowerCase().trim();
  let progressPercentage = 50;
  let progressColor = 'bg-blue-600';
  let badgeColor = 'bg-blue-500/15 text-blue-300 border-blue-500/40';
  let statusLabel = 'En trànsit';

  if (
    normalizedStatus.includes('lliurat') ||
    normalizedStatus.includes('entregat') ||
    normalizedStatus.includes('delivered')
  ) {
    progressPercentage = 100;
    progressColor = 'bg-emerald-500';
    badgeColor = 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40';
    statusLabel = 'Lliurat';
  } else if (
    normalizedStatus.includes('magatzem') ||
    normalizedStatus.includes('warehouse') ||
    normalizedStatus.includes('preparaci')
  ) {
    progressPercentage = 10;
    progressColor = 'bg-amber-500';
    badgeColor = 'bg-amber-500/15 text-amber-300 border-amber-500/40';
    statusLabel = 'En magatzem';
  } else {
    progressPercentage = 50;
    progressColor = 'bg-blue-600';
    badgeColor = 'bg-blue-500/15 text-blue-300 border-blue-500/40';
    statusLabel = rawStatus || 'En trànsit';
  }

  return (
    <div className="min-h-screen bg-[#051929] text-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 text-xs font-semibold uppercase tracking-[0.2em] mb-4">
            <Package className="w-3.5 h-3.5" />
            <span>Trans Worldwide · Seguiment d’Enviaments</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4">
            Localitza el teu enviament
          </h1>

          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Introdueix el teu codi d’expedició per consultar en temps real l’estat, la ubicació actual i la data prevista d’arribada.
          </p>

          {/* Quick search buttons for real records in SheetDB */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-5 text-xs text-slate-400">
            <span>Codis disponibles:</span>
            {['TRK-001', 'TRK-002', 'TRK-003'].map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => handleQuickSearch(code)}
                className="px-3 py-1 rounded-md bg-slate-800/80 hover:bg-slate-700 text-cyan-300 border border-slate-700 hover:border-cyan-400/50 font-mono text-[11px] transition-colors cursor-pointer"
              >
                {code}
              </button>
            ))}
          </div>
        </div>

        {/* Cercador */}
        <div className="bg-[#082238] p-4 sm:p-6 rounded-2xl border border-cyan-500/20 shadow-2xl mb-8">
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <Search className="w-5 h-5 text-slate-400" />
              </div>
              <input
                type="text"
                value={trackingCodeInput}
                onChange={(e) => setTrackingCodeInput(e.target.value)}
                placeholder="Escriu el codi d’enviament (ex: TRK-001)..."
                aria-label="Codi d'enviament"
                className="w-full pl-11 pr-4 py-3 bg-[#051522] border border-slate-700 rounded-xl text-white placeholder-slate-400 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-[#0A3D62] hover:bg-cyan-600 text-white font-semibold text-sm uppercase tracking-wider rounded-xl transition-all shadow-lg shadow-black/30 hover:shadow-cyan-500/20 active:scale-[0.98] cursor-pointer disabled:opacity-60 whitespace-nowrap"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-cyan-300" />
                  <span>Cercant...</span>
                </>
              ) : (
                <>
                  <Search className="w-4 h-4 text-cyan-300" />
                  <span>Cercar</span>
                </>
              )}
            </button>
          </form>

          <div className="flex items-center justify-between text-[11px] text-slate-400 mt-3 pt-3 border-t border-slate-800">
            <span className="flex items-center gap-1.5 font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Base de dades SheetDB connectada
            </span>
            <span className="hidden sm:inline text-slate-400">Trans Worldwide Telemetry</span>
          </div>
        </div>

        {/* Missatge d'error vermell: 'Codi no trobat' */}
        {errorMessage && (
          <div
            role="alert"
            className="mb-8 p-4 rounded-xl bg-red-950/60 border border-red-500/60 text-red-200 flex items-center gap-3 shadow-lg"
          >
            <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
            <div>
              <p className="text-sm font-bold text-red-200">{errorMessage}</p>
              {errorMessage === 'Codi no trobat' && (
                <p className="text-xs text-red-300/80 mt-0.5">
                  No s’ha trobat cap enviament amb aquest codi a la base de dades.
                </p>
              )}
            </div>
          </div>
        )}

        {/* Targeta de Resultats */}
        {result && (
          <div className="bg-gradient-to-b from-[#09253d] to-[#061826] rounded-2xl border border-cyan-500/30 p-6 sm:p-8 shadow-2xl space-y-6">
            {/* Top Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
              <div>
                <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold block mb-1">
                  Codi d’Expedició
                </span>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-2xl sm:text-3xl font-mono font-bold text-white tracking-wide">
                    {trackingCode}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${badgeColor}`}>
                    {statusLabel}
                  </span>
                  {clientName && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-white/5 text-slate-200 border border-white/10">
                      <Building2 className="w-3.5 h-3.5 text-cyan-400" />
                      {clientName}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-300 bg-black/30 px-3.5 py-2 rounded-lg border border-white/10 self-start sm:self-auto">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Expedient verificat</span>
              </div>
            </div>

            {/* Barra de Progrés Visual (Timeline) */}
            <div className="space-y-3 pt-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-2">
                  <Clock className="w-4 h-4 text-cyan-400" />
                  Estat del Trànsit (Timeline)
                </span>
                <span className="font-mono font-bold text-cyan-300">{progressPercentage}%</span>
              </div>

              <div className="relative w-full h-4 bg-slate-900 rounded-full overflow-hidden p-0.5 border border-slate-700">
                <div
                  className={`h-full rounded-full transition-all duration-700 ease-out ${progressColor}`}
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>

              <div className="grid grid-cols-3 text-xs pt-1">
                <div className="text-left space-y-0.5">
                  <span className="font-semibold text-slate-200 flex items-center gap-1">
                    <Warehouse className="w-3.5 h-3.5 text-amber-400" />
                    En magatzem
                  </span>
                  <span className="text-[11px] text-slate-400 font-mono">10%</span>
                </div>

                <div className="text-center space-y-0.5">
                  <span className="font-semibold text-slate-200 flex items-center justify-center gap-1">
                    <Truck className="w-3.5 h-3.5 text-blue-400" />
                    En trànsit
                  </span>
                  <span className="text-[11px] text-slate-400 font-mono">50%</span>
                </div>

                <div className="text-right space-y-0.5">
                  <span className="font-semibold text-slate-200 flex items-center justify-end gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    Lliurat
                  </span>
                  <span className="text-[11px] text-slate-400 font-mono">100%</span>
                </div>
              </div>
            </div>

            {/* Targeta neta amb Origen, Destí, Data prevista (ETA) i Ubicació actual */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4">
              <div className="p-4 rounded-xl bg-[#051522] border border-slate-800 space-y-1.5">
                <div className="flex items-center gap-2 text-slate-400 text-xs">
                  <MapPin className="w-4 h-4 text-cyan-400" />
                  <span className="font-semibold uppercase tracking-wider">Origen</span>
                </div>
                <p className="text-sm font-semibold text-white leading-snug">{origen}</p>
              </div>

              <div className="p-4 rounded-xl bg-[#051522] border border-slate-800 space-y-1.5">
                <div className="flex items-center gap-2 text-slate-400 text-xs">
                  <MapPin className="w-4 h-4 text-emerald-400" />
                  <span className="font-semibold uppercase tracking-wider">Destí</span>
                </div>
                <p className="text-sm font-semibold text-white leading-snug">{desti}</p>
              </div>

              <div className="p-4 rounded-xl bg-[#051522] border border-slate-800 space-y-1.5">
                <div className="flex items-center gap-2 text-slate-400 text-xs">
                  <Calendar className="w-4 h-4 text-purple-400" />
                  <span className="font-semibold uppercase tracking-wider">Data Prevista (ETA)</span>
                </div>
                <p className="text-sm font-semibold text-cyan-300 font-mono leading-snug">{eta}</p>
              </div>

              <div className="p-4 rounded-xl bg-[#051522] border border-slate-800 space-y-1.5">
                <div className="flex items-center gap-2 text-slate-400 text-xs">
                  <Truck className="w-4 h-4 text-amber-400" />
                  <span className="font-semibold uppercase tracking-wider">Ubicació Actual</span>
                </div>
                <p className="text-sm font-semibold text-white leading-snug">{ubicacio}</p>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-2 border-t border-slate-800">
              <span>Trans Worldwide Global Logistics Network</span>
              <span className="font-mono text-cyan-400 text-[11px]">Sincronitzat amb SheetDB</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
