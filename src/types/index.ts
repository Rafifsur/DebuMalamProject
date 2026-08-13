export interface Project {
  title: string;
  slug: string;
  category: 'motor' | 'mobil' | 'truck';
  description: string;
  thumbnail: string;
  gallery: string[];
}

export interface Service {
  title: string;
  slug: string;
  description: string;
  features: string[];
  image: string;
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
}

export interface NavLink {
  label: string;
  href: string;
}
