import type { ComponentType } from 'react';

export interface Provider {
  id: string;
  name: string;
  avatarUrl: string;
  rating: number;
  reviews: number;
  equipmentCount: number;
  location: string;
}

export interface Equipment {
  id:string;
  name: string;
  category: string;
  images: string[];
  pricePerHour: number;
  pricePerDay: number;
  provider: Provider;
  location: {
    top: string;
    left: string;
  };
  rating?: number; // Optional rating for provider's equipment list
}

export interface Category {
  id: string;
  name: string;
  icon: ComponentType<{ className?: string }>;
}

export interface Booking {
  id: string;
  farmerName: string;
  startDate: string;
  endDate: string;
  totalCost: number;
  isUpcoming: boolean;
}

export interface FarmerBooking {
  id: string;
  equipmentName: string;
  equipmentCategory: string;
  equipmentImage: string;
  providerName: string;
  startDate: string;
  endDate: string;
  totalCost: number;
  isUpcoming: boolean;
}

export interface Notification {
  id: number;
  title: string;
  message: string;
  time: string;
  type?: 'booking_request' | 'info';
}

export type UserRole = 'farmer' | 'provider';
export type View = 'welcome' | 'login' | 'register' | 'farmerDashboard' | 'providerDashboard' | 'farmerMap';