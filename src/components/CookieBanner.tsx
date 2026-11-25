import React, { useState, useEffect } from 'react';
import { Cookie } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { safeGetStorageItem, safeSetStorageItem } from '../utils/storage';
import { Language } from '../types';

interface CookieBannerProps {
  onOpenCookiesModal: () => void;
  isLightMode?: boolean;
}

const COOKIE_COPY: Record<
  Language,
  {
    aria: string;
    title: string;
    body: string;
    detailsBtn: string;
    essentialBtn: string;
    acceptBtn: string;
  }
> = {
  ca: {
    aria: 'Consentiment de cookies',
    title: 'Preferències de Privacitat & Cookies',
    body: 'Utilitzem emmagatzematge local tècnic per recordar el teu idioma, optimitzar el configurador i mantenir el mode visual triat.',
    detailsBtn: 'Configurar detalls',
    essentialBtn: 'Només essencials',
    acceptBtn: 'Acceptar Totes',
  },
  es: {
    aria: 'Consentimiento de cookies',
    title: 'Preferencias de Privacidad y Cookies',
    body: 'Utilizamos almacenamiento local técnico para recordar tu idioma, optimizar el configurador y conservar el modo visual seleccionado.',
    detailsBtn: 'Configurar detalles',
    essentialBtn: 'Solo esenciales',
    acceptBtn: 'Aceptar Todas',
  },
  en: {
    aria: 'Cookie consent',
    title: 'Privacy & Cookie Preferences',
    body: 'We use essential local storage to remember your preferred language, optimize the configurator, and save your display mode.',
    detailsBtn: 'Configure details',
    essentialBtn: 'Essential only',
    acceptBtn: 'Accept All',
  },
};

export const CookieBanner: React.FC<CookieBannerProps> = ({ onOpenCookiesModal }) => {
  const { language } = useLanguage();
  const [accepted, setAccepted] = useState(true);

  useEffect(() => {
    const hasConsent = safeGetStorageItem('tw_cookie_consent');
    if (!hasConsent) {
      setAccepted(false);
    }
  }, []);

  const handleAccept = () => {
    safeSetStorageItem('tw_cookie_consent', 'accepted');
    setAccepted(true);
  };

  const handleDecline = () => {
    safeSetStorageItem('tw_cookie_consent', 'necessary_only');
    setAccepted(true);
  };

  if (accepted) return null;

  const t = COOKIE_COPY[language];

  return (
    <aside
      aria-label={t.aria}
      className="fixed bottom-4 left-4 right-4 sm:left-6 sm:right-auto sm:max-w-md z-50 animate-in slide-in-from-bottom-6 duration-500"
    >
      <div className="p-5 rounded-2xl border shadow-2xl backdrop-blur-xl bg-[#E7FAEE]/95 text-[#0F2942] border-[#9BE0B8]">
        <div className="flex items-start gap-3 mb-3">
          <div className="p-2 rounded-xl bg-[#CBE6FA] border border-[#8EC5EC] text-[#D9027D] shrink-0 mt-0.5">
            <Cookie className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold tracking-tight text-[#0F2942]">
              {t.title}
            </h4>
            <p className="text-xs mt-1 leading-relaxed text-[#2B4C6B]">
              {t.body}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 pt-3 border-t border-[#9BE0B8] text-xs">
          <button
            type="button"
            onClick={onOpenCookiesModal}
            className="text-[11px] font-bold underline text-[#D9027D] hover:text-[#B80069] transition-colors cursor-pointer"
          >
            {t.detailsBtn}
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleDecline}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer bg-[#CBE6FA] text-[#0F2942] hover:bg-[#B2D9F7] border border-[#8EC5EC]"
            >
              {t.essentialBtn}
            </button>
            <button
              type="button"
              onClick={handleAccept}
              className="px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider text-white bg-[#D9027D] hover:bg-[#B80069] transition-colors shadow-sm cursor-pointer"
            >
              {t.acceptBtn}
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
};
