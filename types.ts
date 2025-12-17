
export enum OrderStatus {
  PENDING = 'PENDING',
  ACCEPTED = 'ACCEPTED',
  PICKING_UP = 'PICKING_UP',
  DELIVERING = 'DELIVERING',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED'
}

export interface Order {
  id: string;
  customerName: string;
  restaurantName: string;
  riderName?: string;
  total: number;
  status: OrderStatus;
  timestamp: string;
}

export interface Rider {
  id: string;
  name: string;
  status: 'active' | 'inactive' | 'on-delivery';
  battery: number;
  wallet: number;
  location: { lat: number; lng: number };
}

export interface Restaurant {
  id: string;
  name: string;
  rating: number;
  activeOrders: number;
  status: 'open' | 'closed';
  commissionRate: number;
}

export interface PromoCode {
  id: string;
  code: string;
  discount: number;
  type: 'percentage' | 'fixed';
  usageLimit: number;
  used: number;
}

export interface MarketingBanner {
  id: string;
  title: string;
  image: string;
  active: boolean;
}

export interface RoadmapItem {
  id: string;
  category: 'Technical' | 'Business' | 'Operations';
  task: string;
  completed: boolean;
  details: string;
}

export type View = 'dashboard' | 'orders' | 'restaurants' | 'riders' | 'marketing' | 'communications' | 'roadmap' | 'ai-consultant' | 'customer-app' | 'rider-app';

export type AppMode = 'ADMIN' | 'CUSTOMER' | 'RIDER' | 'FULL_SYSTEM';
