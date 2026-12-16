import { SheetTrackingRecord, UserProfile } from '../types';

export const SHEETDB_BASE_URL = 'https://sheetdb.io/api/v1/uy565ryopzw9l';
export const SHEETDB_USERS_URL = `${SHEETDB_BASE_URL}?sheet=usuaris`;

export const USER_FIELD_COLUMNS = ['usuaris', 'usuari', 'usuario', 'user', 'username', 'login'];
export const PASS_FIELD_COLUMNS = ['password', 'contrasenya', 'contraseña', 'pass', 'clau', 'clave'];
export const NAME_FIELD_COLUMNS = ['nom', 'nombre', 'name', 'nom_complet', 'full_name'];
export const COMPANY_FIELD_COLUMNS = ['empresa', 'company', 'compania', 'compañía', 'organitzacio', 'client'];
export const EMAIL_FIELD_COLUMNS = ['email', 'correu', 'correo'];
export const ROLE_FIELD_COLUMNS = ['rol', 'role', 'carrec', 'cargo'];
export const TRACKING_FIELD_COLUMNS = [
  'tracking_code',
  'tracking',
  'codi_enviament',
  'codi',
  'code',
  'enviament',
  'id_enviament',
  'shipment',
];

export function pickRowField(row: Record<string, unknown>, candidates: string[]): string {
  const entries = Object.entries(row);
  for (const candidate of candidates) {
    const target = candidate.toLowerCase();
    for (const [key, val] of entries) {
      if (key.trim().toLowerCase() === target && val !== null && val !== undefined) {
        const str = String(val).trim();
        if (str.length > 0) return str;
      }
    }
  }
  return '';
}

function collectMatchingValues(row: Record<string, unknown>, columns: string[]): string[] {
  const values: string[] = [];
  const targetSet = new Set(columns.map((c) => c.toLowerCase()));
  for (const [key, val] of Object.entries(row)) {
    if (targetSet.has(key.trim().toLowerCase()) && val !== null && val !== undefined) {
      const cleaned = String(val).trim().toLowerCase();
      if (cleaned.length > 0 && !values.includes(cleaned)) {
        values.push(cleaned);
      }
    }
  }
  return values;
}

export function extractSafeProfile(row: Record<string, unknown>, fallbackUsername = ''): UserProfile {
  const username = pickRowField(row, USER_FIELD_COLUMNS) || fallbackUsername;
  const name = pickRowField(row, NAME_FIELD_COLUMNS) || username;
  const company = pickRowField(row, COMPANY_FIELD_COLUMNS) || '';
  const email = pickRowField(row, EMAIL_FIELD_COLUMNS) || undefined;
  const role = pickRowField(row, ROLE_FIELD_COLUMNS) || undefined;
  const trackingCode = pickRowField(row, TRACKING_FIELD_COLUMNS) || undefined;

  return {
    username,
    name,
    company,
    email,
    role,
    trackingCode,
  };
}

export function isShipmentOwnedByUser(
  record: SheetTrackingRecord,
  user: UserProfile,
  linkedProfile?: UserProfile | null
): boolean {
  const activeUsername = user.username.trim().toLowerCase();
  const activeName = user.name.trim().toLowerCase();
  const activeCompany = user.company.trim().toLowerCase();

  if (linkedProfile && linkedProfile.username.trim()) {
    const linkedUsername = linkedProfile.username.trim().toLowerCase();
    if (linkedUsername !== activeUsername) {
      return false;
    }
    return true;
  }

  const explicitRowUsers = collectMatchingValues(record, USER_FIELD_COLUMNS);
  if (explicitRowUsers.length > 0) {
    return explicitRowUsers.some(
      (val) => val === activeUsername || (activeName.length > 0 && val === activeName)
    );
  }

  const targetTracking = user.trackingCode?.trim().toLowerCase() || '';
  if (targetTracking) {
    const rowCode = pickRowField(record, TRACKING_FIELD_COLUMNS).toLowerCase();
    if (rowCode && rowCode === targetTracking) {
      return true;
    }
  }

  const userTokens = new Set<string>();
  [activeUsername, activeName, activeCompany]
    .filter((v) => v.length > 0 && v !== 'trans worldwide')
    .forEach((v) => userTokens.add(v));

  const rowClientTokens = collectMatchingValues(record, [
    'client',
    'cliente',
    'nom',
    'nombre',
    'name',
    'empresa',
    'company',
    'destinatari',
    'remitent',
  ]);

  return rowClientTokens.some((token) => userTokens.has(token));
}

export async function findShipmentsForUser(
  user: UserProfile,
  signal?: AbortSignal
): Promise<SheetTrackingRecord[]> {
  const [shipmentsRes, usersRes] = await Promise.all([
    fetch(SHEETDB_BASE_URL, {
      method: 'GET',
      cache: 'no-store',
      headers: { Accept: 'application/json' },
      signal,
    }),
    fetch(SHEETDB_USERS_URL, {
      method: 'GET',
      cache: 'no-store',
      headers: { Accept: 'application/json' },
      signal,
    }).catch(() => null),
  ]);

  if (!shipmentsRes.ok) {
    throw new Error(`HTTP ${shipmentsRes.status}`);
  }

  const rows = (await shipmentsRes.json()) as unknown;
  if (!Array.isArray(rows)) return [];

  const usersRows =
    usersRes && usersRes.ok ? ((await usersRes.json().catch(() => [])) as unknown) : [];
  const safeProfiles: UserProfile[] = Array.isArray(usersRows)
    ? usersRows
        .filter((r): r is Record<string, unknown> => Boolean(r && typeof r === 'object'))
        .map((r) => extractSafeProfile(r))
    : [];

  return rows.filter((item): item is SheetTrackingRecord => {
    if (!item || typeof item !== 'object') return false;
    const record = item as SheetTrackingRecord;
    const rowCode = pickRowField(record, TRACKING_FIELD_COLUMNS).toLowerCase();

    const matchedOwner = safeProfiles.find((profile) => {
      if (rowCode && profile.trackingCode?.trim().toLowerCase() === rowCode) {
        return true;
      }
      return false;
    });

    return isShipmentOwnedByUser(record, user, matchedOwner || null);
  });
}

export async function findLinkedProfileForShipment(
  record: SheetTrackingRecord,
  signal?: AbortSignal
): Promise<UserProfile | null> {
  const response = await fetch(SHEETDB_USERS_URL, {
    method: 'GET',
    cache: 'no-store',
    headers: { Accept: 'application/json' },
    signal,
  });

  if (!response.ok) {
    return null;
  }

  const rows = (await response.json()) as unknown;
  if (!Array.isArray(rows)) return null;

  const shipmentCode = pickRowField(record, TRACKING_FIELD_COLUMNS).toLowerCase();
  const shipmentOwnerTokens = collectMatchingValues(record, [
    'client',
    'cliente',
    'usuaris',
    'usuari',
    'usuario',
    'user',
    'username',
    'nom',
    'nombre',
    'name',
    'empresa',
    'company',
    'email',
    'correu',
  ]);

  const matchedUserRow = rows.find((item): item is Record<string, unknown> => {
    if (!item || typeof item !== 'object') return false;
    const userRow = item as Record<string, unknown>;

    if (shipmentCode) {
      const userTrackingCode = pickRowField(userRow, TRACKING_FIELD_COLUMNS).toLowerCase();
      if (userTrackingCode && userTrackingCode === shipmentCode) {
        return true;
      }
    }

    if (shipmentOwnerTokens.length === 0) return false;

    const userTokens = collectMatchingValues(userRow, [
      ...USER_FIELD_COLUMNS,
      ...NAME_FIELD_COLUMNS,
      ...COMPANY_FIELD_COLUMNS,
      ...EMAIL_FIELD_COLUMNS,
    ]);

    return shipmentOwnerTokens.some((token) => userTokens.includes(token));
  });

  if (!matchedUserRow) return null;

  return extractSafeProfile(matchedUserRow);
}
