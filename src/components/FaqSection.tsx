import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Language } from '../types';

type FaqCategoryKey = 'all' | 'logistics' | 'times' | 'rates' | 'sustainability';

interface FaqItem {
  id: string;
  categoryKey: Exclude<FaqCategoryKey, 'all'>;
  categoryLabel: string;
  question: string;
  answer: string;
}

const FAQS_BY_LANG: Record<Language, FaqItem[]> = {
  ca: [
    {
      id: 'temps-lliurament',
      categoryKey: 'times',
      categoryLabel: 'Terminis',
      question: 'Quins són els temps reals de trànsit nacional i internacional?',
      answer: 'Per a la distribució nacional peninsular oferim un servei de 24 hores laborables (amb rutes nocturnes de connexió). En trànsit internacional, els enviaments aeris operen en 24-48 hores i el transport marítim entre 5 i 18 dies segons port de destinació.',
    },
    {
      id: 'calcul-tarifes',
      categoryKey: 'rates',
      categoryLabel: 'Tarifes',
      question: 'Com es calculen les tarifes i quins conceptes inclouen?',
      answer: 'Calculem la tarifa segons cubicatge, pes brut real, requisits tèrmics (sec o refrigerat) i distància. Totes les ofertes inclouen assegurança bàsica de càrrega, documentació CMR/BL i accés al seguiment d’expedients.',
    },
    {
      id: 'cadena-fred',
      categoryKey: 'logistics',
      categoryLabel: 'Logística',
      question: 'Quin control garanteix el transport en cadena de fred?',
      answer: 'Disposem de semiremolcs frigorífics i furgonetes isotèrmiques capaces de mantenir rangs de -20°C a +15°C amb sondes calibrades que registren la temperatura durant tot el trajecte.',
    },
    {
      id: 'flota-sostenible',
      categoryKey: 'sustainability',
      categoryLabel: 'Sostenibilitat',
      question: 'Com acredita Trans Worldwide la reducció d’emissions?',
      answer: 'Lliurem un informe anual i mensual d’emissions conforme a la norma ISO 14064 basat en l’ús de furgonetes elèctriques urbanes, biocombustible HVO i consolidació de contenidors complets.',
    },
    {
      id: 'incidencies-duaneres',
      categoryKey: 'logistics',
      categoryLabel: 'Logística',
      question: 'Com es gestiona el despatx de duanes en enviaments fora de la UE?',
      answer: 'El nostre departament de comerç exterior compta amb autorització OEA i tramita el despatx d’importació o exportació de manera prèvia a l’arribada del vaixell o avió per evitar demores al port.',
    },
  ],
  es: [
    {
      id: 'temps-lliurament',
      categoryKey: 'times',
      categoryLabel: 'Plazos',
      question: '¿Cuáles son los tiempos reales de tránsito nacional e internacional?',
      answer: 'Para distribución nacional peninsular ofrecemos entregas en 24 horas laborables mediante líneas nocturnas entre plataformas. En tránsito internacional, la carga aérea opera en 24-48 horas y el transporte marítimo entre 5 y 18 días según puerto de destino.',
    },
    {
      id: 'calcul-tarifes',
      categoryKey: 'rates',
      categoryLabel: 'Tarifas',
      question: '¿Cómo se calculan las tarifas y qué conceptos incluyen?',
      answer: 'Calculamos la tarifa según cubicaje, peso bruto, requisitos térmicos y distancia. Todas las ofertas incluyen seguro básico de mercancía, documentación CMR/BL y acceso al seguimiento online.',
    },
    {
      id: 'cadena-fred',
      categoryKey: 'logistics',
      categoryLabel: 'Logística',
      question: '¿Qué control garantiza el transporte en cadena de frío?',
      answer: 'Disponemos de semirremolques frigoríficos y furgonetas isotérmicas capaces de mantener rangos de -20°C a +15°C con sondas calibradas que registran la temperatura durante todo el trayecto.',
    },
    {
      id: 'flota-sostenible',
      categoryKey: 'sustainability',
      categoryLabel: 'Sostenibilidad',
      question: '¿Cómo acredita Trans Worldwide la reducción de emisiones?',
      answer: 'Emitimos informes de emisiones bajo la norma ISO 14064 basados en nuestra flota urbana eléctrica, el uso de combustible renovable HVO y la consolidación de contenedores marítimos.',
    },
    {
      id: 'incidencies-duaneres',
      categoryKey: 'logistics',
      categoryLabel: 'Logística',
      question: '¿Cómo se gestiona el despacho aduanero en envíos fuera de la UE?',
      answer: 'Nuestro departamento de comercio exterior cuenta con certificación OEA y tramita la documentación antes de la llegada del buque o vuelo para evitar retenciones portuarias.',
    },
  ],
  en: [
    {
      id: 'temps-lliurament',
      categoryKey: 'times',
      categoryLabel: 'Transit Times',
      question: 'What are the actual domestic and international transit times?',
      answer: 'Domestic mainland linehaul delivers within 24 business hours via nightly hub connections. Internationally, air cargo delivers in 24-48 hours and ocean containers range from 5 to 18 days depending on port of discharge.',
    },
    {
      id: 'calcul-tarifes',
      categoryKey: 'rates',
      categoryLabel: 'Pricing',
      question: 'How are freight rates calculated and what is included?',
      answer: 'Rates are calculated from volumetric weight, gross weight, thermal profile, and distance. All quotes include standard cargo insurance, CMR/BL transit paperwork, and shipment tracking access.',
    },
    {
      id: 'cadena-fred',
      categoryKey: 'logistics',
      categoryLabel: 'Logistics',
      question: 'What controls apply to cold-chain freight?',
      answer: 'We operate calibrated reefer semi-trailers and insulated vans holding setpoints between -20°C and +15°C with continuous temperature logs downloadable upon delivery.',
    },
    {
      id: 'flota-sostenible',
      categoryKey: 'sustainability',
      categoryLabel: 'Sustainability',
      question: 'How does Trans Worldwide report CO₂ emission reductions?',
      answer: 'We provide monthly and annual ISO 14064 carbon reports reflecting urban electric van miles, renewable HVO tractor fuel usage, and consolidated container load factors.',
    },
    {
      id: 'incidencies-duaneres',
      categoryKey: 'logistics',
      categoryLabel: 'Logistics',
      question: 'How is customs clearance handled for non-EU shipments?',
      answer: 'Our licensed AEO customs desk files electronic import and export entries before vessel or aircraft arrival, preventing terminal dwell delays.',
    },
  ],
};

const FAQ_UI: Record<
  Language,
  {
    eyebrow1: string;
    eyebrow2: string;
    title: string;
    subtitle: string;
    categories: { key: FaqCategoryKey; label: string }[];
  }
> = {
  ca: {
    eyebrow1: 'Preguntes Freqüents',
    eyebrow2: 'Informació Operativa',
    title: 'Respostes clares sobre els nostres serveis',
    subtitle: 'Informació pràctica sobre terminis d’entrega, tarifació, cadena de fred i despatx de duanes.',
    categories: [
      { key: 'all', label: 'Tots' },
      { key: 'logistics', label: 'Logística' },
      { key: 'times', label: 'Terminis' },
      { key: 'rates', label: 'Tarifes' },
      { key: 'sustainability', label: 'Sostenibilitat' },
    ],
  },
  es: {
    eyebrow1: 'Preguntas Frecuentes',
    eyebrow2: 'Información Operativa',
    title: 'Respuestas claras sobre nuestros servicios',
    subtitle: 'Información práctica sobre plazos de entrega, tarifas, cadena de frío y gestión aduanera.',
    categories: [
      { key: 'all', label: 'Todos' },
      { key: 'logistics', label: 'Logística' },
      { key: 'times', label: 'Plazos' },
      { key: 'rates', label: 'Tarifas' },
      { key: 'sustainability', label: 'Sostenibilidad' },
    ],
  },
  en: {
    eyebrow1: 'Frequently Asked Questions',
    eyebrow2: 'Operational Guide',
    title: 'Clear answers regarding our freight operations',
    subtitle: 'Practical guidance on transit times, freight pricing, cold-chain compliance, and customs brokerage.',
    categories: [
      { key: 'all', label: 'All' },
      { key: 'logistics', label: 'Logistics' },
      { key: 'times', label: 'Transit Times' },
      { key: 'rates', label: 'Pricing' },
      { key: 'sustainability', label: 'Sustainability' },
    ],
  },
};

interface FaqSectionProps {
  isLightMode?: boolean;
}

export const FaqSection: React.FC<FaqSectionProps> = () => {
  const { language } = useLanguage();
  const [openId, setOpenId] = useState<string>('temps-lliurament');
  const [activeCategory, setActiveCategory] = useState<FaqCategoryKey>('all');

  const t = FAQ_UI[language];
  const faqs = FAQS_BY_LANG[language];

  const filteredFaqs = activeCategory === 'all'
    ? faqs
    : faqs.filter((f) => f.categoryKey === activeCategory);

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? '' : id);
  };

  return (
    <section className="py-24 relative overflow-hidden transition-colors duration-300 bg-[#CBE6FA] text-[#0F2942] border-b border-[#8EC5EC]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#D9027D] uppercase mb-3">
            <HelpCircle className="w-4 h-4 text-[#D9027D]" />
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

          {/* Filter tabs: Strong Magenta active */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
            {t.categories.map((cat) => (
              <button
                key={cat.key}
                type="button"
                onClick={() => setActiveCategory(cat.key)}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  activeCategory === cat.key
                    ? 'bg-[#D9027D] text-white shadow-sm'
                    : 'bg-[#E7FAEE] text-[#0F2942] hover:bg-[#DCF7E6] border border-[#9BE0B8]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Accordions Container in Very Light Green */}
        <div className="space-y-3.5">
          {filteredFaqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden bg-[#E7FAEE] ${
                  isOpen
                    ? 'border-[#D9027D] shadow-md ring-1 ring-[#D9027D]/30'
                    : 'border-[#9BE0B8] hover:border-[#D9027D]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <div className="space-y-1">
                    <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#D9027D] block">
                      {faq.categoryLabel}
                    </span>
                    <span className="font-bold text-sm sm:text-base text-[#0F2942] block">
                      {faq.question}
                    </span>
                  </div>

                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center transition-transform duration-200 shrink-0 ${
                      isOpen ? 'rotate-180 bg-[#D9027D] text-white' : 'bg-[#CBE6FA] text-[#0F2942]'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-2 text-xs sm:text-sm text-[#2B4C6B] leading-relaxed border-t border-[#9BE0B8] animate-in fade-in duration-200">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
