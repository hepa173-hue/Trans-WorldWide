import React from 'react';
import { ServiceItem, Language } from '../types';
import { X, CheckCircle2, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onOpenQuoteWithService: (title: string) => void;
}

const MODAL_UI: Record<
  Language,
  {
    closeAria: string;
    techSheet: string;
    overviewTitle: string;
    metricsTitle: string;
    featuresTitle: string;
    specsTitle: string;
    closeBtn: string;
    quoteBtn: string;
  }
> = {
  ca: {
    closeAria: 'Tancar fitxa tècnica',
    techSheet: 'Fitxa Tècnica',
    overviewTitle: 'Visió General del Vector',
    metricsTitle: 'Mètriques Operatives de Rendiment',
    featuresTitle: 'Capacitats & Enginyeria de Flota',
    specsTitle: 'Especificacions Tècniques',
    closeBtn: 'Tancar',
    quoteBtn: 'Sol·licitar Cotització per aquest Vector',
  },
  es: {
    closeAria: 'Cerrar ficha técnica',
    techSheet: 'Ficha Técnica',
    overviewTitle: 'Visión General del Vector',
    metricsTitle: 'Métricas Operativas de Rendimiento',
    featuresTitle: 'Capacidades e Ingeniería de Flota',
    specsTitle: 'Especificaciones Técnicas',
    closeBtn: 'Cerrar',
    quoteBtn: 'Solicitar Cotización para este Vector',
  },
  en: {
    closeAria: 'Close technical datasheet',
    techSheet: 'Technical Datasheet',
    overviewTitle: 'Vector Overview',
    metricsTitle: 'Operational Performance Metrics',
    featuresTitle: 'Fleet Engineering & Capabilities',
    specsTitle: 'Technical Specifications',
    closeBtn: 'Close',
    quoteBtn: 'Request Quote for this Vector',
  },
};

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({
  service,
  onClose,
  onOpenQuoteWithService,
}) => {
  const { language } = useLanguage();
  if (!service) return null;

  const t = MODAL_UI[language];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F2942]/60 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-[#E7FAEE] text-[#0F2942] rounded-2xl border border-[#9BE0B8] max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-[#D9027D] hover:bg-[#B80069] text-white transition-colors cursor-pointer shadow-md"
          aria-label={t.closeAria}
        >
          <X className="w-5 h-5" />
        </button>

        {/* Hero Image within modal */}
        <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-[#CBE6FA]">
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F2942]/90 via-transparent to-black/30" />

          <div className="absolute bottom-6 left-6 right-6">
            <span className="text-xs uppercase tracking-widest text-white font-mono font-bold bg-[#D9027D] px-2.5 py-1 rounded">
              {service.category} · {t.techSheet}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-2">
              {service.title}
            </h2>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#D9027D] mb-2">
              {t.overviewTitle}
            </h3>
            <p className="text-sm sm:text-base text-[#1E3A5F] leading-relaxed">
              {service.detailedOverview}
            </p>
          </div>

          {/* Operational Metrics Grid */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F2942] mb-3">
              {t.metricsTitle}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {service.operationalMetrics.map((item) => (
                <div
                  key={item.metric}
                  className="p-4 rounded-xl bg-[#CBE6FA] border border-[#8EC5EC]"
                >
                  <div className="text-xs text-[#2B4C6B] leading-tight mb-1">{item.metric}</div>
                  <div className="text-2xl font-bold font-mono text-[#0F2942] tabular-nums">
                    {item.value} <span className="text-xs text-[#D9027D] font-sans font-bold">{item.unit}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Key Engineering Features */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F2942] mb-3">
              {t.featuresTitle}
            </h3>
            <ul className="space-y-2.5">
              {service.keyFeatures.map((feat, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-[#1E3A5F]">
                  <CheckCircle2 className="w-4 h-4 text-[#D9027D] shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Specifications Table */}
          <div className="pt-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F2942] mb-3">
              {t.specsTitle}
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#CBE6FA] p-4 rounded-xl border border-[#8EC5EC] text-xs">
              {service.specs.map((spec) => (
                <div key={spec.label} className="space-y-1">
                  <span className="text-[#2B4C6B]">{spec.label}</span>
                  <p className="text-[#0F2942] font-bold">{spec.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="pt-6 border-t border-[#9BE0B8] flex flex-col sm:flex-row items-center justify-between gap-4">
            <button
              onClick={onClose}
              className="w-full sm:w-auto px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#0F2942] bg-[#CBE6FA] hover:bg-[#B2D9F7] rounded-lg transition-colors cursor-pointer"
            >
              {t.closeBtn}
            </button>

            <button
              onClick={() => {
                onClose();
                onOpenQuoteWithService(service.title);
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-[#D9027D] hover:bg-[#B80069] rounded-lg transition-colors shadow-lg shadow-[#D9027D]/30 cursor-pointer"
            >
              <span>{t.quoteBtn}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
