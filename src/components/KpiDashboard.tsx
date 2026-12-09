import React, { useState, useEffect } from 'react';
import { Timer, Star, CheckCircle, TrendingUp } from 'lucide-react';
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
    syncNote: string;
    items: {
      label: string;
      unit: string;
      sub: string;
      trend: string;
      category: string;
    }[];
  }
> = {
  ca: {
    eyebrow1: 'Indicadors d’Activitat',
    eyebrow2: 'Control Operatiu',
    title: 'Mètriques de rendiment anual',
    subtitle: 'Resultats operatius consolidats entre les nostres delegacions de Barcelona, Madrid i Rotterdam.',
    syncNote: 'Dades auditades · Exercici 2026',
    items: [
      {
        label: 'Temps Mitjà de Lliurament Nacional',
        unit: 'h',
        sub: 'Rutes nocturnes entre plataformes peninsulars',
        trend: 'Servei en 24h garantit',
        category: 'Distribució',
      },
      {
        label: 'Índex de Satisfacció B2B',
        unit: '%',
        sub: 'Basat en 1.840 enquestes a clients corporatius',
        trend: '4.92 / 5.0 Valoració',
        category: 'Qualitat',
      },
      {
        label: 'Taxa de Puntualitat en Descàrrega',
        unit: '%',
        sub: 'Compliment de finestres horàries assignades',
        trend: 'Control de flota 24/7',
        category: 'ISO 9001',
      },
      {
        label: 'Volum Mensual de Càrrega',
        unit: 't',
        sub: 'Mercaderia paletitzada i contenidors gestionats',
        trend: '+14.8% creixement anual',
        category: 'Capacitat',
      },
    ],
  },
  es: {
    eyebrow1: 'Indicadores de Actividad',
    eyebrow2: 'Control Operativo',
    title: 'Métricas de rendimiento anual',
    subtitle: 'Resultados operativos consolidados entre nuestras delegaciones de Barcelona, Madrid y Róterdam.',
    syncNote: 'Datos auditados · Ejercicio 2026',
    items: [
      {
        label: 'Tiempo Medio de Entrega Nacional',
        unit: 'h',
        sub: 'Rutas nocturnas entre plataformas peninsulares',
        trend: 'Servicio 24h garantizado',
        category: 'Distribución',
      },
      {
        label: 'Índice de Satisfacción B2B',
        unit: '%',
        sub: 'Basado en 1.840 encuestas a clientes corporativos',
        trend: '4.92 / 5.0 Valoración',
        category: 'Calidad',
      },
      {
        label: 'Tasa de Puntualidad en Descarga',
        unit: '%',
        sub: 'Cumplimiento de ventanas horarias asignadas',
        trend: 'Control de flota 24/7',
        category: 'ISO 9001',
      },
      {
        label: 'Volumen Mensual de Carga',
        unit: 't',
        sub: 'Mercancía paletizada y contenedores gestionados',
        trend: '+14.8% crecimiento anual',
        category: 'Capacidad',
      },
    ],
  },
  en: {
    eyebrow1: 'Activity Benchmarks',
    eyebrow2: 'Operations Review',
    title: 'Annual performance metrics',
    subtitle: 'Consolidated operational performance across our Barcelona, Madrid, and Rotterdam depots.',
    syncNote: 'Audited figures · FY 2026',
    items: [
      {
        label: 'Average Domestic Delivery Time',
        unit: 'h',
        sub: 'Nightly scheduled linehaul across mainland depots',
        trend: '24h guaranteed lane',
        category: 'Linehaul',
      },
      {
        label: 'B2B Client Satisfaction',
        unit: '%',
        sub: 'Across 1,840 annual corporate shipper surveys',
        trend: '4.92 / 5.0 Rating',
        category: 'Quality',
      },
      {
        label: 'On-Time Dock Arrival',
        unit: '%',
        sub: 'Certified adherence to scheduled unloading slots',
        trend: '24/7 fleet dispatch',
        category: 'ISO 9001',
      },
      {
        label: 'Monthly Freight Volume',
        unit: 't',
        sub: 'Palletized road cargo and container shipments',
        trend: '+14.8% YoY volume',
        category: 'Capacity',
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
    const duration = 1200;
    const steps = 40;
    const interval = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      const ease = 1 - Math.pow(1 - progress, 3);

      setDeliveryHours(Number((18.4 * ease).toFixed(1)));
      setSatisfaction(Number((98.6 * ease).toFixed(1)));
      setPunctuality(Number((99.4 * ease).toFixed(1)));
      setMonthlyVolume(Math.round(48500 * ease));

      if (step >= steps) {
        clearInterval(timer);
        setDeliveryHours(18.4);
        setSatisfaction(98.6);
        setPunctuality(99.4);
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
    <section className="py-20 relative overflow-hidden transition-colors duration-300 bg-[#E6F1FC] text-[#0F2942] border-y border-[#C9DFF4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#D9027D] uppercase mb-3">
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

          <div className="text-xs font-mono text-[#0E4D92] font-bold shrink-0">
            {t.syncNote}
          </div>
        </div>

        {/* 4 Cards Grid in Crisp Ice Blue over Soft Corporate Blue Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.items.map((kpi, index) => {
            const Icon = icons[index];
            return (
              <div
                key={kpi.label}
                className="group relative rounded-2xl p-6 sm:p-7 border transition-colors duration-200 flex flex-col justify-between bg-[#F8FBFF] border-[#C9DFF4] hover:border-[#D9027D]"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-lg bg-[#EDF5FD] border border-[#C9DFF4] flex items-center justify-center text-[#D9027D]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[#2B4C6B] font-semibold">
                      {kpi.category}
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

                <div className="mt-6 pt-4 border-t border-[#C9DFF4] text-[11px] font-mono text-[#0E4D92] font-bold">
                  {kpi.trend}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
