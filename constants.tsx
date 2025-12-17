
import { OrderStatus, Order, Rider, Restaurant, RoadmapItem, PromoCode, MarketingBanner } from './types';

export const INITIAL_ORDERS: Order[] = [
  { id: 'FG-1024', customerName: 'Ariful Islam', restaurantName: 'Sultan\'s Dine', total: 1250, status: OrderStatus.DELIVERING, riderName: 'Sakib Ahmed', timestamp: '10:45 AM' },
  { id: 'FG-1025', customerName: 'Nusrat Jahan', restaurantName: 'Takeout', total: 450, status: OrderStatus.ACCEPTED, timestamp: '11:02 AM' },
  { id: 'FG-1026', customerName: 'Tanvir Hossain', restaurantName: 'Burger King', total: 820, status: OrderStatus.PENDING, timestamp: '11:15 AM' },
];

export const INITIAL_RIDERS: Rider[] = [
  { id: 'R-001', name: 'Sakib Ahmed', status: 'on-delivery', battery: 85, wallet: 1450, location: { lat: 23.8103, lng: 90.4125 } },
  { id: 'R-002', name: 'Mehedi Hasan', status: 'active', battery: 92, wallet: 890, location: { lat: 23.7509, lng: 90.3935 } },
  { id: 'R-003', name: 'Kamal Uddin', status: 'inactive', battery: 12, wallet: 0, location: { lat: 23.7940, lng: 90.4043 } },
];

export const INITIAL_RESTAURANTS: Restaurant[] = [
  { id: 'RES-01', name: 'Sultan\'s Dine', rating: 4.8, activeOrders: 5, status: 'open', commissionRate: 15 },
  { id: 'RES-02', name: 'Takeout', rating: 4.5, activeOrders: 2, status: 'open', commissionRate: 12 },
  { id: 'RES-03', name: 'Kacchi Bhai', rating: 4.7, activeOrders: 0, status: 'open', commissionRate: 15 },
];

export const INITIAL_PROMOS: PromoCode[] = [
  { id: 'P1', code: 'FAST50', discount: 50, type: 'percentage', usageLimit: 100, used: 45 },
  { id: 'P2', code: 'WELCOMEBD', discount: 100, type: 'fixed', usageLimit: 500, used: 120 },
];

export const INITIAL_BANNERS: MarketingBanner[] = [
  { id: 'B1', title: 'Friday Feast', image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80', active: true },
  { id: 'B2', title: 'Burger Weekend', image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=800&q=80', active: true },
];

export const INITIAL_ROADMAP: RoadmapItem[] = [
  { id: '1', category: 'Technical', task: 'Google Play Console Setup', completed: false, details: '$25 one-time fee.' },
  { id: '2', category: 'Technical', task: 'Backend Architecture Design', completed: true, details: 'Node.js + PostgreSQL schema defined.' },
  { id: '3', category: 'Business', task: 'Trade License', completed: false, details: 'Apply at City Corporation.' },
  { id: '4', category: 'Operations', task: 'Rider Kit Design', completed: true, details: 'T-shirts and Insulated Bags.' },
  { id: '5', category: 'Business', task: 'Payment Gateway (SSLCommerz)', completed: false, details: 'Integration for bKash/Nagad.' },
];
