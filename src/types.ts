export type PageRoute =
  | 'home'
  | 'adoption'
  | 'community'
  | 'blog'
  | 'about'
  | 'contact';

export type HomeSection =
  | 'home'
  | 'shop'
  | 'services'
  | 'packages'
  | 'booking';

export type ProductCategory =
  | 'All'
  | 'Pet Food'
  | 'Toys'
  | 'Accessories'
  | 'Grooming Products'
  | 'Beds & Furniture'
  | 'Pet Clothing'
  | 'Pet Care Essentials';

export interface Product {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'All'>;
  price: number;
  rating: number;
  pop: number;
  desc: string;
  details: string;
  img: string;
}

export interface CartItem extends Product {
  qty: number;
}

export interface CategoryItem {
  category: Exclude<ProductCategory, 'All'>;
  slug: string;
  label: string;
  subtitle: string;
  img: string;
}

export interface GroomingPackage {
  name: string;
  price: number;
  description: string;
  features: string[];
  popular?: boolean;
  ctaLabel: string;
}

export interface AdoptablePet {
  id: string;
  name: string;
  age: string;
  species: 'Dog' | 'Cat';
  breed: string;
  gender: 'Male' | 'Female';
  temperament: string;
  summary: string;
  location: string;
  shelter: string;
  vaccinated: boolean;
  neutered: boolean;
  goodWithKids: boolean;
  goodWithPets: boolean;
  story: string;
  img: string;
}

export interface AdoptionInquiry {
  id: string;
  petId: string;
  petName: string;
  applicantName: string;
  phone: string;
  email: string;
  city: string;
  homeType: string;
  experience: string;
  createdAt: string;
}

export interface BookingRecord {
  id: string;
  owner: string;
  phone: string;
  pet: string;
  petType: string;
  service: string;
  date: string;
  time: string;
  createdAt: string;
}

export interface OrderRecord {
  id: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
  customerName: string;
  phone: string;
  address: string;
  city: string;
  pincode: string;
  paymentMethod: 'COD' | 'UPI' | 'Card';
  createdAt: string;
}

export interface UserAccount {
  name: string;
  email: string;
  initials: string;
  signedInAt: string;
}

export interface ReviewItem {
  quote: string;
  author: string;
  city: string;
  rating: number;
}

export interface CommunityComment {
  id: string;
  author: string;
  text: string;
  time: string;
}

export interface CommunityPost {
  id: string;
  author: string;
  petName: string;
  city: string;
  topic: 'Park Stories' | 'Nutrition Tips' | 'Behaviour' | 'Adoption Updates';
  title: string;
  body: string;
  img?: string;
  time: string;
  likes: number;
  likedByMe?: boolean;
  comments: CommunityComment[];
}

export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  category: 'Nutrition' | 'Home Prep' | 'Grooming' | 'Adoption';
  readTime: string;
  date: string;
  author: string;
  excerpt: string;
  content: string[];
  img: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}
