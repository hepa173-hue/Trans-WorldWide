'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  FileText,
  Printer,
  ArrowLeft,
  Search,
  RefreshCw,
  ShieldCheck,
  AlertCircle,
  Building2,
  Phone,
  MapPin,
  CreditCard,
  Lock,
  LogIn,
  Receipt,
} from 'lucide-react';
import { useAuth, readStoredUser } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { SafeImage } from '../../components/SafeImage';
import { Language } from '../../types';

const SHEETDB_BASE_URL = 'https://sheetdb.io/api/v1/uy565ryopzw9l';
const SHEETDB_DOCUMENTS_URL = `${SHEETDB_BASE_URL}?sheet=documents`;
const SHEETDB_USERS_URL = `${SHEETDB_BASE_URL}?sheet=usuaris`;

// Fallback identifier when external auth context is absent (used only if no active session exists)
const CURRENT_USER = '';

interface DocumentsPageProps {
  onNavigateToLogin?: () => void;
  onNavigateBack?: () => void;
}

interface UserFiscalRecord {
  usuari: string;
  nom: string;
  rol: string;
  empresa: string;
  fiscalid: string;
  adreca: string;
  telefon: string;
  email: string;
}

interface InvoiceLineItem {
  id: string;
  concepte: string;
  albara: string;
  preuUnitari: number;
  unitats: number;
  dtePct: number;
  ivaPct: number;
  totalNet: number;
}

interface VatBreakdownItem {
  rate: number;
  base: number;
  quota: number;
}

interface GroupedInvoice {
  numFactura: string;
  data: string;
  usuari: string;
  fpagament: string;
  albarans: string[];
  lines: InvoiceLineItem[];
  baseImposableTotal: number;
  vatBreakdown: VatBreakdownItem[];
  totalIva: number;
  totalFinal: number;
  clientFiscal: UserFiscalRecord | null;
}

const DOCS_COPY: Record<
  Language,
  {
    eyebrow: string;
    title: string;
    subtitle: string;
    authRequiredTitle: string;
    authRequiredDesc: string;
    goToLogin: string;
    roleAdminBadge: string;
    roleClientBadge: string;
    searchPlaceholder: string;
    refreshBtn: string;
    loadingText: string;
    errorFetch: string;
    emptyTitle: string;
    emptyDesc: string;
    colInvoice: string;
    colDate: string;
    colClient: string;
    colPayment: string;
    colBase: string;
    colTotal: string;
    viewBtn: string;
    backBtn: string;
    printBtn: string;
    invoiceHeading: string;
    issuerLabel: string;
    clientLabel: string;
    fiscalIdLabel: string;
    addressLabel: string;
    phoneLabel: string;
    userLabel: string;
    dateLabel: string;
    paymentLabel: string;
    deliveryNoteLabel: string;
    colConcept: string;
    colUnitPrice: string;
    colUnits: string;
    colDiscount: string;
    colVat: string;
    colLineNet: string;
    vatBreakdownTitle: string;
    vatBasePrefix: string;
    vatQuotaPrefix: string;
    summaryBase: string;
    summaryVat: string;
    summaryTotal: string;
    legalRegistry: string;
    legalPrivacy: string;
    notSpecified: string;
  }
> = {
  ca: {
    eyebrow: 'Àrea de Clients · Facturació',
    title: 'Documents i Factures',
    subtitle: 'Consulta les teves factures oficials amb desglossament fiscal i exportació neta a PDF.',
    authRequiredTitle: 'Accés restringit a usuaris registrats',
    authRequiredDesc: 'Inicia sessió amb el teu compte corporatiu per consultar les teves factures i dades fiscals.',
    goToLogin: 'Anar a l’Accés d’Usuaris',
    roleAdminBadge: 'Accés complet (Administrador / Treballador)',
    roleClientBadge: 'Accés privat de client',
    searchPlaceholder: 'Cercar per núm. factura, empresa, albarà o concepte...',
    refreshBtn: 'Actualitzar',
    loadingText: 'Carregant factures i dades fiscals des de SheetDB...',
    errorFetch: 'No s’han pogut carregar els documents en aquest moment. Torna-ho a provar.',
    emptyTitle: 'Cap factura disponible',
    emptyDesc: 'No hi ha documents associats al teu usuari o que coincideixin amb la cerca.',
    colInvoice: 'Núm. Factura',
    colDate: 'Data',
    colClient: 'Client / Empresa',
    colPayment: 'Forma de pagament',
    colBase: 'Base Imposable',
    colTotal: 'Total Final',
    viewBtn: 'Veure / Imprimir',
    backBtn: 'Tornar',
    printBtn: 'Imprimir PDF',
    invoiceHeading: 'FACTURA',
    issuerLabel: 'Emissor',
    clientLabel: 'Dades Fiscals del Client',
    fiscalIdLabel: 'NIF / CIF',
    addressLabel: 'Adreça',
    phoneLabel: 'Telèfon',
    userLabel: 'Usuari',
    dateLabel: 'Data d’emissió',
    paymentLabel: 'Forma de pagament',
    deliveryNoteLabel: 'Albarà / Ref.',
    colConcept: 'Concepte',
    colUnitPrice: 'Preu unitari',
    colUnits: 'Unitats',
    colDiscount: 'Dte.',
    colVat: 'IVA',
    colLineNet: 'Total Net',
    vatBreakdownTitle: 'Desglossament d’IVA',
    vatBasePrefix: 'Base',
    vatQuotaPrefix: 'Quota',
    summaryBase: 'Base Imposable Total',
    summaryVat: 'Total Quotes d’IVA',
    summaryTotal: 'TOTAL FACTURA',
    legalRegistry:
      'Trans Worldwide S.A. · NIF A-08992144 · Inscrita al Registre Mercantil de Barcelona, Tom 48.210, Foli 112, Full B-576420, Inscripció 1a. Domicili social: Passeig de la Innovació Logística 42, Edifici Nexus B, 08039 Barcelona.',
    legalPrivacy:
      'Protecció de Dades: D’acord amb el Reglament (UE) 2016/679 (RGPD) i la Llei Orgànica 3/2018 (LOPDGDD), les dades personals i fiscals tractades en aquesta factura s’utilitzen exclusivament per a la gestió comercial, comptable i legal de la relació contractual. Podeu exercir els vostres drets d’accés, rectificació i supressió a contacte@transworldwide-logistics.com.',
    notSpecified: 'No especificat',
  },
  es: {
    eyebrow: 'Área de Clientes · Facturación',
    title: 'Documentos y Facturas',
    subtitle: 'Consulta tus facturas oficiales con desglose fiscal y exportación limpia a PDF.',
    authRequiredTitle: 'Acceso restringido a usuarios registrados',
    authRequiredDesc: 'Inicia sesión con tu cuenta corporativa para consultar tus facturas y datos fiscales.',
    goToLogin: 'Ir al Acceso de Usuarios',
    roleAdminBadge: 'Acceso completo (Administrador / Trabajador)',
    roleClientBadge: 'Acceso privado de cliente',
    searchPlaceholder: 'Buscar por núm. factura, empresa, albarán o concepto...',
    refreshBtn: 'Actualizar',
    loadingText: 'Cargando facturas y datos fiscales desde SheetDB...',
    errorFetch: 'No se han podido cargar los documentos en este momento. Inténtalo de nuevo.',
    emptyTitle: 'Ninguna factura disponible',
    emptyDesc: 'No hay documentos asociados a tu usuario o que coincidan con la búsqueda.',
    colInvoice: 'Núm. Factura',
    colDate: 'Fecha',
    colClient: 'Cliente / Empresa',
    colPayment: 'Forma de pago',
    colBase: 'Base Imponible',
    colTotal: 'Total Final',
    viewBtn: 'Ver / Imprimir',
    backBtn: 'Volver',
    printBtn: 'Imprimir PDF',
    invoiceHeading: 'FACTURA',
    issuerLabel: 'Emisor',
    clientLabel: 'Datos Fiscales del Cliente',
    fiscalIdLabel: 'NIF / CIF',
    addressLabel: 'Dirección',
    phoneLabel: 'Teléfono',
    userLabel: 'Usuario',
    dateLabel: 'Fecha de emisión',
    paymentLabel: 'Forma de pago',
    deliveryNoteLabel: 'Albarán / Ref.',
    colConcept: 'Concepto',
    colUnitPrice: 'Precio unitario',
    colUnits: 'Unidades',
    colDiscount: 'Dto.',
    colVat: 'IVA',
    colLineNet: 'Total Neto',
    vatBreakdownTitle: 'Desglose de IVA',
    vatBasePrefix: 'Base',
    vatQuotaPrefix: 'Cuota',
    summaryBase: 'Base Imponible Total',
    summaryVat: 'Total Cuotas de IVA',
    summaryTotal: 'TOTAL FACTURA',
    legalRegistry:
      'Trans Worldwide S.A. · NIF A-08992144 · Inscrita en el Registro Mercantil de Barcelona, Tomo 48.210, Folio 112, Hoja B-576420, Inscripción 1ª. Domicilio social: Passeig de la Innovació Logística 42, Edificio Nexus B, 08039 Barcelona.',
    legalPrivacy:
      'Protección de Datos: De acuerdo con el Reglamento (UE) 2016/679 (RGPD) y la Ley Orgánica 3/2018 (LOPDGDD), los datos personales y fiscales de esta factura se tratan exclusivamente para la gestión comercial, contable y legal de la relación contractual. Puede ejercer sus derechos en contacte@transworldwide-logistics.com.',
    notSpecified: 'No especificado',
  },
  en: {
    eyebrow: 'Client Portal · Billing',
    title: 'Documents & Invoices',
    subtitle: 'View your official invoices with itemized tax breakdowns and clean A4 PDF printing.',
    authRequiredTitle: 'Registered Client Access Only',
    authRequiredDesc: 'Sign in with your corporate account to access your invoices and billing details.',
    goToLogin: 'Go to User Sign In',
    roleAdminBadge: 'Full Access (Admin / Staff)',
    roleClientBadge: 'Private Client Access',
    searchPlaceholder: 'Search by invoice no., company, delivery note, or item...',
    refreshBtn: 'Refresh',
    loadingText: 'Loading invoices and fiscal profiles from SheetDB...',
    errorFetch: 'Unable to load invoices right now. Please try again shortly.',
    emptyTitle: 'No invoices available',
    emptyDesc: 'There are no invoices linked to your account or matching your search.',
    colInvoice: 'Invoice No.',
    colDate: 'Date',
    colClient: 'Client / Company',
    colPayment: 'Payment Method',
    colBase: 'Taxable Base',
    colTotal: 'Final Total',
    viewBtn: 'View / Print',
    backBtn: 'Back',
    printBtn: 'Imprimir PDF',
    invoiceHeading: 'INVOICE',
    issuerLabel: 'Issuer',
    clientLabel: 'Client Fiscal Details',
    fiscalIdLabel: 'Tax ID / VAT',
    addressLabel: 'Address',
    phoneLabel: 'Phone',
    userLabel: 'User',
    dateLabel: 'Issue Date',
    paymentLabel: 'Payment Method',
    deliveryNoteLabel: 'Delivery Note',
    colConcept: 'Description',
    colUnitPrice: 'Unit Price',
    colUnits: 'Qty',
    colDiscount: 'Disc.',
    colVat: 'VAT',
    colLineNet: 'Net Total',
    vatBreakdownTitle: 'VAT Breakdown',
    vatBasePrefix: 'Base',
    vatQuotaPrefix: 'Tax',
    summaryBase: 'Total Taxable Base',
    summaryVat: 'Total VAT Amount',
    summaryTotal: 'INVOICE TOTAL',
    legalRegistry:
      'Trans Worldwide S.A. · Tax ID A-08992144 · Registered in the Mercantile Registry of Barcelona, Volume 48,210, Page 112, Sheet B-576420, Entry 1. Registered Office: Passeig de la Innovació Logística 42, Nexus B Building, 08039 Barcelona.',
    legalPrivacy:
      'Data Protection Notice: Pursuant to Regulation (EU) 2016/679 (GDPR) and Organic Law 3/2018 (LOPDGDD), personal and fiscal data in this invoice is processed strictly for billing, accounting, and statutory compliance. Rights may be exercised at contacte@transworldwide-logistics.com.',
    notSpecified: 'Not specified',
  },
};

function getField(row: Record<string, unknown>, candidates: string[]): string {
  const entries = Object.entries(row);
  for (const candidate of candidates) {
    const target = candidate.toLowerCase();
    for (const [key, val] of entries) {
      if (key.trim().toLowerCase() === target && val !== null && val !== undefined) {
        const cleaned = String(val).trim();
        if (cleaned.length > 0) return cleaned;
      }
    }
  }
  return '';
}

function parseLocaleNumber(raw: string, defaultValue = 0): number {
  if (!raw) return defaultValue;
  const cleaned = raw
    .replace(/[€$%\s]/g, '')
    .replace(/\.(?=\d{3}(?:[.,]|$))/g, '')
    .replace(',', '.');
  const num = Number.parseFloat(cleaned);
  return Number.isFinite(num) ? num : defaultValue;
}

function formatMoney(value: number): string {
  return new Intl.NumberFormat('ca-ES', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

function toSafeUserFiscalRecord(row: Record<string, unknown>): UserFiscalRecord {
  const usuari = getField(row, ['usuari', 'usuaris', 'usuario', 'user', 'username', 'login']);
  const nom = getField(row, ['nom', 'nombre', 'name', 'nom_complet']) || usuari;
  const rol = getField(row, ['rol', 'role', 'perfil']) || 'client';
  const empresa = getField(row, ['empresa', 'company', 'rao_social', 'razon_social']) || nom;
  const fiscalid = getField(row, ['fiscalid', 'fiscal_id', 'nif', 'cif', 'dni', 'vat']);
  const adreca = getField(row, ['adreca', 'adreça', 'direccio', 'direccion', 'address']);
  const telefon = getField(row, ['telefon', 'telèfon', 'telefono', 'phone', 'tel']);
  const email = getField(row, ['email', 'correu', 'correo']);

  // Intentionally omits any password/contrasenya fields
  return {
    usuari,
    nom,
    rol,
    empresa,
    fiscalid,
    adreca,
    telefon,
    email,
  };
}

export default function DocumentsPage({
  onNavigateToLogin,
  onNavigateBack,
}: DocumentsPageProps) {
  const { language } = useLanguage();
  const { user } = useAuth();
  const t = DOCS_COPY[language];

  const activeUser = user || readStoredUser();
  const activeIdentifier = activeUser?.username || activeUser?.email || CURRENT_USER;

  const [invoices, setInvoices] = useState<GroupedInvoice[]>([]);
  const [resolvedRole, setResolvedRole] = useState<string>('client');
  const [selectedInvoiceNum, setSelectedInvoiceNum] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [reloadNonce, setReloadNonce] = useState(0);

  useEffect(() => {
    if (!activeIdentifier.trim()) {
      setInvoices([]);
      setSelectedInvoiceNum(null);
      setResolvedRole('client');
      return;
    }

    const controller = new AbortController();
    setLoading(true);
    setError(false);

    Promise.all([
      fetch(SHEETDB_USERS_URL, {
        method: 'GET',
        cache: 'no-store',
        headers: { Accept: 'application/json' },
        signal: controller.signal,
      }),
      fetch(SHEETDB_DOCUMENTS_URL, {
        method: 'GET',
        cache: 'no-store',
        headers: { Accept: 'application/json' },
        signal: controller.signal,
      }),
    ])
      .then(async ([usersRes, docsRes]) => {
        if (!usersRes.ok || !docsRes.ok) {
          throw new Error('SheetDB HTTP error');
        }

        const [usersRaw, docsRaw] = (await Promise.all([
          usersRes.json(),
          docsRes.json(),
        ])) as [unknown, unknown];

        if (controller.signal.aborted) return;

        const userProfiles: UserFiscalRecord[] = Array.isArray(usersRaw)
          ? usersRaw
              .filter((r): r is Record<string, unknown> => Boolean(r && typeof r === 'object'))
              .map((r) => toSafeUserFiscalRecord(r))
          : [];

        // Build lookup map of usuaris for relational client fiscal data
        const userByToken = new Map<string, UserFiscalRecord>();
        for (const profile of userProfiles) {
          [profile.usuari, profile.email, profile.nom]
            .map((v) => v.trim().toLowerCase())
            .filter(Boolean)
            .forEach((token) => {
              if (!userByToken.has(token)) {
                userByToken.set(token, profile);
              }
            });
        }

        // Resolve current user's authoritative role from SheetDB 'usuaris'
        const currentTokens = new Set(
          [
            activeIdentifier,
            activeUser?.username || '',
            activeUser?.email || '',
            activeUser?.name || '',
          ]
            .map((v) => v.trim().toLowerCase())
            .filter(Boolean)
        );

        const matchedCurrentProfile = userProfiles.find((profile) => {
          const profileTokens = [profile.usuari, profile.email, profile.nom]
            .map((v) => v.trim().toLowerCase())
            .filter(Boolean);
          return profileTokens.some((tok) => currentTokens.has(tok));
        });

        // Include matched profile tokens (e.g. if logged in by username while invoice references email or vice versa)
        if (matchedCurrentProfile) {
          [matchedCurrentProfile.usuari, matchedCurrentProfile.email, matchedCurrentProfile.nom]
            .map((v) => v.trim().toLowerCase())
            .filter(Boolean)
            .forEach((tok) => currentTokens.add(tok));
        }

        const roleStr = (matchedCurrentProfile?.rol || activeUser?.role || 'client')
          .trim()
          .toLowerCase();
        setResolvedRole(roleStr);

        const isPrivilegedRole =
          roleStr === 'admin' || roleStr === 'administrador' || roleStr === 'treballador';

        const docRows = Array.isArray(docsRaw)
          ? docsRaw.filter((r): r is Record<string, unknown> => Boolean(r && typeof r === 'object'))
          : [];

        // Security filter: privileged roles see all invoices; clients see ONLY their own lines
        const authorizedRows = docRows.filter((row) => {
          const rowUser = getField(row, [
            'usuari',
            'usuaris',
            'usuario',
            'user',
            'username',
            'email',
            'client',
          ]).toLowerCase();

          if (isPrivilegedRole) return true;
          return rowUser.length > 0 && currentTokens.has(rowUser);
        });

        // Group lines by num_factura
        const groupedMap = new Map<
          string,
          {
            numFactura: string;
            data: string;
            usuari: string;
            fpagament: string;
            albaransSet: Set<string>;
            lines: InvoiceLineItem[];
          }
        >();

        authorizedRows.forEach((row, index) => {
          const numFactura =
            getField(row, ['num_factura', 'factura', 'num', 'invoice', 'numero_factura']) ||
            `DOC-${index + 1}`;
          const data = getField(row, ['data', 'fecha', 'date']);
          const rowUsuari = getField(row, [
            'usuari',
            'usuaris',
            'usuario',
            'user',
            'username',
            'email',
            'client',
          ]);
          const fpagament = getField(row, ['fpagament', 'forma_pagament', 'pagament', 'payment']);
          const albara = getField(row, ['albara', 'albarà', 'albaran', 'delivery_note']);
          const concepte =
            getField(row, ['concepte', 'concepto', 'descripcio', 'description', 'producte']) ||
            '-';

          const preuUnitari = parseLocaleNumber(
            getField(row, ['preu_unitari', 'preu', 'precio', 'price']),
            0
          );
          const unitats = parseLocaleNumber(
            getField(row, ['unitats', 'unidades', 'quantitat', 'qty', 'units']),
            1
          );
          const dtePct = parseLocaleNumber(
            getField(row, ['dte', 'descompte', 'descuento', 'discount']),
            0
          );
          const rawIva = getField(row, ['iva', 'vat', 'impost']);
          const ivaPct = rawIva ? parseLocaleNumber(rawIva, 21) : 21;

          const gross = preuUnitari * unitats;
          const totalNet = gross - gross * (dtePct / 100);

          if (!groupedMap.has(numFactura)) {
            groupedMap.set(numFactura, {
              numFactura,
              data,
              usuari: rowUsuari,
              fpagament,
              albaransSet: new Set<string>(),
              lines: [],
            });
          }

          const bucket = groupedMap.get(numFactura)!;
          if (!bucket.data && data) bucket.data = data;
          if (!bucket.usuari && rowUsuari) bucket.usuari = rowUsuari;
          if (!bucket.fpagament && fpagament) bucket.fpagament = fpagament;
          if (albara) bucket.albaransSet.add(albara);

          bucket.lines.push({
            id: `${numFactura}-${index}`,
            concepte,
            albara,
            preuUnitari,
            unitats,
            dtePct,
            ivaPct,
            totalNet,
          });
        });

        const builtInvoices: GroupedInvoice[] = Array.from(groupedMap.values()).map((bucket) => {
          const vatMap = new Map<number, number>();
          let baseImposableTotal = 0;

          for (const line of bucket.lines) {
            baseImposableTotal += line.totalNet;
            vatMap.set(line.ivaPct, (vatMap.get(line.ivaPct) || 0) + line.totalNet);
          }

          const vatBreakdown: VatBreakdownItem[] = Array.from(vatMap.entries())
            .sort((a, b) => b[0] - a[0])
            .map(([rate, base]) => ({
              rate,
              base,
              quota: base * (rate / 100),
            }));

          const totalIva = vatBreakdown.reduce((sum, item) => sum + item.quota, 0);
          const totalFinal = baseImposableTotal + totalIva;

          const lookupKey = bucket.usuari.trim().toLowerCase();
          const clientFiscal =
            userByToken.get(lookupKey) ||
            (currentTokens.has(lookupKey) ? matchedCurrentProfile || null : null);

          return {
            numFactura: bucket.numFactura,
            data: bucket.data,
            usuari: bucket.usuari,
            fpagament: bucket.fpagament,
            albarans: Array.from(bucket.albaransSet),
            lines: bucket.lines,
            baseImposableTotal,
            vatBreakdown,
            totalIva,
            totalFinal,
            clientFiscal,
          };
        });

        setInvoices(builtInvoices);
        setSelectedInvoiceNum((prev) =>
          prev && builtInvoices.some((inv) => inv.numFactura === prev) ? prev : null
        );
      })
      .catch((err) => {
        if ((err as Error)?.name === 'AbortError' || controller.signal.aborted) return;
        setError(true);
        setInvoices([]);
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => {
      controller.abort();
    };
  }, [activeIdentifier, reloadNonce]);

  const isPrivileged =
    resolvedRole === 'admin' ||
    resolvedRole === 'administrador' ||
    resolvedRole === 'treballador';

  const filteredInvoices = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return invoices;
    return invoices.filter((inv) => {
      const haystacks = [
        inv.numFactura,
        inv.data,
        inv.usuari,
        inv.fpagament,
        inv.clientFiscal?.empresa || '',
        inv.clientFiscal?.nom || '',
        inv.clientFiscal?.fiscalid || '',
        ...inv.albarans,
        ...inv.lines.map((l) => l.concepte),
      ];
      return haystacks.some((item) => item.toLowerCase().includes(q));
    });
  }, [invoices, searchTerm]);

  const selectedInvoice = useMemo(
    () => invoices.find((inv) => inv.numFactura === selectedInvoiceNum) || null,
    [invoices, selectedInvoiceNum]
  );

  // Guard: Unauthenticated view
  if (!activeIdentifier.trim()) {
    return (
      <section className="min-h-[78vh] bg-[#EFF6FC] text-[#0F2942] py-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center print:hidden">
        <div className="max-w-md w-full bg-[#F8FBFF] rounded-2xl border border-[#C9DFF4] p-8 shadow-xl text-center space-y-5">
          <div className="w-14 h-14 rounded-2xl bg-[#EDF5FD] border border-[#C9DFF4] text-[#D9027D] flex items-center justify-center mx-auto">
            <Lock className="w-7 h-7" />
          </div>
          <h1 className="text-2xl font-bold text-[#0F2942]">{t.authRequiredTitle}</h1>
          <p className="text-sm text-[#2B4C6B] leading-relaxed">{t.authRequiredDesc}</p>
          {onNavigateToLogin && (
            <button
              type="button"
              onClick={onNavigateToLogin}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white bg-[#D9027D] hover:bg-[#B80069] rounded-xl transition-colors shadow-md cursor-pointer"
            >
              <LogIn className="w-4 h-4" />
              <span>{t.goToLogin}</span>
            </button>
          )}
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-[82vh] bg-[#EFF6FC] text-[#0F2942] py-12 px-4 sm:px-6 lg:px-8 print:bg-white print:p-0">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Top Controls / List View (completely hidden in print) */}
        {!selectedInvoice && (
          <div className="space-y-6 print:hidden">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#D9027D] mb-2">
                  <span>{t.eyebrow}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 text-[#0E4D92]">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    {isPrivileged ? t.roleAdminBadge : t.roleClientBadge}
                  </span>
                </div>
                <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F2942]">
                  {t.title}
                </h1>
                <p className="text-sm text-[#2B4C6B] mt-1">{t.subtitle}</p>
              </div>

              <div className="flex items-center gap-2.5 self-start md:self-auto">
                {onNavigateBack && (
                  <button
                    type="button"
                    onClick={onNavigateBack}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#0F2942] bg-[#F8FBFF] hover:bg-[#D8E9FA] border border-[#C9DFF4] rounded-xl transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>{t.backBtn}</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setReloadNonce((n) => n + 1)}
                  disabled={loading}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-[#D9027D] hover:bg-[#B80069] rounded-xl transition-colors shadow-sm cursor-pointer disabled:opacity-60"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                  <span>{t.refreshBtn}</span>
                </button>
              </div>
            </div>

            {/* Search Filter */}
            <div className="bg-[#F8FBFF] p-4 rounded-2xl border border-[#C9DFF4] shadow-sm">
              <div className="relative">
                <Search className="w-4 h-4 text-[#2B4C6B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#C9DFF4] rounded-xl text-sm text-[#0F2942] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#D9027D]"
                />
              </div>
            </div>

            {/* Error Alert */}
            {error && (
              <div
                role="alert"
                className="p-4 rounded-xl bg-red-50 border-2 border-red-400 text-red-700 flex items-center gap-3 text-sm font-bold"
              >
                <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
                <span>{t.errorFetch}</span>
              </div>
            )}

            {/* Loading State */}
            {loading ? (
              <div className="bg-[#F8FBFF] rounded-2xl border border-[#C9DFF4] p-10 flex items-center justify-center gap-3 text-sm font-semibold text-[#0E4D92] shadow-md">
                <RefreshCw className="w-5 h-5 animate-spin text-[#D9027D]" />
                <span>{t.loadingText}</span>
              </div>
            ) : filteredInvoices.length === 0 ? (
              <div className="bg-[#F8FBFF] rounded-2xl border border-[#C9DFF4] p-10 text-center space-y-2 shadow-sm">
                <FileText className="w-10 h-10 text-[#0E4D92] mx-auto opacity-75" />
                <h2 className="text-lg font-bold text-[#0F2942]">{t.emptyTitle}</h2>
                <p className="text-sm text-[#2B4C6B]">{t.emptyDesc}</p>
              </div>
            ) : (
              /* Grouped Invoices Table/Cards */
              <div className="bg-[#F8FBFF] rounded-2xl border border-[#C9DFF4] shadow-lg overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="bg-[#EDF5FD] border-b border-[#C9DFF4] text-[11px] font-bold uppercase tracking-wider text-[#2B4C6B]">
                        <th className="py-3.5 px-5">{t.colInvoice}</th>
                        <th className="py-3.5 px-4">{t.colDate}</th>
                        <th className="py-3.5 px-4">{t.colClient}</th>
                        <th className="py-3.5 px-4">{t.colPayment}</th>
                        <th className="py-3.5 px-4 text-right">{t.colBase}</th>
                        <th className="py-3.5 px-4 text-right">{t.colTotal}</th>
                        <th className="py-3.5 px-5 text-right" />
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#C9DFF4]/70">
                      {filteredInvoices.map((inv) => (
                        <tr
                          key={inv.numFactura}
                          className="hover:bg-[#EDF5FD]/60 transition-colors"
                        >
                          <td className="py-4 px-5 font-mono font-bold text-[#0F2942] whitespace-nowrap">
                            <span className="inline-flex items-center gap-2">
                              <Receipt className="w-4 h-4 text-[#D9027D]" />
                              {inv.numFactura}
                            </span>
                          </td>
                          <td className="py-4 px-4 font-mono text-xs text-[#2B4C6B] whitespace-nowrap">
                            {inv.data || t.notSpecified}
                          </td>
                          <td className="py-4 px-4">
                            <div className="font-bold text-[#0F2942]">
                              {inv.clientFiscal?.empresa || inv.clientFiscal?.nom || inv.usuari || t.notSpecified}
                            </div>
                            {inv.clientFiscal?.fiscalid && (
                              <div className="text-[11px] font-mono text-[#2B4C6B]">
                                {inv.clientFiscal.fiscalid}
                              </div>
                            )}
                          </td>
                          <td className="py-4 px-4 text-xs text-[#2B4C6B]">
                            {inv.fpagament || t.notSpecified}
                          </td>
                          <td className="py-4 px-4 text-right font-mono font-semibold text-[#0F2942] whitespace-nowrap">
                            {formatMoney(inv.baseImposableTotal)} €
                          </td>
                          <td className="py-4 px-4 text-right font-mono font-bold text-[#D9027D] whitespace-nowrap">
                            {formatMoney(inv.totalFinal)} €
                          </td>
                          <td className="py-4 px-5 text-right whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() => setSelectedInvoiceNum(inv.numFactura)}
                              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white bg-[#D9027D] hover:bg-[#B80069] rounded-lg transition-colors shadow-sm cursor-pointer"
                            >
                              <Printer className="w-3.5 h-3.5" />
                              <span>{t.viewBtn}</span>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Selected Invoice Detail + Printable A4 Document */}
        {selectedInvoice && (
          <div className="space-y-5">
            {/* Action Toolbar (strictly hidden on print) */}
            <div className="print:hidden flex flex-wrap items-center justify-between gap-3 bg-[#F8FBFF] p-4 rounded-2xl border border-[#C9DFF4] shadow-sm">
              <button
                type="button"
                onClick={() => setSelectedInvoiceNum(null)}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#0F2942] bg-[#EDF5FD] hover:bg-[#D8E9FA] border border-[#C9DFF4] rounded-xl transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{t.backBtn}</span>
              </button>

              <div className="flex items-center gap-3">
                <span className="hidden sm:inline text-xs font-mono font-bold text-[#2B4C6B]">
                  {selectedInvoice.numFactura}
                </span>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-[#D9027D] hover:bg-[#B80069] rounded-xl transition-colors shadow-md shadow-[#D9027D]/25 cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>{t.printBtn}</span>
                </button>
              </div>
            </div>

            {/* A4 Printable Invoice Area */}
            <div
              id="zona-factura"
              className="bg-white text-[#0F2942] rounded-2xl border border-[#C9DFF4] shadow-xl p-6 sm:p-10 max-w-4xl mx-auto space-y-8 print:rounded-none print:border-0 print:shadow-none print:p-4"
            >
              {/* Invoice Corporate Header */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 pb-6 border-b-2 border-[#0F2942]/15">
                <div className="flex items-start gap-4">
                  <SafeImage
                    src="/assets/images/logo_icon_only.png"
                    alt="Trans Worldwide Logo"
                    className="h-14 w-auto object-contain shrink-0"
                  />
                  <div className="space-y-0.5 text-xs text-[#2B4C6B]">
                    <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D9027D]">
                      {t.issuerLabel}
                    </div>
                    <h2 className="text-lg font-bold tracking-wider uppercase text-[#0F2942]">
                      Trans Worldwide S.A.
                    </h2>
                    <p className="font-mono font-semibold text-[#0F2942]">NIF: A-08992144</p>
                    <p>Passeig de la Innovació Logística, 42 · Edifici Nexus B</p>
                    <p>08039 Barcelona (Zona Franca) · +34 930 845 200</p>
                  </div>
                </div>

                <div className="sm:text-right space-y-1">
                  <div className="text-2xl sm:text-3xl font-bold tracking-tight text-[#D9027D]">
                    {t.invoiceHeading}
                  </div>
                  <div className="text-lg font-mono font-bold text-[#0F2942]">
                    {selectedInvoice.numFactura}
                  </div>
                  <div className="text-xs text-[#2B4C6B] font-mono">
                    {t.dateLabel}: <strong className="text-[#0F2942]">{selectedInvoice.data || t.notSpecified}</strong>
                  </div>
                  {selectedInvoice.albarans.length > 0 && (
                    <div className="text-xs text-[#2B4C6B] font-mono">
                      {t.deliveryNoteLabel}:{' '}
                      <strong className="text-[#0F2942]">{selectedInvoice.albarans.join(', ')}</strong>
                    </div>
                  )}
                </div>
              </div>

              {/* Relational Client Fiscal Block & Payment Method */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                <div className="md:col-span-8 p-5 rounded-xl bg-[#F8FBFF] border border-[#C9DFF4] space-y-2.5 print:bg-slate-50 print:border-slate-200">
                  <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D9027D]">
                    {t.clientLabel}
                  </div>
                  <div className="text-base font-bold text-[#0F2942] flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-[#0E4D92] shrink-0" />
                    <span>
                      {selectedInvoice.clientFiscal?.empresa ||
                        selectedInvoice.clientFiscal?.nom ||
                        selectedInvoice.usuari ||
                        t.notSpecified}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#2B4C6B] pt-1">
                    <div>
                      <span className="font-semibold">{t.fiscalIdLabel}: </span>
                      <span className="font-mono font-bold text-[#0F2942]">
                        {selectedInvoice.clientFiscal?.fiscalid || t.notSpecified}
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Phone className="w-3.5 h-3.5 text-[#D9027D] shrink-0" />
                      <span className="font-semibold">{t.phoneLabel}: </span>
                      <span className="font-mono font-bold text-[#0F2942]">
                        {selectedInvoice.clientFiscal?.telefon || t.notSpecified}
                      </span>
                    </div>
                    <div className="sm:col-span-2 flex items-start gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#0E4D92] shrink-0 mt-0.5" />
                      <span>
                        <span className="font-semibold">{t.addressLabel}: </span>
                        <span className="font-semibold text-[#0F2942]">
                          {selectedInvoice.clientFiscal?.adreca || t.notSpecified}
                        </span>
                      </span>
                    </div>
                    <div>
                      <span className="font-semibold">{t.userLabel}: </span>
                      <span className="font-mono text-[#0F2942]">
                        {selectedInvoice.clientFiscal?.usuari || selectedInvoice.usuari}
                      </span>
                    </div>
                    {selectedInvoice.clientFiscal?.email && (
                      <div>
                        <span className="font-mono text-[#0F2942]">
                          {selectedInvoice.clientFiscal.email}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="md:col-span-4 p-5 rounded-xl bg-[#EDF5FD] border border-[#C9DFF4] flex flex-col justify-between space-y-3 print:bg-slate-50 print:border-slate-200">
                  <div>
                    <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#2B4C6B] mb-1">
                      <CreditCard className="w-3.5 h-3.5 text-[#D9027D]" />
                      <span>{t.paymentLabel}</span>
                    </div>
                    <p className="text-sm font-bold text-[#0F2942]">
                      {selectedInvoice.fpagament || t.notSpecified}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#C9DFF4] print:border-slate-200">
                    <span className="text-[11px] uppercase tracking-wider text-[#2B4C6B] font-bold block">
                      {t.summaryTotal}
                    </span>
                    <span className="text-2xl font-mono font-bold text-[#D9027D]">
                      {formatMoney(selectedInvoice.totalFinal)} €
                    </span>
                  </div>
                </div>
              </div>

              {/* Product Lines Table */}
              <div className="overflow-x-auto border border-[#C9DFF4] rounded-xl print:border-slate-300">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-[#EDF5FD] border-b border-[#C9DFF4] text-[11px] font-bold uppercase tracking-wider text-[#0F2942] print:bg-slate-100 print:border-slate-300">
                      <th className="py-3 px-4">{t.colConcept}</th>
                      <th className="py-3 px-3 text-right">{t.colUnitPrice}</th>
                      <th className="py-3 px-3 text-right">{t.colUnits}</th>
                      <th className="py-3 px-3 text-right">{t.colDiscount}</th>
                      <th className="py-3 px-3 text-right">{t.colVat}</th>
                      <th className="py-3 px-4 text-right">{t.colLineNet}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#C9DFF4]/70 print:divide-slate-200">
                    {selectedInvoice.lines.map((line) => (
                      <tr key={line.id}>
                        <td className="py-3 px-4">
                          <div className="font-semibold text-[#0F2942]">{line.concepte}</div>
                          {line.albara && (
                            <div className="text-[11px] font-mono text-[#2B4C6B]">
                              {t.deliveryNoteLabel}: {line.albara}
                            </div>
                          )}
                        </td>
                        <td className="py-3 px-3 text-right font-mono text-[#0F2942] whitespace-nowrap">
                          {formatMoney(line.preuUnitari)} €
                        </td>
                        <td className="py-3 px-3 text-right font-mono text-[#0F2942] whitespace-nowrap">
                          {line.unitats}
                        </td>
                        <td className="py-3 px-3 text-right font-mono text-[#2B4C6B] whitespace-nowrap">
                          {line.dtePct > 0 ? `${line.dtePct}%` : '0%'}
                        </td>
                        <td className="py-3 px-3 text-right font-mono text-[#2B4C6B] whitespace-nowrap">
                          {line.ivaPct}%
                        </td>
                        <td className="py-3 px-4 text-right font-mono font-bold text-[#0F2942] whitespace-nowrap">
                          {formatMoney(line.totalNet)} €
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* VAT Breakdown & Final Totals */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                {/* VAT Breakdown Summary */}
                <div className="md:col-span-7 p-4 rounded-xl bg-[#F8FBFF] border border-[#C9DFF4] space-y-2.5 print:bg-slate-50 print:border-slate-200">
                  <h3 className="text-[11px] font-bold uppercase tracking-wider text-[#0E4D92]">
                    {t.vatBreakdownTitle}
                  </h3>
                  <div className="divide-y divide-[#C9DFF4]/70 text-xs print:divide-slate-200">
                    {selectedInvoice.vatBreakdown.map((vat) => (
                      <div
                        key={vat.rate}
                        className="py-2 flex flex-wrap items-center justify-between gap-2 font-mono"
                      >
                        <span className="font-bold text-[#0F2942]">
                          {t.vatBasePrefix} {vat.rate}%: {formatMoney(vat.base)} €
                        </span>
                        <span className="text-[#2B4C6B]">
                          | {t.vatQuotaPrefix}:{' '}
                          <strong className="text-[#0F2942]">{formatMoney(vat.quota)} €</strong>
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Invoice Totals Card */}
                <div className="md:col-span-5 p-5 rounded-xl bg-[#EDF5FD] border border-[#C9DFF4] space-y-2.5 text-sm print:bg-slate-50 print:border-slate-300">
                  <div className="flex justify-between items-center text-xs text-[#2B4C6B]">
                    <span className="font-semibold">{t.summaryBase}</span>
                    <span className="font-mono font-bold text-[#0F2942]">
                      {formatMoney(selectedInvoice.baseImposableTotal)} €
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-xs text-[#2B4C6B]">
                    <span className="font-semibold">{t.summaryVat}</span>
                    <span className="font-mono font-bold text-[#0F2942]">
                      {formatMoney(selectedInvoice.totalIva)} €
                    </span>
                  </div>
                  <div className="pt-3 border-t border-[#C9DFF4] flex justify-between items-baseline print:border-slate-300">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#0F2942]">
                      {t.summaryTotal}
                    </span>
                    <span className="text-2xl font-mono font-bold text-[#D9027D]">
                      {formatMoney(selectedInvoice.totalFinal)} €
                    </span>
                  </div>
                </div>
              </div>

              {/* Legal & GDPR Footer inside Printable Invoice */}
              <div className="pt-6 border-t border-[#C9DFF4] text-[10px] leading-relaxed text-[#2B4C6B] space-y-1.5 print:border-slate-300">
                <p className="font-semibold text-[#0F2942]">{t.legalRegistry}</p>
                <p>{t.legalPrivacy}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
