import { QuoteCategory, QuotePreset, TransportBodyType } from '../types';

export const CATEGORY_RATES: Record<
  QuoteCategory,
  { baseFee: number; ratePerKm: number; defaultKm: number }
> = {
  urba: { baseFee: 45, ratePerKm: 1.05, defaultKm: 40 },
  nacional: { baseFee: 90, ratePerKm: 1.25, defaultKm: 350 },
  internacional: { baseFee: 190, ratePerKm: 1.55, defaultKm: 1100 },
};

export const TRANSPORT_RATES: Record<
  TransportBodyType,
  { multiplier: number; surchargePct: number }
> = {
  lona: { multiplier: 1.0, surchargePct: 0 },
  cisterna: { multiplier: 1.25, surchargePct: 25 },
  adr: { multiplier: 1.4, surchargePct: 40 },
};

export const URGENT_SURCHARGE_PCT = 35;
export const URGENT_MULTIPLIER = 1.35;

export interface FreightQuoteInput {
  category: QuoteCategory;
  transportType: TransportBodyType;
  km: number;
  urgent: boolean;
}

export interface FreightQuoteBreakdown {
  safeKm: number;
  baseFee: number;
  ratePerKm: number;
  distanceCost: number;
  transportMultiplier: number;
  transportSurchargePct: number;
  standardSubtotal: number;
  urgentSupplement: number;
  total: number;
}

export function calculateFreightQuote(input: FreightQuoteInput): FreightQuoteBreakdown {
  const cat = CATEGORY_RATES[input.category];
  const trans = TRANSPORT_RATES[input.transportType];
  const parsedKm = Number.isFinite(input.km) && input.km > 0 ? input.km : cat.defaultKm;
  const safeKm = Math.max(1, Math.min(20000, Math.round(parsedKm)));

  const distanceCost = Math.round(safeKm * cat.ratePerKm);
  const standardSubtotal = Math.round((cat.baseFee + distanceCost) * trans.multiplier);
  const total = Math.round(standardSubtotal * (input.urgent ? URGENT_MULTIPLIER : 1.0));
  const urgentSupplement = input.urgent ? Math.max(0, total - standardSubtotal) : 0;

  return {
    safeKm,
    baseFee: cat.baseFee,
    ratePerKm: cat.ratePerKm,
    distanceCost,
    transportMultiplier: trans.multiplier,
    transportSurchargePct: trans.surchargePct,
    standardSubtotal,
    urgentSupplement,
    total,
  };
}

export function mapContextToQuotePreset(context?: string): QuotePreset {
  if (!context) {
    return {
      category: 'nacional',
      transportType: 'lona',
      km: CATEGORY_RATES.nacional.defaultKm,
      urgent: false,
    };
  }

  const lower = context.toLowerCase();

  let category: QuoteCategory = 'nacional';
  if (
    lower.includes('internacional') ||
    lower.includes('international') ||
    lower.includes('aeri') ||
    lower.includes('aéreo') ||
    lower.includes('air')
  ) {
    category = 'internacional';
  } else if (
    lower.includes('urb') ||
    lower.includes('milla') ||
    lower.includes('furgoneta') ||
    lower.includes('van')
  ) {
    category = 'urba';
  }

  let transportType: TransportBodyType = 'lona';
  if (lower.includes('cisterna') || lower.includes('tank')) {
    transportType = 'cisterna';
  } else if (lower.includes('adr') || lower.includes('perill') || lower.includes('peligr')) {
    transportType = 'adr';
  }

  return {
    category,
    transportType,
    km: CATEGORY_RATES[category].defaultKm,
    urgent: false,
  };
}
