export interface Book {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  price: number;
  features: string[];
  lemonSqueezyUrl: string;
  accentColor: string;
  bgDecorativeStyle: string;
  category: string;
  image?: string;
  sku?: string;
  ratingValue?: string;
  reviewCount?: string;
  reviewAuthor?: string;
  reviewBody?: string;
  keywords?: string[];
  slug?: string;
  isNewFeature?: boolean;
  storeUrl?: string;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface GlossaryTerm {
  term: string;
  definition: string;
  narrative: string;
}

export interface SubscriptionResponse {
  success: boolean;
  message: string;
}
