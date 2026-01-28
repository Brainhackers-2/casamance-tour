
export type Language = 'fr' | 'en' | 'wo' | 'dyo' | 'man' | 'ff';

export type Region = 'Basse-Casamance' | 'Moyenne-Casamance' | 'Haute-Casamance';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'user' | 'admin';
}

export interface Location {
  id: string;
  name: string;
  region: Region;
  city: string;
  description: string;
  image: string;
  category: 'Nature' | 'Culture' | 'Plage' | 'Historique';
}

export interface Activity {
  id: string;
  name: string;
  region: Region;
  description: string;
  image: string;
  price: number;
  type: 'Sport' | 'Culture' | 'Nature' | 'Gastronomie';
}

export interface Dish {
  id: string;
  name: string;
  description: string;
  ingredients: string[];
  recipe: string[];
  price: string;
  image: string;
  region: Region;
  isVegetarian?: boolean;
}

export interface Drink {
  id: string;
  name: string;
  description: string;
  recipe: string[];
  price: string;
  image: string;
  benefits: string;
}

export interface Guide {
  id: string;
  name: string;
  region: Region;
  languages: string[];
  specialty: string[];
  image: string;
  experience: string;
}

export interface Accommodation {
  id: string;
  name: string;
  region: Region;
  type: 'Hôtel' | 'Campement' | 'Éco-Lodge';
  priceRange: string;
  image: string;
  features: string[];
  rating: number;
}

export interface Testimonial {
  id: string;
  author: string;
  content: string;
  rating: number;
  date: string;
  avatar: string;
}

export interface Review extends Testimonial {}

export interface Booking {
  id: string;
  name: string;
  email: string;
  date: string;
  type: 'Guide' | 'Hébergement' | 'Activité' | 'Gastronomie' | 'Découverte';
  region: Region;
  message: string;
  status: 'en_attente' | 'confirme' | 'annule';
  refusalReason?: string;
  createdAt: string;
}

export interface FeatureDetail {
  name: string;
  description: string;
}

export interface RegionDiscovery {
  id: string;
  dbName: Region;
  title: string;
  subtitle: string;
  mainDescription: string;
  mainImages: string[];
  iconName: 'Waves' | 'TreePine' | 'Mountain';
  features: FeatureDetail[];
}
