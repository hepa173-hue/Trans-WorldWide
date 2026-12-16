'use client';

import { useEffect, useState } from 'react';
import {
  Building2,
  User,
  LogOut,
  Search,
  Calculator,
  PhoneCall,
  CheckCircle2,
  Mail,
  Briefcase,
  ArrowRight,
  ShieldCheck,
  Package,
  RefreshCw,
  FileText,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth, readStoredUser } from '../../context/AuthContext';
import { Language, SheetTrackingRecord, TabType, UserProfile } from '../../types';
import { findShipmentsForUser } from '../../utils/trackingSync';
import { ShipmentResultCard } from '../../components/ShipmentResultCard';

interface DashboardPageProps {
  onNavigateTab?: (tab: TabType) => void;
  onOpenQuote?: () => void;
  onRedirectToLogin?: () => void;
}

const DASHBOARD_COPY: Record<
  Language,
  {
    eyebrow: string;
    welcomePrefix: string;
    subtitle: string;
    activeSession: string;
    logoutBtn: string;
    trackingSectionTitle: string;
    trackingLoading: string;
    trackingEmpty: string;
    trackingGoSearch: string;
    profileTitle: string;
    labelName: string;
    labelUsername: string;
    labelCompany: string;
    labelEmail: string;
    labelRole: string;
    actionsTitle: string;
    actionTrackTitle: string;
    actionTrackDesc: string;
    actionQuoteTitle: string;
    actionQuoteDesc: string;
    actionContactTitle: string;
    actionContactDesc: string;
    actionDocsTitle: string;
    actionDocsDesc: string;
    protectedBadge: string;
  }
> = {
  ca: {
    eyebrow: 'Àrea Privada · Trans Worldwide',
    welcomePrefix: 'Benvingut a la teva zona privada,',
    subtitle: 'Sessió iniciada correctament. Aquí tens el seguiment directe del teu enviament i les dades del teu perfil.',
    activeSession: 'Sessió activa verificada',
    logoutBtn: 'Sortir',
    trackingSectionTitle: 'El Teu Enviament Associat',
    trackingLoading: 'Carregant el teu seguiment des de la base de dades...',
    trackingEmpty: 'No s’ha trobat cap enviament vinculat directament al teu usuari o empresa.',
    trackingGoSearch: 'Cercar per codi manualment',
    profileTitle: 'Dades del Perfil',
    labelName: 'Nom d’usuari',
    labelUsername: 'Identificador d’accés',
    labelCompany: 'Empresa associada',
    labelEmail: 'Correu electrònic',
    labelRole: 'Perfil / Rol',
    actionsTitle: 'Accessos Ràpids d’Empresa',
    actionTrackTitle: 'Localitzar Enviament',
    actionTrackDesc: 'Consulta l’estat i ubicació dels teus expedients en temps real.',
    actionQuoteTitle: 'Demanar Cotització',
    actionQuoteDesc: 'Calcula tarifes per categoria, tipus de transport i quilòmetres.',
    actionContactTitle: 'Contacte Directe',
    actionContactDesc: 'Envia una consulta operativa al nostre equip de despatx.',
    actionDocsTitle: 'Factures i Documents',
    actionDocsDesc: 'Consulta les teves factures, desglossament d’IVA i imprimeix en PDF.',
    protectedBadge: 'Pàgina protegida',
  },
  es: {
    eyebrow: 'Área Privada · Trans Worldwide',
    welcomePrefix: 'Bienvenido a tu zona privada,',
    subtitle: 'Sesión iniciada correctamente. Aquí tienes el seguimiento directo de tu envío y los datos de tu perfil.',
    activeSession: 'Sesión activa verificada',
    logoutBtn: 'Salir',
    trackingSectionTitle: 'Tu Envío Asociado',
    trackingLoading: 'Cargando tu seguimiento desde la base de datos...',
    trackingEmpty: 'No se ha encontrado ningún envío vinculado directamente a tu usuario o empresa.',
    trackingGoSearch: 'Buscar por código manualmente',
    profileTitle: 'Datos del Perfil',
    labelName: 'Nombre de usuario',
    labelUsername: 'Identificador de acceso',
    labelCompany: 'Empresa asociada',
    labelEmail: 'Correo electrónico',
    labelRole: 'Perfil / Rol',
    actionsTitle: 'Accesos Rápidos de Empresa',
    actionTrackTitle: 'Localizar Envío',
    actionTrackDesc: 'Consulta el estado y ubicación de tus expediciones en tiempo real.',
    actionQuoteTitle: 'Solicitar Cotización',
    actionQuoteDesc: 'Calcula tarifas por categoría, tipo de transporte y kilómetros.',
    actionContactTitle: 'Contacto Directo',
    actionContactDesc: 'Envía una consulta operativa a nuestro equipo de despacho.',
    actionDocsTitle: 'Facturas y Documentos',
    actionDocsDesc: 'Consulta tus facturas, desglose de IVA e imprime copias en PDF.',
    protectedBadge: 'Página protegida',
  },
  en: {
    eyebrow: 'Private Area · Trans Worldwide',
    welcomePrefix: 'Welcome to your private area,',
    subtitle: 'You are signed in. View your linked live shipment tracking and account profile below.',
    activeSession: 'Verified active session',
    logoutBtn: 'Sortir',
    trackingSectionTitle: 'Your Linked Shipment',
    trackingLoading: 'Loading your shipment tracking from the database...',
    trackingEmpty: 'No shipment is currently linked directly to your user or company.',
    trackingGoSearch: 'Search by tracking code',
    profileTitle: 'Profile Details',
    labelName: 'User Name',
    labelUsername: 'Account Username',
    labelCompany: 'Associated Company',
    labelEmail: 'Email Address',
    labelRole: 'Role / Profile',
    actionsTitle: 'Quick Company Shortcuts',
    actionTrackTitle: 'Track Shipment',
    actionTrackDesc: 'Check live transit status and hub location for your consignments.',
    actionQuoteTitle: 'Request Quote',
    actionQuoteDesc: 'Calculate generic rates by category, transport type, and distance.',
    actionContactTitle: 'Direct Contact',
    actionContactDesc: 'Send an operational request to our dispatch desk.',
    actionDocsTitle: 'Invoices & Documents',
    actionDocsDesc: 'Review your invoices, VAT breakdown, and print clean PDF copies.',
    protectedBadge: 'Protected route',
  },
};

export default function DashboardPage({
  onNavigateTab,
  onOpenQuote,
  onRedirectToLogin,
}: DashboardPageProps) {
  const { language } = useLanguage();
  const { user, logoutUser } = useAuth();
  const [verifiedUser, setVerifiedUser] = useState<UserProfile | null>(() => readStoredUser());
  const [checked, setChecked] = useState(false);
  const [shipments, setShipments] = useState<SheetTrackingRecord[]>([]);
  const [shipmentsLoading, setShipmentsLoading] = useState(false);

  const t = DASHBOARD_COPY[language];

  const redirectToLogin = () => {
    if (onRedirectToLogin) {
      onRedirectToLogin();
    } else if (typeof window !== 'undefined') {
      window.location.replace('/login');
    }
  };

  useEffect(() => {
    const storedUser = readStoredUser();
    if (!storedUser) {
      setVerifiedUser(null);
      setChecked(true);
      logoutUser();
      redirectToLogin();
      return;
    }

    const activeProfile = user || storedUser;
    setVerifiedUser(activeProfile);
    setChecked(true);

    const controller = new AbortController();
    setShipmentsLoading(true);
    findShipmentsForUser(activeProfile, controller.signal)
      .then((matched) => {
        if (!controller.signal.aborted) {
          setShipments(matched);
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setShipments([]);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setShipmentsLoading(false);
        }
      });

    return () => {
      controller.abort();
    };
  }, [user]);

  if (!checked || !verifiedUser) {
    return null;
  }

  const initials =
    verifiedUser.name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() || '')
      .join('') || 'TW';

  const handleLogout = () => {
    logoutUser();
    setVerifiedUser(null);
    redirectToLogin();
  };

  return (
    <section className="min-h-[78vh] bg-[#EFF6FC] text-[#0F2942] py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Protected Welcome Header */}
        <div className="bg-[#F8FBFF] rounded-2xl border border-[#C9DFF4] p-6 sm:p-8 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-4 sm:gap-5">
            <div className="w-16 h-16 rounded-2xl bg-[#D9027D] text-white font-bold text-xl flex items-center justify-center shadow-md shadow-[#D9027D]/25 shrink-0">
              {initials}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#D9027D] mb-1.5">
                <span>{t.eyebrow}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 text-[#0E4D92]">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {t.protectedBadge}
                </span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#0F2942]">
                {t.welcomePrefix} {verifiedUser.name}
              </h1>
              <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-[#2B4C6B]">
                {verifiedUser.company && (
                  <span className="inline-flex items-center gap-1.5 font-bold text-[#0E4D92]">
                    <Building2 className="w-3.5 h-3.5 text-[#D9027D]" />
                    {verifiedUser.company}
                  </span>
                )}
                <span className="inline-flex items-center gap-1 text-[#0E4D92] font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {t.activeSession}
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white bg-[#D9027D] hover:bg-[#B80069] rounded-xl transition-colors shadow-md shadow-[#D9027D]/25 cursor-pointer self-start sm:self-center shrink-0"
          >
            <LogOut className="w-4 h-4" />
            <span>{t.logoutBtn}</span>
          </button>
        </div>

        <p className="text-sm text-[#2B4C6B]">{t.subtitle}</p>

        {/* Automatic Linked Shipment Tracking */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#D9027D]">
            <Package className="w-4 h-4" />
            <span>{t.trackingSectionTitle}</span>
          </div>

          {shipmentsLoading ? (
            <div className="bg-[#F8FBFF] rounded-2xl border border-[#C9DFF4] p-8 flex items-center justify-center gap-3 text-sm font-semibold text-[#0E4D92] shadow-md">
              <RefreshCw className="w-5 h-5 animate-spin text-[#D9027D]" />
              <span>{t.trackingLoading}</span>
            </div>
          ) : shipments.length > 0 ? (
            <div className="space-y-6">
              {shipments.map((shipment, idx) => (
                <ShipmentResultCard
                  key={`${String(shipment.tracking_code || shipment.code || idx)}`}
                  record={shipment}
                />
              ))}
            </div>
          ) : (
            <div className="bg-[#F8FBFF] rounded-2xl border border-[#C9DFF4] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
              <p className="text-sm text-[#2B4C6B]">{t.trackingEmpty}</p>
              {onNavigateTab && (
                <button
                  type="button"
                  onClick={() => onNavigateTab('tracking')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-[#D9027D] hover:bg-[#B80069] rounded-lg transition-colors cursor-pointer shrink-0"
                >
                  <Search className="w-3.5 h-3.5" />
                  <span>{t.trackingGoSearch}</span>
                </button>
              )}
            </div>
          )}
        </div>

        {/* User Profile Details */}
        <div className="bg-[#F8FBFF] rounded-2xl border border-[#C9DFF4] p-6 sm:p-8 shadow-md">
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#D9027D] mb-5">
            {t.profileTitle}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-[#EDF5FD] border border-[#C9DFF4] space-y-1">
              <div className="flex items-center gap-2 text-xs text-[#2B4C6B] font-bold uppercase tracking-wider">
                <User className="w-4 h-4 text-[#D9027D]" />
                <span>{t.labelName}</span>
              </div>
              <p className="text-base font-bold text-[#0F2942]">{verifiedUser.name}</p>
            </div>

            <div className="p-4 rounded-xl bg-[#EDF5FD] border border-[#C9DFF4] space-y-1">
              <div className="flex items-center gap-2 text-xs text-[#2B4C6B] font-bold uppercase tracking-wider">
                <Building2 className="w-4 h-4 text-[#0E4D92]" />
                <span>{t.labelCompany}</span>
              </div>
              <p className="text-base font-bold text-[#0F2942]">
                {verifiedUser.company || 'Trans Worldwide'}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#EDF5FD] border border-[#C9DFF4] space-y-1">
              <div className="flex items-center gap-2 text-xs text-[#2B4C6B] font-bold uppercase tracking-wider">
                <User className="w-4 h-4 text-[#0F2942]" />
                <span>{t.labelUsername}</span>
              </div>
              <p className="text-base font-mono font-bold text-[#0F2942]">{verifiedUser.username}</p>
            </div>

            {verifiedUser.email && (
              <div className="p-4 rounded-xl bg-[#EDF5FD] border border-[#C9DFF4] space-y-1">
                <div className="flex items-center gap-2 text-xs text-[#2B4C6B] font-bold uppercase tracking-wider">
                  <Mail className="w-4 h-4 text-[#D9027D]" />
                  <span>{t.labelEmail}</span>
                </div>
                <p className="text-sm font-mono font-bold text-[#0F2942] break-all">{verifiedUser.email}</p>
              </div>
            )}

            {verifiedUser.role && (
              <div className="p-4 rounded-xl bg-[#EDF5FD] border border-[#C9DFF4] space-y-1">
                <div className="flex items-center gap-2 text-xs text-[#2B4C6B] font-bold uppercase tracking-wider">
                  <Briefcase className="w-4 h-4 text-[#0E4D92]" />
                  <span>{t.labelRole}</span>
                </div>
                <p className="text-sm font-bold text-[#0F2942]">{verifiedUser.role}</p>
              </div>
            )}
          </div>
        </div>

        {/* Quick Operational Actions */}
        {(onNavigateTab || onOpenQuote) && (
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#D9027D] mb-4">
              {t.actionsTitle}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {onNavigateTab && (
                <button
                  type="button"
                  onClick={() => onNavigateTab('documents')}
                  className="group text-left p-6 rounded-2xl bg-[#F8FBFF] border border-[#C9DFF4] hover:border-[#D9027D] shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-[#EDF5FD] text-[#D9027D] flex items-center justify-center mb-3">
                      <FileText className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-[#0F2942] group-hover:text-[#D9027D] transition-colors">
                      {t.actionDocsTitle}
                    </h3>
                    <p className="text-xs text-[#2B4C6B] mt-1 leading-relaxed">
                      {t.actionDocsDesc}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#D9027D] group-hover:translate-x-1 transition-transform" />
                </button>
              )}

              {onNavigateTab && (
                <button
                  type="button"
                  onClick={() => onNavigateTab('tracking')}
                  className="group text-left p-6 rounded-2xl bg-[#F8FBFF] border border-[#C9DFF4] hover:border-[#D9027D] shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-[#EDF5FD] text-[#D9027D] flex items-center justify-center mb-3">
                      <Search className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-[#0F2942] group-hover:text-[#D9027D] transition-colors">
                      {t.actionTrackTitle}
                    </h3>
                    <p className="text-xs text-[#2B4C6B] mt-1 leading-relaxed">
                      {t.actionTrackDesc}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#D9027D] group-hover:translate-x-1 transition-transform" />
                </button>
              )}

              {onOpenQuote && (
                <button
                  type="button"
                  onClick={onOpenQuote}
                  className="group text-left p-6 rounded-2xl bg-[#F8FBFF] border border-[#C9DFF4] hover:border-[#D9027D] shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-[#EDF5FD] text-[#D9027D] flex items-center justify-center mb-3">
                      <Calculator className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-[#0F2942] group-hover:text-[#D9027D] transition-colors">
                      {t.actionQuoteTitle}
                    </h3>
                    <p className="text-xs text-[#2B4C6B] mt-1 leading-relaxed">
                      {t.actionQuoteDesc}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#D9027D] group-hover:translate-x-1 transition-transform" />
                </button>
              )}

              {onNavigateTab && (
                <button
                  type="button"
                  onClick={() => onNavigateTab('contacte')}
                  className="group text-left p-6 rounded-2xl bg-[#F8FBFF] border border-[#C9DFF4] hover:border-[#D9027D] shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-[#EDF5FD] text-[#D9027D] flex items-center justify-center mb-3">
                      <PhoneCall className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-[#0F2942] group-hover:text-[#D9027D] transition-colors">
                      {t.actionContactTitle}
                    </h3>
                    <p className="text-xs text-[#2B4C6B] mt-1 leading-relaxed">
                      {t.actionContactDesc}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#D9027D] group-hover:translate-x-1 transition-transform" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
