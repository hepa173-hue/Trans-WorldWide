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
      categoryLabel: 'Temps',
      question: 'Quins són els temps reals de trànsit nacional i internacional?',
      answer: 'Per a la distribució nacional peninsular disposem d’un servei garantit inferior a 24 hores (amb opció express nocturna < 12 hores). En trànsit internacional, els corredors aeris prioritaris operen en 24-48 hores i els corredors multimodals marítims d’alta eficiència entre 5 i 11 dies segons destinació.',
    },
    {
      id: 'calcul-tarifes',
      categoryKey: 'rates',
      categoryLabel: 'Tarifes',
      question: 'Com es calculen les tarifes i quins conceptes inclouen?',
      answer: 'El nostre sistema calcula automàticament la tarifa segons volum cubat, pes brut real, tipologia de càrrega (estàndard, refrigerada o fràgil) i modalitat de seguiment telemàtic. Totes les cotitzacions inclouen assegurança bàsica a tot risc, gestió digitalitzada de documents de trànsit i accés complet a la plataforma de telemetria en directe.',
    },
    {
      id: 'cadena-fred',
      categoryKey: 'logistics',
      categoryLabel: 'Logística',
      question: 'Quin nivell de precisió garanteix el transport en cadena de fred?',
      answer: 'Comptem amb contenidors isotèrmics actius i furgonetes amb doble evaporador capaços de mantenir rangs des de -20°C fins a +15°C amb una desviació màxima inferior a 0.5°C. Els sensors IOT transmeten la lectura cinètica i tèrmica cada 3 segons.',
    },
    {
      id: 'flota-sostenible',
      categoryKey: 'sustainability',
      categoryLabel: 'Sostenibilitat',
      question: 'Com audita Trans Worldwide l’estalvi d’emissions de CO₂?',
      answer: 'Generem un certificat mensual d’estalvi d’emissions auditable sota la norma ISO 14064 per a cada client. La nostra flota utilitza electricitat 100% renovable certificada d’origen i vaixells híbrids amb propulsió assistida per veles rígides automatitzades.',
    },
    {
      id: 'incidencies-duaneres',
      categoryKey: 'logistics',
      categoryLabel: 'Logística',
      question: 'Com s’agilitza el despatx de duanes en enviaments transoceànics?',
      answer: 'Disposem d’autorització OEA (Operador Econòmic Autoritzat) i sistemes de transmissió prèvia de dades que permeten la validació documental mentre la mercaderia encara és en trànsit marítim o aeri, eliminant demores a molls portuaris.',
    },
  ],
  es: [
    {
      id: 'temps-lliurament',
      categoryKey: 'times',
      categoryLabel: 'Tiempos',
      question: '¿Cuáles son los tiempos reales de tránsito nacional e internacional?',
      answer: 'Para distribución nacional peninsular ofrecemos un servicio garantizado inferior a 24 horas (con opción exprés nocturna < 12 horas). En tránsito internacional, los corredores aéreos prioritarios operan en 24-48 horas y los multimodales marítimos entre 5 y 11 días según destino.',
    },
    {
      id: 'calcul-tarifes',
      categoryKey: 'rates',
      categoryLabel: 'Tarifas',
      question: '¿Cómo se calculan las tarifas y qué conceptos incluyen?',
      answer: 'Nuestro sistema calcula la tarifa según volumen cubicado, peso bruto real, tipología de carga (estándar, refrigerada o frágil) y modalidad telemática. Todas las cotizaciones incluyen seguro básico, despacho documental digital y acceso al portal de telemetría en vivo.',
    },
    {
      id: 'cadena-fred',
      categoryKey: 'logistics',
      categoryLabel: 'Logística',
      question: '¿Qué nivel de precisión garantiza el transporte en cadena de frío?',
      answer: 'Disponemos de contenedores isotérmicos activos capaces de mantener rangos de -20°C a +15°C con una desviación inferior a 0.5°C. Los sensores IOT transmiten la lectura térmica y cinética cada 3 segundos.',
    },
    {
      id: 'flota-sostenible',
      categoryKey: 'sustainability',
      categoryLabel: 'Sostenibilidad',
      question: '¿Cómo audita Trans Worldwide el ahorro de emisiones de CO₂?',
      answer: 'Emitimos un certificado mensual de ahorro de emisiones auditable bajo la norma ISO 14064 para cada cliente. Nuestra flota utiliza electricidad 100% renovable certificada y buques híbridos asistidos por velas rígidas.',
    },
    {
      id: 'incidencies-duaneres',
      categoryKey: 'logistics',
      categoryLabel: 'Logística',
      question: '¿Cómo se agiliza el despacho de aduanas en envíos transoceánicos?',
      answer: 'Contamos con acreditación OEA (Operador Económico Autorizado) y sistemas de pre-validación documental mientras la carga continúa en tránsito, eliminando demoras portuarias.',
    },
  ],
  en: [
    {
      id: 'temps-lliurament',
      categoryKey: 'times',
      categoryLabel: 'Transit Times',
      question: 'What are the actual domestic and international transit times?',
      answer: 'Domestic mainland routes guarantee delivery under 24 hours (with overnight express under 12 hours). Internationally, priority air corridors deliver in 24-48 hours and hybrid ocean lanes take 5 to 11 days depending on destination.',
    },
    {
      id: 'calcul-tarifes',
      categoryKey: 'rates',
      categoryLabel: 'Pricing',
      question: 'How are freight rates calculated and what is included?',
      answer: 'Pricing is calculated automatically based on volumetric weight, gross tonnage, cargo class (standard, refrigerated, or fragile), and telemetry tier. Every quote includes standard cargo insurance, digital transit documentation, and live telemetry portal access.',
    },
    {
      id: 'cadena-fred',
      categoryKey: 'logistics',
      categoryLabel: 'Logistics',
      question: 'What thermal accuracy does your cold-chain service guarantee?',
      answer: 'Our active isothermal containers and dual-evaporator vans hold setpoints from -20°C to +15°C within a +/- 0.5°C tolerance, streaming IoT temperature and shock telemetry every 3 seconds.',
    },
    {
      id: 'flota-sostenible',
      categoryKey: 'sustainability',
      categoryLabel: 'Sustainability',
      question: 'How does Trans Worldwide audit CO₂ emission savings?',
      answer: 'We issue monthly ISO 14064 auditable emissions reduction reports per client account. Our fleet operates on certified 100% renewable electricity and automated wind-hybrid maritime vessels.',
    },
    {
      id: 'incidencies-duaneres',
      categoryKey: 'logistics',
      categoryLabel: 'Logistics',
      question: 'How is customs clearance expedited for transoceanic freight?',
      answer: 'We hold AEO (Authorized Economic Operator) certification and run pre-arrival digital customs transmission while freight is still airborne or at sea, eliminating port dwell bottlenecks.',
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
    eyebrow2: 'Knowledge Base',
    title: 'Respostes clares a qüestions operatives',
    subtitle: 'Tot el que necessites saber sobre la contractació de vectors, temps d’entrega, telemetria i tarifació.',
    categories: [
      { key: 'all', label: 'Tots' },
      { key: 'logistics', label: 'Logística' },
      { key: 'times', label: 'Temps' },
      { key: 'rates', label: 'Tarifes' },
      { key: 'sustainability', label: 'Sostenibilitat' },
    ],
  },
  es: {
    eyebrow1: 'Preguntas Frecuentes',
    eyebrow2: 'Base de Conocimiento',
    title: 'Respuestas claras a cuestiones operativas',
    subtitle: 'Todo lo que necesitas saber sobre contratación de vectores, plazos de entrega, telemetría y tarifas.',
    categories: [
      { key: 'all', label: 'Todos' },
      { key: 'logistics', label: 'Logística' },
      { key: 'times', label: 'Tiempos' },
      { key: 'rates', label: 'Tarifas' },
      { key: 'sustainability', label: 'Sostenibilidad' },
    ],
  },
  en: {
    eyebrow1: 'Frequently Asked Questions',
    eyebrow2: 'Knowledge Base',
    title: 'Clear answers to operational questions',
    subtitle: 'Everything you need to know regarding freight booking, transit lead times, telemetry, and rate structures.',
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
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.25em] text-[#D9027D] uppercase mb-3">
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
                    ? 'bg-[#D9027D] text-white shadow-md shadow-[#D9027D]/25'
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
                className={`rounded-2xl border transition-all duration-300 overflow-hidden bg-[#E7FAEE] ${
                  isOpen
                    ? 'border-[#D9027D] shadow-lg ring-1 ring-[#D9027D]/30'
                    : 'border-[#9BE0B8] hover:border-[#D9027D]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded bg-[#CBE6FA] text-[#0F2942] border border-[#8EC5EC]">
                      {faq.categoryLabel}
                    </span>
                    <span className="font-bold text-sm sm:text-base text-[#0F2942]">
                      {faq.question}
                    </span>
                  </div>

                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center transition-transform duration-300 shrink-0 ${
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
