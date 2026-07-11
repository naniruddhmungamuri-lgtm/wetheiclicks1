export type UserRole = 'admin' | 'creator' | 'client';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  specialty?: string;
  status?: 'Available' | 'In Session' | 'O.O.O' | 'Ready';
  rating?: number;
  totalShoots?: number;
}

export interface Service {
  id: string;
  name: string;
  price: number;
  description: string;
  duration: string;
  icon: string;
}

export interface Booking {
  id: string; // e.g., SLOT-8821
  clientName: string;
  clientAvatar?: string;
  serviceId: string;
  serviceName: string;
  date: string;
  time: string;
  location: string;
  status: 'pending' | 'assigned' | 'completed';
  assignedCreatorId?: string;
  assignedCreatorName?: string;
  assignedCreatorAvatar?: string;
  amount: number;
  img: string;
  iso?: string;
  brief?: string;
}
