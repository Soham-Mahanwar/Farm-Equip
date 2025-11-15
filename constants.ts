import type { Equipment, Category, Provider, Booking, Notification, FarmerBooking } from './types';
import { TractorIcon } from './components/icons/TractorIcon';
import { HarvesterIcon } from './components/icons/HarvesterIcon';
import { RotavatorIcon } from './components/icons/RotavatorIcon';

export const PROVIDERS: Provider[] = [
  { id: 'p1', name: 'Sunrise Farms', avatarUrl: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100&h=100', rating: 4.8, reviews: 120, equipmentCount: 5, location: 'Sangrur, Punjab' },
  { id: 'p2', name: 'Green Valley Rentals', avatarUrl: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100&h=100', rating: 4.5, reviews: 85, equipmentCount: 3, location: 'Ludhiana, Punjab' },
  { id: 'p3', name: 'Harvest Pro', avatarUrl: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100&h=100', rating: 4.9, reviews: 210, equipmentCount: 4, location: 'Patiala, Punjab' },
  { id: 'p4', name: 'Agri-Solutions Inc.', avatarUrl: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=100&h=100', rating: 4.7, reviews: 150, equipmentCount: 3, location: 'Amritsar, Punjab' },
];

export const CATEGORIES: Category[] = [
  { id: 'all', name: 'All', icon: () => null },
  { id: 'tractor', name: 'Tractors', icon: TractorIcon },
  { id: 'harvester', name: 'Harvesters', icon: HarvesterIcon },
  { id: 'rotavator', name: 'Rotavators', icon: RotavatorIcon },
];

export const EQUIPMENT_DATA: Equipment[] = [
  {
    id: 'e2', name: 'John Deere 5050D', category: 'tractor', images: ['https://images.pexels.com/photos/2933243/pexels-photo-2933243.jpeg?auto=compress&cs=tinysrgb&w=800&h=600'], pricePerHour: 650, pricePerDay: 6000, provider: PROVIDERS[1], location: { top: '55%', left: '40%' },
  },
  {
    id: 'e3', name: 'Claas Dominator 40', category: 'harvester', images: ['https://images.pexels.com/photos/277477/pexels-photo-277477.jpeg?auto=compress&cs=tinysrgb&w=800&h=600'], pricePerHour: 2000, pricePerDay: 18000, provider: PROVIDERS[2], location: { top: '40%', left: '70%' },
  },
  {
    id: 'e4', name: 'Shaktiman Rotavator', category: 'rotavator', images: ['https://images.pexels.com/photos/8468817/pexels-photo-8468817.jpeg?auto=compress&cs=tinysrgb&w=800&h=600'], pricePerHour: 300, pricePerDay: 2500, provider: PROVIDERS[0], location: { top: '70%', left: '15%' },
  },
  {
    id: 'e5', name: 'Sonalika DI 745 III', category: 'tractor', images: ['https://images.pexels.com/photos/2154673/pexels-photo-2154673.jpeg?auto=compress&cs=tinysrgb&w=800&h=600'], pricePerHour: 550, pricePerDay: 5000, provider: PROVIDERS[2], location: { top: '65%', left: '80%' },
  },
  {
    id: 'e6', name: 'New Holland 3630', category: 'tractor', images: ['https://images.pexels.com/photos/1484516/pexels-photo-1484516.jpeg?auto=compress&cs=tinysrgb&w=800&h=600'], pricePerHour: 700, pricePerDay: 6500, provider: PROVIDERS[3], location: { top: '20%', left: '50%' },
  },
  {
    id: 'e7', name: 'Kartar 4000 Harvester', category: 'harvester', images: ['https://images.pexels.com/photos/225250/pexels-photo-225250.jpeg?auto=compress&cs=tinysrgb&w=800&h=600'], pricePerHour: 2500, pricePerDay: 22000, provider: PROVIDERS[0], location: { top: '80%', left: '60%' },
  },
   {
    id: 'e8', name: 'Massey Ferguson 241', category: 'tractor', images: ['https://images.pexels.com/photos/4508643/pexels-photo-4508643.jpeg?auto=compress&cs=tinysrgb&w=800&h=600'], pricePerHour: 600, pricePerDay: 5500, provider: PROVIDERS[1], location: { top: '15%', left: '10%' },
  },
  {
    id: 'e9', name: 'Fieldking Rotavator', category: 'rotavator', images: ['https://images.pexels.com/photos/10833777/pexels-photo-10833777.jpeg?auto=compress&cs=tinysrgb&w=800&h=600'], pricePerHour: 320, pricePerDay: 2800, provider: PROVIDERS[2], location: { top: '50%', left: '90%' },
  },
   {
    id: 'e10', name: 'Eicher 380', category: 'tractor', images: ['https://images.pexels.com/photos/267832/pexels-photo-267832.jpeg?auto=compress&cs=tinysrgb&w=800&h=600'], pricePerHour: 520, pricePerDay: 4800, provider: PROVIDERS[3], location: { top: '85%', left: '35%' },
  },
];

export const PROVIDER_EQUIPMENT_DATA: Equipment[] = [
  {
    id: 'pe2', name: 'Class Harvester', category: 'Harvester', rating: 4.9, images: ['https://images.pexels.com/photos/567979/pexels-photo-567979.jpeg?auto=compress&cs=tinysrgb&w=800&h=600'], pricePerHour: 2200, pricePerDay: 20000, provider: PROVIDERS[1], location: { top: '0', left: '0' },
  },
   {
    id: 'pe3', name: 'Fieldking Rotavator', category: 'Rotavator', rating: 4.7, images: ['https://images.pexels.com/photos/58597/pexels-photo-58597.jpeg?auto=compress&cs=tinysrgb&w=800&h=600'], pricePerHour: 350, pricePerDay: 3000, provider: PROVIDERS[1], location: { top: '0', left: '0' },
  },
];

export const BOOKINGS_DATA: Booking[] = [
  { id: 'b1', farmerName: 'Gurpreet Singh', startDate: '25 Jul, 10:00 AM', endDate: '25 Jul, 02:00 PM', totalCost: 2800, isUpcoming: true },
  { id: 'b2', farmerName: 'Manpreet Kaur', startDate: '28 Jul, 08:00 AM', endDate: '28 Jul, 06:00 PM', totalCost: 7000, isUpcoming: true },
  { id: 'b3', farmerName: 'Harmanjot Singh', startDate: '15 Jul, 09:00 AM', endDate: '15 Jul, 01:00 PM', totalCost: 2800, isUpcoming: false },
  { id: 'b4', farmerName: 'Simranjeet Kaur', startDate: '05 Jul, 11:00 AM', endDate: '06 Jul, 11:00 AM', totalCost: 6500, isUpcoming: false },
];

export const FARMER_BOOKINGS_DATA: FarmerBooking[] = [
  {
    id: 'fb1',
    equipmentName: 'John Deere 5050D',
    equipmentCategory: 'Tractor',
    equipmentImage: 'https://images.pexels.com/photos/2933243/pexels-photo-2933243.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
    providerName: 'Green Valley Rentals',
    startDate: '01 Aug, 10:00 AM',
    endDate: '01 Aug, 02:00 PM',
    totalCost: 2600,
    isUpcoming: true,
  },
  {
    id: 'fb2',
    equipmentName: 'Claas Dominator 40',
    equipmentCategory: 'Harvester',
    equipmentImage: 'https://images.pexels.com/photos/277477/pexels-photo-277477.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
    providerName: 'Harvest Pro',
    startDate: '05 Aug, 09:00 AM',
    endDate: '05 Aug, 05:00 PM',
    totalCost: 16000,
    isUpcoming: true,
  },
  {
    id: 'fb3',
    equipmentName: 'Shaktiman Rotavator',
    equipmentCategory: 'Rotavator',
    equipmentImage: 'https://images.pexels.com/photos/8468817/pexels-photo-8468817.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
    providerName: 'Sunrise Farms',
    startDate: '20 Jul, 11:00 AM',
    endDate: '20 Jul, 01:00 PM',
    totalCost: 600,
    isUpcoming: false,
  },
];


export const NOTIFICATIONS_DATA: Omit<Notification, 'id'>[] = [
    { title: "New Booking Request", message: "Gurpreet Singh wants to book your Class Harvester for 4 hours.", time: "1 min ago", type: 'booking_request' },
    { title: "Payment Received", message: "Payment of ₹2800 received from Harmanjot Singh.", time: "5 mins ago", type: 'info' },
    { title: "New Review", message: "Simranjeet Kaur left a 5-star review for your Class Harvester.", time: "1 hour ago", type: 'info' },
    { title: "Upcoming Booking", message: "Reminder: Manpreet Kaur's booking starts in 2 hours.", time: "now", type: 'info' },
];