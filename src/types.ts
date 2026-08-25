export type Category = 'all' | 'editorial' | 'portraits' | 'weddings' | 'landscapes' | 'architecture';

export interface GalleryItem {
  id: string;
  title: string;
  category: 'editorial' | 'portraits' | 'weddings' | 'landscapes' | 'architecture';
  categoryLabel: string;
  imageUrl: string;
  aspect: 'tall' | 'wide' | 'square';
  location: string;
  year: string;
  client?: string;
  camera: string;
  lens: string;
  settings?: string;
  story: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  location: string;
  client: string;
  summary: string;
  fullStory: string;
  heroImage: string;
  galleryImages: {
    url: string;
    caption: string;
    aspect: 'tall' | 'wide';
  }[];
  quote: {
    text: string;
    author: string;
    title: string;
  };
  cameraSpecs: {
    body: string;
    lenses: string[];
    lighting: string;
  };
}

export interface Testimonial {
  id: string;
  quote: string;
  clientName: string;
  role: string;
  companyOrOccasion: string;
  location: string;
  avatar: string;
  rating: number;
}

export interface ServicePackage {
  id: string;
  name: string;
  categoryTag: string;
  price: string;
  description: string;
  duration: string;
  deliverables: string;
  inclusions: string[];
  popular?: boolean;
}

export interface ContactFormData {
  name: string;
  email: string;
  service: string;
  date: string;
  budget: string;
  message: string;
}
