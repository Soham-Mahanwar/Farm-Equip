import create from 'zustand';
import type { View, UserRole, Equipment, FarmerBooking } from '../types';
import { FARMER_BOOKINGS_DATA } from '../constants';

interface AppState {
  view: View;
  userRole: UserRole | null;
  isAuthenticated: boolean;
  bookingEquipment: Equipment | null;
  farmerBookings: FarmerBooking[];

  navigate: (view: View) => void;
  selectRole: (role: UserRole) => void;
  authSuccess: () => void;
  logout: () => void;
  openBookingModal: (equipment: Equipment) => void;
  closeBookingModal: () => void;
  addBooking: (equipment: Equipment, durationHours: number, totalCost: number, startDate: Date) => void;
}

const useStore = create<AppState>((set) => ({
  view: 'welcome',
  userRole: null,
  isAuthenticated: false,
  bookingEquipment: null,
  farmerBookings: FARMER_BOOKINGS_DATA,

  navigate: (view) => set({ view }),
  selectRole: (role) => set({ userRole: role, view: 'login' }),
  authSuccess: () => set((state) => ({
    isAuthenticated: true,
    view: state.userRole === 'farmer' ? 'farmerDashboard' : 'providerDashboard'
  })),
  logout: () => set({
    userRole: null,
    isAuthenticated: false,
    view: 'welcome'
  }),
  openBookingModal: (equipment) => set({ bookingEquipment: equipment }),
  closeBookingModal: () => set({ bookingEquipment: null }),
  addBooking: (equipment, durationHours, totalCost, startDate) => {
    const endDate = new Date(startDate.getTime() + durationHours * 60 * 60 * 1000);

    const formatDate = (date: Date) => {
        return date.toLocaleString('en-IN', {
            day: '2-digit',
            month: 'short',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true,
        }).replace(',', '');
    };

    const newBooking: FarmerBooking = {
        id: `fb${Date.now()}`,
        equipmentName: equipment.name,
        equipmentCategory: equipment.category,
        equipmentImage: equipment.images[0],
        providerName: equipment.provider.name,
        startDate: formatDate(startDate),
        endDate: formatDate(endDate),
        totalCost: totalCost,
        isUpcoming: true,
    };

    set((state) => ({
      farmerBookings: [newBooking, ...state.farmerBookings]
    }));
  },
}));

export default useStore;
