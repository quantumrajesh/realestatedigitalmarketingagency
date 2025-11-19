export interface NavItem {
  label: string;
  path: string;
}

export interface ServiceTier {
  name: string;
  price: string;
  features: string[];
  recommended?: boolean;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface CaseStudy {
  id: string;
  client: string;
  category: string;
  roi: number;
  leads: number;
  beforeImage: string;
  afterImage: string;
  description: string;
}

declare global {
  interface AIStudio {
    hasSelectedApiKey: () => Promise<boolean>;
    openSelectKey: () => Promise<void>;
  }

  interface Window {
    aistudio?: AIStudio;
  }
}