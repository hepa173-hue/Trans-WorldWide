import React from 'react';
import { X, ShieldAlert } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Language } from '../types';

interface LegalModalProps {
  type: 'avis' | 'privacitat' | 'cookies' | null;
  onClose: () => void;
}

const LEGAL_COPY: Record<
  Language,
  {
    closeAria: string;
    eyebrow: string;
    understood: string;
    content: {
      avis: { title: string; subtitle: string; text: string[] };
      privacitat: { title: string; subtitle: string; text: string[] };
      cookies: { title: string; subtitle: string; text: string[] };
    };
  }
> = {
  ca: {
    closeAria: 'Tancar avís legal',
    eyebrow: 'Web de prova generada en l’àmbit estudiantil',
    understood: 'Entès',
    content: {
      avis: {
        title: 'Avís Legal (Context Estudiantil)',
        subtitle: 'Informació identificativa i marc legal de simulació',
        text: [
          'Aquest lloc web correspon exclusivament a una prova i projecte pràctic generat en l’àmbit estudiantil i acadèmic.',
          'L’empresa "Trans Worldwide" i totes les marques, serveis, rutes, tarifes i especificacions tècniques descrites en aquesta plataforma són de caràcter estrictament fictici, sense vinculació comercial ni mercantil real.',
          'Les dades de contacte, identificadors d’expedient i adreces físiques han estat creades per a fins didàctics de desenvolupament web i disseny d’interfícies digitals.',
        ],
      },
      privacitat: {
        title: 'Política de Privacitat',
        subtitle: 'Protecció de dades per a entorns de laboratori acadèmic',
        text: [
          'En compliment del marc de simulació acadèmica, s’informa que aquesta web educativa no realitza tractament comercial ni segmentació publicitària.',
          'No es recopilen dades de caràcter personal real amb finalitats comercials.',
          'L’usuari pot utilitzar dades figurades en totes les interaccions del formulari per comprovar el disseny i funcionament de la interfície.',
        ],
      },
      cookies: {
        title: 'Política de Cookies',
        subtitle: 'Informació sobre galetes i emmagatzematge local',
        text: [
          'Aquest lloc web utilitza exclusivament tecnologies tècniques necessàries per recordar l’idioma seleccionat, el mode visual i la renderització dels components.',
          'No s’utilitzen galetes de tercers per a rastreig publicitari, perfilat ni monetització de trànsit.',
          'En tractar-se d’una web de prova desenvolupada en l’àmbit estudiantil, la privacitat del visitant roman salvaguardada en tot moment.',
        ],
      },
    },
  },
  es: {
    closeAria: 'Cerrar aviso legal',
    eyebrow: 'Web de prueba generada en el ámbito estudiantil',
    understood: 'Entendido',
    content: {
      avis: {
        title: 'Aviso Legal (Contexto Estudiantil)',
        subtitle: 'Información identificativa y marco legal de simulación',
        text: [
          'Este sitio web corresponde exclusivamente a una prueba y proyecto práctico generado en el ámbito estudiantil y académico.',
          'La empresa "Trans Worldwide" y todas las marcas, servicios, rutas, tarifas y especificaciones descritas en esta plataforma son ficticias, sin vinculación mercantil real.',
          'Los datos de contacto, identificadores y direcciones físicas han sido creados con fines didácticos de desarrollo web.',
        ],
      },
      privacitat: {
        title: 'Política de Privacidad',
        subtitle: 'Protección de datos para entornos académicos',
        text: [
          'En cumplimiento del marco de simulación académica, esta web educativa no realiza tratamiento comercial ni segmentación publicitaria.',
          'No se recopilan datos personales reales con fines comerciales.',
          'El usuario puede emplear datos ficticios en todas las interacciones de los formularios.',
        ],
      },
      cookies: {
        title: 'Política de Cookies',
        subtitle: 'Información sobre cookies y almacenamiento local',
        text: [
          'Este sitio web utiliza exclusivamente tecnologías locales necesarias para recordar el idioma elegido, el modo visual y el correcto renderizado.',
          'No se utilizan cookies de terceros para rastreo publicitario ni perfilado.',
          'Al tratarse de una web de prueba académica, la privacidad del visitante queda íntegramente protegida.',
        ],
      },
    },
  },
  en: {
    closeAria: 'Close legal notice',
    eyebrow: 'Demo website created for student educational purposes',
    understood: 'Understood',
    content: {
      avis: {
        title: 'Legal Notice (Educational Context)',
        subtitle: 'Identification and simulation notice',
        text: [
          'This website is exclusively a practical prototype created for student academic training.',
          '"Trans Worldwide" and all services, routes, tariffs, and technical specifications showcased here are strictly fictional with no real commercial affiliation.',
          'All contact details, shipment IDs, and physical addresses serve purely educational web design and development purposes.',
        ],
      },
      privacitat: {
        title: 'Privacy Policy',
        subtitle: 'Academic demonstration data notice',
        text: [
          'In accordance with the educational nature of this project, no commercial profiling or ad targeting is conducted.',
          'No real personal data is harvested for marketing purposes.',
          'Visitors may use fictional details when testing forms and interface interactions.',
        ],
      },
      cookies: {
        title: 'Cookie Policy',
        subtitle: 'Local storage & essential preferences',
        text: [
          'This website only stores essential local preferences such as selected language (CA/ES/EN), theme tone, and cookie banner dismissal.',
          'No third-party advertising trackers or behavioral cookies are deployed.',
          'Visitor privacy remains protected throughout this educational showcase.',
        ],
      },
    },
  },
};

export const LegalModal: React.FC<LegalModalProps> = ({ type, onClose }) => {
  const { language } = useLanguage();
  if (!type) return null;

  const t = LEGAL_COPY[language];
  const item = t.content[type];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F2942]/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#E7FAEE] text-[#0F2942] rounded-2xl border border-[#9BE0B8] max-w-xl w-full p-6 sm:p-8 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-[#D9027D] hover:bg-[#B80069] text-white transition-colors cursor-pointer"
          aria-label={t.closeAria}
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#D9027D] uppercase mb-2">
          <ShieldAlert className="w-4 h-4" />
          <span>{t.eyebrow}</span>
        </div>

        <h2 className="text-2xl font-bold text-[#0F2942] mb-1">{item.title}</h2>
        <p className="text-xs text-[#2B4C6B] mb-6">{item.subtitle}</p>

        <div className="space-y-3 text-[#1E3A5F] text-sm leading-relaxed border-t border-[#9BE0B8] pt-4">
          {item.text.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        <div className="mt-8 pt-4 border-t border-[#9BE0B8] flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 text-xs font-bold uppercase tracking-wider bg-[#D9027D] hover:bg-[#B80069] text-white rounded-md transition-colors cursor-pointer"
          >
            {t.understood}
          </button>
        </div>
      </div>
    </div>
  );
};
