import React, { useState } from 'react';
import type { View, Provider, Equipment, FarmerBooking } from '../types';
import { ScreenHeader } from './ScreenHeader';
import { ProviderCard } from './ProviderCard';
import { ProviderEquipmentListModal } from './ProviderEquipmentListModal';
import { PROVIDERS } from '../constants';

interface FarmerDashboardProps {
  onNavigate: (view: View) => void;
  onLogout: () => void;
  onBookEquipment: (equipment: Equipment) => void;
  farmerBookings: FarmerBooking[];
}

const BookingCard: React.FC<{ booking: FarmerBooking }> = ({ booking }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden flex gap-4 p-4 transition-shadow hover:shadow-lg">
      <img src={booking.equipmentImage} alt={booking.equipmentName} className="w-24 h-24 object-cover rounded-md" />
      <div className="flex-grow">
        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${booking.isUpcoming ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-700'}`}>
          {booking.isUpcoming ? 'Upcoming' : 'Completed'}
        </span>
        <h4 className="text-lg font-bold text-gray-800 mt-1">{booking.equipmentName}</h4>
        <p className="text-sm text-gray-500">from {booking.providerName}</p>
        <div className="text-sm text-gray-600 mt-2 border-t pt-2">
          <p><strong>From:</strong> {booking.startDate}</p>
          <p><strong>To:</strong> {booking.endDate}</p>
        </div>
      </div>
      <div className="flex flex-col justify-between items-end">
        <p className="text-lg font-bold text-emerald-600">₹{booking.totalCost.toLocaleString()}</p>
        {!booking.isUpcoming && (
          <button className="text-xs font-semibold text-emerald-700 bg-emerald-100 px-3 py-1.5 rounded-full hover:bg-emerald-200 transition-colors">
            Leave Review
          </button>
        )}
      </div>
    </div>
  );
};

export const FarmerDashboard: React.FC<FarmerDashboardProps> = ({ onNavigate, onLogout, onBookEquipment, farmerBookings }) => {
  const [viewingProvider, setViewingProvider] = useState<Provider | null>(null);
  const [activeTab, setActiveTab] = useState<'providers' | 'bookings'>('providers');
  const [bookingFilter, setBookingFilter] = useState<'upcoming' | 'past'>('upcoming');

  const handleViewEquipment = (provider: Provider) => {
    setViewingProvider(provider);
  };

  const handleCloseModal = () => {
    setViewingProvider(null);
  };
  
  const filteredBookings = farmerBookings.filter(b => bookingFilter === 'upcoming' ? b.isUpcoming : !b.isUpcoming);


  return (
    <div className="flex flex-col h-full bg-gray-50">
      <ScreenHeader 
        title="FarmEquip Connect" 
        actions={<button onClick={onLogout} className="text-sm font-medium text-gray-600 hover:text-emerald-600">Logout</button>}
      />
      <main className="flex-grow p-4 overflow-y-auto">
        <div className="max-w-4xl mx-auto">
          <div 
            className="relative p-6 rounded-xl shadow-lg mb-6 text-center text-white overflow-hidden bg-cover bg-center"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1583489783983-58602b4a87b5?q=80&w=1920&h=1080&fit=crop')" }}
          >
            <div className="absolute inset-0 bg-black/50" />
            <div className="relative z-10">
              <h2 className="text-3xl font-bold">Find Equipment Near You</h2>
              <p className="text-gray-200 mt-1 mb-4">Explore providers on the map or view their listings directly.</p>
              <button
                onClick={() => onNavigate('farmerMap')}
                className="px-8 py-3 bg-emerald-600 text-white font-bold rounded-lg shadow-lg hover:bg-emerald-700 transition-all transform hover:scale-105"
              >
                Explore Map
              </button>
            </div>
          </div>

          <div className="mb-4 border-b border-gray-200">
            <nav className="flex -mb-px space-x-6">
              <button
                onClick={() => setActiveTab('providers')}
                className={`py-3 px-1 border-b-2 text-sm font-semibold transition-colors ${
                  activeTab === 'providers'
                    ? 'border-emerald-500 text-emerald-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Nearby Providers
              </button>
              <button
                onClick={() => setActiveTab('bookings')}
                className={`py-3 px-1 border-b-2 text-sm font-semibold transition-colors ${
                  activeTab === 'bookings'
                    ? 'border-emerald-500 text-emerald-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                My Bookings
              </button>
            </nav>
          </div>

          {activeTab === 'providers' && (
            <div className="grid gap-4 md:grid-cols-2 animate-fade-in">
              {PROVIDERS.map(provider => (
                <ProviderCard 
                  key={provider.id} 
                  provider={provider} 
                  onViewEquipment={handleViewEquipment} 
                />
              ))}
            </div>
          )}

          {activeTab === 'bookings' && (
            <div className="animate-fade-in">
              <div className="flex items-center gap-2 p-1 bg-gray-200 rounded-lg mb-4 w-fit">
                 <button 
                    onClick={() => setBookingFilter('upcoming')}
                    className={`px-4 py-1.5 text-sm font-semibold rounded-md transition-colors ${bookingFilter === 'upcoming' ? 'bg-white shadow-sm text-gray-800' : 'text-gray-600 hover:bg-gray-300/50'}`}>
                    Upcoming
                </button>
                <button 
                    onClick={() => setBookingFilter('past')}
                    className={`px-4 py-1.5 text-sm font-semibold rounded-md transition-colors ${bookingFilter === 'past' ? 'bg-white shadow-sm text-gray-800' : 'text-gray-600 hover:bg-gray-300/50'}`}>
                    Past
                </button>
              </div>

              <div className="space-y-4">
                {filteredBookings.length > 0 ? (
                  filteredBookings.map(booking => <BookingCard key={booking.id} booking={booking} />)
                ) : (
                  <div className="text-center py-10">
                    <p className="text-gray-500">You have no {bookingFilter} bookings.</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </main>
      {viewingProvider && (
        <ProviderEquipmentListModal
            provider={viewingProvider}
            onClose={handleCloseModal}
            onBookNow={onBookEquipment}
        />
      )}
    </div>
  );
};