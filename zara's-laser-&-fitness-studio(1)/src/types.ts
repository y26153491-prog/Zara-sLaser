export interface Service {
  id: string;
  category: 'laser' | 'beauty' | 'fitness' | 'wellness';
  name: string;
  description: string;
  duration: string;
  price: string;
  benefits: string[];
}

export interface Appointment {
  id: string;
  clientName: string;
  clientPhone: string;
  serviceId: string;
  serviceName: string;
  category: 'laser' | 'beauty' | 'fitness' | 'wellness';
  dateTime: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  notes?: string;
  isVirtualConsultation: boolean;
  notesFromCoach?: string;
}

export interface BeforeAfterEntry {
  id: string;
  category: 'laser' | 'slimming' | 'skincare' | 'toning';
  title: string;
  description: string;
  beforeUrl: string;
  afterUrl: string;
  testimonial?: string;
  clientName?: string;
}

export interface UserProfile {
  name: string;
  phone: string;
  loyaltyPoints: number;
  referralsCount: number;
  referralCode: string;
  tier: 'Bronze' | 'Silver' | 'Gold' | 'VIP Rose Gold';
  progressHistory: {
    date: string;
    weightKg?: number;
    waistCm?: number;
    skinClearanceRating?: number; // 1-10
    notations: string;
  }[];
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  summary: string;
  content: string;
  date: string;
  readTime: string;
  author: string;
  imageUrl: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  text: string;
  date: string;
  source: 'Google Review' | 'Verified Guest';
  treatment: string;
}

export interface Message {
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}
