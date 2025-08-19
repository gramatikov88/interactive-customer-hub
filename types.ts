
export type Page = 'Home' | 'Services' | 'About' | 'Resources' | 'Contact';

export interface Service {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  company: string;
  avatarUrl: string;
}

export interface TeamMember {
  name: string;
  role: string;
  imageUrl: string;
}

export interface Resource {
  title: string;
  category: string;
  excerpt: string;
  imageUrl: string;
}
