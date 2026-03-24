export type Accent = "amber" | "cyan" | "rose" | "violet";

export interface MockGalleryItem {
  id: string;
  title: string;
  note: string;
  ratio?: "square" | "portrait" | "landscape";
  accent: Accent;
}

export interface PortfolioItem {
  slug: string;
  title: string;
  category: string;
  year: string;
  location: string;
  summary: string;
  overview: string;
  challenge: string;
  approach: string;
  mood: string[];
  tags: string[];
  deliverables: string[];
  gallery: MockGalleryItem[];
  accent: Accent;
  featured?: boolean;
}

export interface ServiceItem {
  title: string;
  description: string;
  highlight: string;
  deliverables: string[];
}

export interface TestimonialItem {
  name: string;
  role: string;
  quote: string;
}
