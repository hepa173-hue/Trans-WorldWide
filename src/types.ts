export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  image: string;
  specs: {
    label: string;
    value: string;
  }[];
  detailedOverview: string;
  keyFeatures: string[];
  operationalMetrics: {
    metric: string;
    value: string;
    unit: string;
  }[];
}

export interface BlogPost {
  id: string;
  title: string;
  date: string;
  readTime: string;
  category: string;
  summary: string;
  image?: string;
  content: string[];
}

export interface TrackingData {
  code: string;
  status: 'En trànsit' | 'En hub de transferència' | 'Lliurat' | 'En preparació';
  origin: string;
  destination: string;
  service: string;
  eta: string;
  temperature: string;
  carbonSaved: string;
  steps: {
    title: string;
    location: string;
    time: string;
    completed: boolean;
  }[];
}

export type TabType =
  | 'inici'
  | 'serveis'
  | 'flota'
  | 'rutes'
  | 'tracking'
  | 'qui-som'
  | 'blog'
  | 'faqs'
  | 'contacte'
  | 'login'
  | 'dashboard'
  | 'documents';

export type Language = 'ca' | 'es' | 'en';

export type QuoteCategory = 'urba' | 'nacional' | 'internacional';

export type TransportBodyType = 'lona' | 'cisterna' | 'adr';

export interface QuotePreset {
  category?: QuoteCategory;
  transportType?: TransportBodyType;
  km?: number;
  urgent?: boolean;
}

export interface UserProfile {
  username: string;
  name: string;
  company: string;
  email?: string;
  role?: string;
  trackingCode?: string;
}

export interface SheetTrackingRecord {
  tracking_code?: string;
  code?: string;
  client?: string;
  usuari?: string;
  usuaris?: string;
  empresa?: string;
  nom?: string;
  origen?: string;
  origin?: string;
  desti?: string;
  destí?: string;
  destination?: string;
  data_prevista?: string;
  eta?: string;
  data_entrega?: string;
  ubicacio_actual?: string;
  ubicació_actual?: string;
  current_location?: string;
  location?: string;
  estat?: string;
  status?: string;
  [key: string]: unknown;
}



