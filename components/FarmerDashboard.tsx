import React, { useState } from 'react';
import type { View, Provider, Equipment, FarmerBooking } from '../types';
import { Header } from './Header';
import { ProviderCard } from './ProviderCard';
import { ProviderEquipmentListModal } from './ProviderEquipmentListModal';
import { PROVIDERS } from '../constants';
import { MapPinIcon } from './icons/MapPinIcon';
import { CalendarIcon } from './icons/CalendarIcon';
import { StarIcon } from './icons/StarIcon';

interface FarmerDashboardProps {
  onNavigate: (view: View) => void;
  onLogout: () => void;
  onBookEquipment: (equipment: Equipment) => void;
  farmerBookings: FarmerBooking[];
}

const BookingCard: React.FC<{ booking: FarmerBooking }> = ({ booking }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden flex items-start gap-5 p-5 border border-gray-100 hover:shadow-xl hover:border-emerald-500/50 transition-all duration-300">
      <img src={booking.equipmentImage} alt={booking.equipmentName} className="w-28 h-28 object-cover rounded-lg flex-shrink-0" />
      <div className="flex-grow">
         <div className="flex justify-between items-start">
            <div>
                 <span className={`inline-block text-xs font-bold px-3 py-1 rounded-full mb-2 ${booking.isUpcoming ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-100 text-gray-800'}`}>
                    {booking.isUpcoming ? 'Upcoming' : 'Completed'}
                </span>
                <h4 className="text-xl font-bold text-gray-900">{booking.equipmentName}</h4>
                <p className="text-sm text-gray-500">with {booking.providerName}</p>
            </div>
             <p className="text-xl font-bold text-emerald-600">₹{booking.totalCost.toLocaleString()}</p>
        </div>

        <div className="text-sm text-gray-600 mt-3 border-t border-gray-100 pt-3 flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <CalendarIcon className="w-4 h-4 text-gray-400" />
            <span><span className="font-semibold">From:</span> {booking.startDate}</span>
          </div>
           <div className="flex items-center gap-2">
            <CalendarIcon className="w-4 h-4 text-gray-400" />
            <span><span className="font-semibold">To:</span> {booking.endDate}</span>
          </div>
        </div>
      </div>
       {!booking.isUpcoming && (
        <div className="self-end">
            <button className="flex items-center gap-1.5 text-sm font-semibold text-emerald-700 bg-emerald-100 px-4 py-2 rounded-lg hover:bg-emerald-200 transition-colors">
                <StarIcon className="w-4 h-4" />
                <span>Review</span>
            </button>
        </div>
        )}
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
    <div className="flex flex-col h-full bg-gray-50 font-sans">
      <Header
        title="Welcome, Farmer!"
        onLogout={onLogout}
      />
      <main className="flex-grow p-6 overflow-y-auto">
        <div className="max-w-5xl mx-auto">
          <div 
            className="relative p-8 rounded-2xl shadow-xl mb-8 text-white overflow-hidden bg-gradient-to-r from-emerald-600 to-green-500"
          >
            <div className="relative z-10 flex justify-between items-center">
                <div>
                    <h2 className="text-4xl font-extrabold">Find Equipment Near You</h2>
                    <p className="text-green-100 mt-2 max-w-lg">Explore providers on our interactive map or browse listings from trusted partners.</p>
                </div>
                <button
                    onClick={() => onNavigate('farmerMap')}
                    className="flex-shrink-0 flex items-center gap-3 px-8 py-4 bg-white text-emerald-700 font-bold rounded-xl shadow-lg hover:bg-green-50 transform hover:scale-105 transition-all duration-300"
                >
                    <MapPinIcon className="w-6 h-6" />
                    <span>Explore Map</span>
                </button>
            </div>
          </div>

          <div className="mb-6">
            <div className="flex w-fit items-center gap-2 p-1.5 bg-gray-200 rounded-xl">
               <button
                onClick={() => setActiveTab('providers')}
                className={`px-6 py-2.5 text-base font-bold rounded-lg transition-all duration-300 ${
                  activeTab === 'providers'
                    ? 'bg-white shadow-md text-emerald-700'
                    : 'text-gray-600 hover:bg-gray-300/50'
                }`}
              >
                Nearby Providers
              </button>
              <button
                onClick={() => setActiveTab('bookings')}
                className={`px-6 py-2.5 text-base font-bold rounded-lg transition-all duration-300 ${
                  activeTab === 'bookings'
                    ? 'bg-white shadow-md text-emerald-700'
                    : 'text-gray-600 hover:bg-gray-300/50'
                }`}
              >
                My Bookings
              </button>
            </div>
          </div>

          {activeTab === 'providers' && (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 animate-fade-in">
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
              <div className="flex items-center gap-2 p-1.5 bg-gray-200 rounded-xl mb-6 w-fit">
                 <button 
                    onClick={() => setBookingFilter('upcoming')}
                    className={`px-5 py-2 text-sm font-semibold rounded-lg transition-colors ${bookingFilter === 'upcoming' ? 'bg-white shadow text-gray-900' : 'text-gray-600 hover:bg-gray-300/50'}`}>
                    Upcoming
                </button>
                <button 
                    onClick={() => setBookingFilter('past')}
                    className={`px-5 py-2 text-sm font-semibold rounded-lg transition-colors ${bookingFilter === 'past' ? 'bg-white shadow text-gray-900' : 'text-gray-600 hover:bg-gray-300/50'}`}>
                    Past
                </button>
              </div>

              <div className="space-y-6">
                {filteredBookings.length > 0 ? (
                  filteredBookings.map(booking => <BookingCard key={booking.id} booking={booking} />)
                ) : (
                  <div className="text-center py-16 bg-white rounded-xl shadow border">
                    <h3 className="text-xl font-semibold text-gray-800">No {bookingFilter} bookings found</h3>
                    <p className="text-gray-500 mt-2">Your {bookingFilter} bookings will appear here.</p>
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