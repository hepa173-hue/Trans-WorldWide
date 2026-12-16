import React from 'react';
import {
  MapPin,
  Calendar,
  Truck,
  CheckCircle2,
  Clock,
  Warehouse,
  ShieldCheck,
  User,
  Building2,
  Briefcase,
  Mail,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Language, SheetTrackingRecord, UserProfile } from '../types';
import { pickRowField, TRACKING_FIELD_COLUMNS } from '../utils/trackingSync';

interface ShipmentResultCardProps {
  record: SheetTrackingRecord;
  fallbackCode?: string;
  linkedProfile?: UserProfile | null;
}

const CARD_COPY: Record<
  Language,
  {
    dispatchCode: string;
    verifiedBadge: string;
    timelineTitle: string;
    stepWarehouse: string;
    stepTransit: string;
    stepDelivered: string;
    originLabel: string;
    destLabel: string;
    etaLabel: string;
    locationLabel: string;
    notSpecified: string;
    pending: string;
    networkFooter: string;
    sheetdbSynced: string;
    clientProfileTitle: string;
    clientNameLabel: string;
    clientCompanyLabel: string;
    clientUserLabel: string;
    clientRoleLabel: string;
    clientEmailLabel: string;
  }
> = {
  ca: {
    dispatchCode: 'Codi d’Expedició',
    verifiedBadge: 'Expedient verificat',
    timelineTitle: 'Estat del Trànsit (Timeline)',
    stepWarehouse: 'En magatzem',
    stepTransit: 'En trànsit',
    stepDelivered: 'Lliurat',
    originLabel: 'Origen',
    destLabel: 'Destí',
    etaLabel: 'Data Prevista (ETA)',
    locationLabel: 'Ubicació Actual',
    notSpecified: 'No especificat',
    pending: 'Pendent',
    networkFooter: 'Trans Worldwide Logistics · Control de Trànsit',
    sheetdbSynced: 'Sincronitzat amb SheetDB',
    clientProfileTitle: 'Perfil del Client Associat',
    clientNameLabel: 'Nom',
    clientCompanyLabel: 'Empresa',
    clientUserLabel: 'Usuari',
    clientRoleLabel: 'Rol',
    clientEmailLabel: 'Correu',
  },
  es: {
    dispatchCode: 'Código de Expedición',
    verifiedBadge: 'Expediente verificado',
    timelineTitle: 'Estado del Tránsito (Timeline)',
    stepWarehouse: 'En almacén',
    stepTransit: 'En tránsito',
    stepDelivered: 'Entregado',
    originLabel: 'Origen',
    destLabel: 'Destino',
    etaLabel: 'Fecha Prevista (ETA)',
    locationLabel: 'Ubicación Actual',
    notSpecified: 'No especificado',
    pending: 'Pendiente',
    networkFooter: 'Trans Worldwide Logistics · Control de Tránsito',
    sheetdbSynced: 'Sincronizado con SheetDB',
    clientProfileTitle: 'Perfil del Cliente Asociado',
    clientNameLabel: 'Nombre',
    clientCompanyLabel: 'Empresa',
    clientUserLabel: 'Usuario',
    clientRoleLabel: 'Rol',
    clientEmailLabel: 'Correo',
  },
  en: {
    dispatchCode: 'Dispatch Code',
    verifiedBadge: 'Verified shipment',
    timelineTitle: 'Transit Status (Timeline)',
    stepWarehouse: 'In warehouse',
    stepTransit: 'In transit',
    stepDelivered: 'Delivered',
    originLabel: 'Origin',
    destLabel: 'Destination',
    etaLabel: 'Estimated Arrival (ETA)',
    locationLabel: 'Current Location',
    notSpecified: 'Not specified',
    pending: 'Pending',
    networkFooter: 'Trans Worldwide Logistics · Transit Desk',
    sheetdbSynced: 'Synced with SheetDB',
    clientProfileTitle: 'Linked Client Profile',
    clientNameLabel: 'Name',
    clientCompanyLabel: 'Company',
    clientUserLabel: 'Username',
    clientRoleLabel: 'Role',
    clientEmailLabel: 'Email',
  },
};

export const ShipmentResultCard: React.FC<ShipmentResultCardProps> = ({
  record,
  fallbackCode = '',
  linkedProfile,
}) => {
  const { language } = useLanguage();
  const t = CARD_COPY[language];

  const trackingCode =
    pickRowField(record, TRACKING_FIELD_COLUMNS) || fallbackCode.toUpperCase();
  const clientName = pickRowField(record, ['client', 'cliente', 'empresa', 'nom', 'usuari']);
  const origen = pickRowField(record, ['origin', 'origen']) || t.notSpecified;
  const desti = pickRowField(record, ['destination', 'desti', 'destí']) || t.notSpecified;
  const eta = pickRowField(record, ['eta', 'data_prevista', 'data_entrega']) || t.pending;
  const ubicacio =
    pickRowField(record, ['location', 'ubicacio_actual', 'ubicació_actual', 'current_location']) ||
    t.notSpecified;
  const rawStatus = pickRowField(record, ['status', 'estat']) || 'En trànsit';

  const normalizedStatus = rawStatus.toLowerCase().trim();
  let progressPercentage = 50;
  let progressColor = 'bg-blue-600';
  let statusTextColor = 'text-blue-700';
  let statusLabel = t.stepTransit;

  if (
    normalizedStatus.includes('lliurat') ||
    normalizedStatus.includes('entregat') ||
    normalizedStatus.includes('entregado') ||
    normalizedStatus.includes('delivered')
  ) {
    progressPercentage = 100;
    progressColor = 'bg-emerald-500';
    statusTextColor = 'text-emerald-700';
    statusLabel = t.stepDelivered;
  } else if (
    normalizedStatus.includes('magatzem') ||
    normalizedStatus.includes('almac') ||
    normalizedStatus.includes('warehouse') ||
    normalizedStatus.includes('preparaci')
  ) {
    progressPercentage = 10;
    progressColor = 'bg-amber-500';
    statusTextColor = 'text-amber-700';
    statusLabel = t.stepWarehouse;
  }

  return (
    <div className="bg-[#F8FBFF] rounded-2xl border border-[#C9DFF4] p-6 sm:p-8 shadow-xl space-y-6">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#C9DFF4]">
        <div>
          <span className="text-[11px] uppercase tracking-wider text-[#2B4C6B] font-bold block mb-1">
            {t.dispatchCode}
          </span>
          <div className="flex flex-wrap items-baseline gap-3">
            <span className="text-2xl sm:text-3xl font-mono font-bold text-[#0F2942] tracking-wide">
              {trackingCode}
            </span>
            <span className={`text-sm font-bold uppercase tracking-wider ${statusTextColor}`}>
              · {statusLabel}
            </span>
            {clientName && (
              <span className="text-xs font-semibold text-[#2B4C6B]">
                · {clientName}
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-[#0E4D92] font-semibold self-start sm:self-auto">
          <ShieldCheck className="w-4 h-4 text-[#0E4D92]" />
          <span>{t.verifiedBadge}</span>
        </div>
      </div>

      {/* Barra de Progrés Visual (Timeline) */}
      <div className="space-y-3 pt-1">
        <div className="flex items-center justify-between text-xs">
          <span className="font-bold text-[#0F2942] uppercase tracking-wider flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#D9027D]" />
            {t.timelineTitle}
          </span>
          <span className="font-mono font-bold text-[#0F2942]">{progressPercentage}%</span>
        </div>

        <div className="relative w-full h-4 bg-[#EDF5FD] rounded-full overflow-hidden p-0.5 border border-[#C9DFF4]">
          <div
            className={`h-full rounded-full transition-all duration-700 ease-out ${progressColor}`}
            style={{ width: `${progressPercentage}%` }}
          />
        </div>

        <div className="grid grid-cols-3 text-xs pt-1">
          <div className="text-left space-y-0.5">
            <span className="font-bold text-[#0F2942] flex items-center gap-1">
              <Warehouse className="w-3.5 h-3.5 text-amber-600" />
              {t.stepWarehouse}
            </span>
            <span className="text-[11px] text-[#2B4C6B] font-mono">10%</span>
          </div>

          <div className="text-center space-y-0.5">
            <span className="font-bold text-[#0F2942] flex items-center justify-center gap-1">
              <Truck className="w-3.5 h-3.5 text-blue-600" />
              {t.stepTransit}
            </span>
            <span className="text-[11px] text-[#2B4C6B] font-mono">50%</span>
          </div>

          <div className="text-right space-y-0.5">
            <span className="font-bold text-[#0F2942] flex items-center justify-end gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              {t.stepDelivered}
            </span>
            <span className="text-[11px] text-[#2B4C6B] font-mono">100%</span>
          </div>
        </div>
      </div>

      {/* Data Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
        <div className="p-4 rounded-xl bg-[#EDF5FD] border border-[#C9DFF4] space-y-1.5">
          <div className="flex items-center gap-2 text-[#2B4C6B] text-xs">
            <MapPin className="w-4 h-4 text-[#D9027D]" />
            <span className="font-bold uppercase tracking-wider">{t.originLabel}</span>
          </div>
          <p className="text-sm font-bold text-[#0F2942] leading-snug">{origen}</p>
        </div>

        <div className="p-4 rounded-xl bg-[#EDF5FD] border border-[#C9DFF4] space-y-1.5">
          <div className="flex items-center gap-2 text-[#2B4C6B] text-xs">
            <MapPin className="w-4 h-4 text-[#0E4D92]" />
            <span className="font-bold uppercase tracking-wider">{t.destLabel}</span>
          </div>
          <p className="text-sm font-bold text-[#0F2942] leading-snug">{desti}</p>
        </div>

        <div className="p-4 rounded-xl bg-[#EDF5FD] border border-[#C9DFF4] space-y-1.5">
          <div className="flex items-center gap-2 text-[#2B4C6B] text-xs">
            <Calendar className="w-4 h-4 text-[#D9027D]" />
            <span className="font-bold uppercase tracking-wider">{t.etaLabel}</span>
          </div>
          <p className="text-sm font-bold text-[#0F2942] font-mono leading-snug">{eta}</p>
        </div>

        <div className="p-4 rounded-xl bg-[#EDF5FD] border border-[#C9DFF4] space-y-1.5">
          <div className="flex items-center gap-2 text-[#2B4C6B] text-xs">
            <Truck className="w-4 h-4 text-[#0F2942]" />
            <span className="font-bold uppercase tracking-wider">{t.locationLabel}</span>
          </div>
          <p className="text-sm font-bold text-[#0F2942] leading-snug">{ubicacio}</p>
        </div>
      </div>

      {/* Linked Client Profile Panel (shown when matched from tracking lookup) */}
      {linkedProfile && (
        <div className="rounded-xl bg-[#EDF5FD] border border-[#C9DFF4] p-4 sm:p-5 space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D9027D]">
            <User className="w-4 h-4" />
            <span>{t.clientProfileTitle}</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            <div className="space-y-0.5">
              <span className="text-[#2B4C6B] font-semibold block">{t.clientNameLabel}</span>
              <span className="font-bold text-[#0F2942] text-sm">{linkedProfile.name}</span>
            </div>
            {linkedProfile.company && (
              <div className="space-y-0.5">
                <span className="text-[#2B4C6B] font-semibold flex items-center gap-1">
                  <Building2 className="w-3 h-3 text-[#0E4D92]" />
                  {t.clientCompanyLabel}
                </span>
                <span className="font-bold text-[#0F2942] text-sm">{linkedProfile.company}</span>
              </div>
            )}
            <div className="space-y-0.5">
              <span className="text-[#2B4C6B] font-semibold block">{t.clientUserLabel}</span>
              <span className="font-mono font-bold text-[#0F2942] text-sm">{linkedProfile.username}</span>
            </div>
            {linkedProfile.role && (
              <div className="space-y-0.5">
                <span className="text-[#2B4C6B] font-semibold flex items-center gap-1">
                  <Briefcase className="w-3 h-3 text-[#D9027D]" />
                  {t.clientRoleLabel}
                </span>
                <span className="font-bold text-[#0F2942] text-sm">{linkedProfile.role}</span>
              </div>
            )}
            {linkedProfile.email && (
              <div className="space-y-0.5">
                <span className="text-[#2B4C6B] font-semibold flex items-center gap-1">
                  <Mail className="w-3 h-3 text-[#0E4D92]" />
                  {t.clientEmailLabel}
                </span>
                <span className="font-mono font-bold text-[#0F2942] break-all">{linkedProfile.email}</span>
              </div>
            )}
          </div>
        </div>
      )}

      <div className="pt-2 flex flex-col sm:flex-row items-center justify-between text-xs text-[#2B4C6B] gap-2 border-t border-[#C9DFF4]">
        <span className="font-semibold">{t.networkFooter}</span>
        <span className="font-mono text-[#D9027D] font-bold text-[11px]">{t.sheetdbSynced}</span>
      </div>
    </div>
  );
};
