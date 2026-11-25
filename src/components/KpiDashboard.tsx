import React, { useState, useEffect } from 'react';
import { Timer, Star, CheckCircle, TrendingUp, Activity } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Language } from '../types';

interface KpiDashboardProps {
  isLightMode?: boolean;
}

const KPI_COPY: Record<
  Language,
  {
    eyebrow1: string;
    eyebrow2: string;
    title: string;
    subtitle: string;
    syncBadge: string;
    indexLabel: string;
    items: {
      label: string;
      unit: string;
      sub: string;
      trend: string;
      badge: string;
    }[];
  }
> = {
  ca: {
    eyebrow1: 'Panell de KPI en Temps Real',
    eyebrow2: 'Telemetria Central',
    title: 'Mètriques de rendiment operatiu',
    subtitle: 'Dades agregades en viu procedents de la xarxa de satèl·lits i centres logístics automatitzats de Trans Worldwide.',
    syncBadge: 'Sincronitzat amb Hubs BCN / RTM',
    indexLabel: 'Índex',
    items: [
      {
        label: 'Temps Mitjà de Lliurament',
        unit: 'h',
        sub: 'Reducció del 34% vs. mitjana del sector',
        trend: '+12.5% velocitat',
        badge: 'SLA Express',
      },
      {
        label: 'Índex de Satisfacció B2B',
        unit: '%',
        sub: 'Basat en 1.840 auditories corporatives',
        trend: '4.98 / 5.0 Global',
        badge: 'Excel·lència',
      },
      {
        label: 'Taxa de Puntualitat Garantida',
        unit: '%',
        sub: 'Compliment de finestres horàries certificades',
        trend: 'Zero incidències crítiques',
        badge: 'Auditada ISO 9001',
      },
      {
        label: 'Volum Mensual de Càrrega',
        unit: 't',
        sub: 'Mercaderia mobilitzada en trànsit actiu',
        trend: '+18.2% creixement 2026',
        badge: 'Capacitat Neta',
      },
    ],
  },
  es: {
    eyebrow1: 'Panel KPI en Tiempo Real',
    eyebrow2: 'Telemetría Central',
    title: 'Métricas de rendimiento operativo',
    subtitle: 'Datos agregados en vivo procedentes de la red satelital y centros logísticos automatizados de Trans Worldwide.',
    syncBadge: 'Sincronizado con Hubs BCN / RTM',
    indexLabel: 'Índice',
    items: [
      {
        label: 'Tiempo Medio de Entrega',
        unit: 'h',
        sub: 'Reducción del 34% vs. media del sector',
        trend: '+12.5% velocidad',
        badge: 'SLA Express',
      },
      {
        label: 'Índice de Satisfacción B2B',
        unit: '%',
        sub: 'Basado en 1.840 auditorías corporativas',
        trend: '4.98 / 5.0 Global',
        badge: 'Excelencia',
      },
      {
        label: 'Tasa de Puntualidad Garantizada',
        unit: '%',
        sub: 'Cumplimiento de ventanas horarias certificadas',
        trend: 'Cero incidencias críticas',
        badge: 'Auditada ISO 9001',
      },
      {
        label: 'Volumen Mensual de Carga',
        unit: 't',
        sub: 'Mercancía movilizada en tránsito activo',
        trend: '+18.2% crecimiento 2026',
        badge: 'Capacidad Neta',
      },
    ],
  },
  en: {
    eyebrow1: 'Real-Time KPI Dashboard',
    eyebrow2: 'Central Telemetry',
    title: 'Operational performance metrics',
    subtitle: 'Live aggregated telemetry from Trans Worldwide satellite networks and automated logistics hubs.',
    syncBadge: 'Synced with BCN / RTM Hubs',
    indexLabel: 'Index',
    items: [
      {
        label: 'Average Delivery Time',
        unit: 'h',
        sub: '34% faster than industry benchmark',
        trend: '+12.5% velocity',
        badge: 'Express SLA',
      },
      {
        label: 'B2B Satisfaction Index',
        unit: '%',
        sub: 'Based on 1,840 corporate audits',
        trend: '4.98 / 5.0 Global',
        badge: 'Excellence',
      },
      {
        label: 'Guaranteed On-Time Rate',
        unit: '%',
        sub: 'Certified delivery window compliance',
        trend: 'Zero critical incidents',
        badge: 'ISO 9001 Audited',
      },
      {
        label: 'Monthly Cargo Volume',
        unit: 't',
        sub: 'Freight mobilized in active transit',
        trend: '+18.2% growth 2026',
        badge: 'Net Capacity',
      },
    ],
  },
};

export const KpiDashboard: React.FC<KpiDashboardProps> = () => {
  const { language } = useLanguage();
  const [deliveryHours, setDeliveryHours] = useState(0);
  const [satisfaction, setSatisfaction] = useState(0);
  const [punctuality, setPunctuality] = useState(0);
  const [monthlyVolume, setMonthlyVolume] = useState(0);

  useEffect(() => {
    const duration = 1800;
    const steps = 60;
    const interval = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      const ease = 1 - Math.pow(1 - progress, 3);

      setDeliveryHours(Number((18.4 * ease).toFixed(1)));
      setSatisfaction(Number((99.2 * ease).toFixed(1)));
      setPunctuality(Number((99.85 * ease).toFixed(2)));
      setMonthlyVolume(Math.round(48500 * ease));

      if (step >= steps) {
        clearInterval(timer);
        setDeliveryHours(18.4);
        setSatisfaction(99.2);
        setPunctuality(99.85);
        setMonthlyVolume(48500);
      }
    }, interval);

    return () => clearInterval(timer);
  }, []);

  const t = KPI_COPY[language];
  const icons = [Timer, Star, CheckCircle, TrendingUp];
  const values = [
    `${deliveryHours}`,
    `${satisfaction}`,
    `${punctuality}`,
    monthlyVolume.toLocaleString(),
  ];

  return (
    <section className="py-20 relative overflow-hidden transition-colors duration-300 bg-[#DCF7E6] text-[#0F2942] border-y border-[#9BE0B8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-bold tracking-[0.25em] text-[#D9027D] uppercase mb-3">
              <Activity className="w-4 h-4 text-[#D9027D] animate-pulse" />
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

          <div className="flex items-center gap-3 text-xs font-mono py-2 px-3.5 rounded-lg border bg-[#CBE6FA] border-[#8EC5EC] shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-[#16A34A] animate-ping" />
            <span className="text-[#0F2942] font-bold uppercase">{t.syncBadge}</span>
          </div>
        </div>

        {/* 4 Cards Grid in Pastel Blue over Very Light Green Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.items.map((kpi, index) => {
            const Icon = icons[index];
            return (
              <div
                key={kpi.label}
                className="group relative rounded-2xl p-6 sm:p-7 border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl flex flex-col justify-between overflow-hidden cursor-default bg-[#CBE6FA] border-[#8EC5EC] hover:border-[#D9027D]"
              >
                <div className="absolute -right-12 -top-12 w-32 h-32 rounded-full bg-[#E7FAEE]/60 blur-2xl transition-all duration-500 pointer-events-none" />

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-[#E7FAEE] border border-[#9BE0B8] flex items-center justify-center text-[#D9027D] group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded bg-[#E7FAEE] text-[#0F2942] border border-[#9BE0B8] font-semibold">
                      {kpi.badge}
                    </span>
                  </div>

                  <div className="text-3xl sm:text-4xl font-bold font-mono text-[#0F2942] tracking-tight tabular-nums mb-1 flex items-baseline gap-1">
                    <span>{values[index]}</span>
                    <span className="text-base font-sans font-semibold text-[#D9027D]">{kpi.unit}</span>
                  </div>

                  <h3 className="text-sm font-bold text-[#0F2942] mb-2 leading-snug">
                    {kpi.label}
                  </h3>

                  <p className="text-xs leading-relaxed text-[#2B4C6B]">
                    {kpi.sub}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#8EC5EC] flex items-center justify-between text-[11px] font-mono">
                  <span className="text-[#15803D] font-bold">{kpi.trend}</span>
                  <span className="text-[#2B4C6B]">{t.indexLabel} #{index + 1}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
