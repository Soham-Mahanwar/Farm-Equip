import React from 'react';
import type { Equipment } from '../types';
import { BOOKINGS_DATA } from '../constants';

interface ViewBookingsModalProps {
  equipment: Equipment;
  onClose: () => void;
}

export const ViewBookingsModal: React.FC<ViewBookingsModalProps> = ({ equipment, onClose }) => {
  const upcomingBookings = BOOKINGS_DATA.filter(b => b.isUpcoming);
  const pastBookings = BOOKINGS_DATA.filter(b => !b.isUpcoming);

  return (
    <div className="fixed inset-0 z-40 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden transform transition-all animate-scale-in flex flex-col h-[90vh]">
        <div className="p-6 border-b">
          <h2 className="text-2xl font-bold text-gray-800">Bookings for {equipment.name}</h2>
          <p className="text-gray-500">View upcoming and past bookings for this equipment.</p>
        </div>
        <div className="p-6 flex-grow overflow-y-auto">
          <section>
            <h3 className="text-lg font-semibold text-emerald-700 mb-3">Upcoming Bookings</h3>
            <div className="space-y-3">
              {upcomingBookings.length > 0 ? upcomingBookings.map(booking => (
                <div key={booking.id} className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-bold text-gray-800">{booking.farmerName}</p>
                      <p className="text-sm text-gray-600">{booking.startDate} - {booking.endDate}</p>
                    </div>
                    <p className="text-lg font-semibold text-emerald-600">₹{booking.totalCost.toLocaleString()}</p>
                  </div>
                </div>
              )) : <p className="text-sm text-gray-500">No upcoming bookings.</p>}
            </div>
          </section>

          <section className="mt-8">
            <h3 className="text-lg font-semibold text-gray-600 mb-3">Past Bookings</h3>
            <div className="space-y-3">
              {pastBookings.length > 0 ? pastBookings.map(booking => (
                <div key={booking.id} className="bg-gray-100 border border-gray-200 rounded-lg p-4">
                   <div className="flex justify-between items-start">
                     <div>
                      <p className="font-bold text-gray-700">{booking.farmerName}</p>
                      <p className="text-sm text-gray-500">{booking.startDate} - {booking.endDate}</p>
                    </div>
                    <p className="text-lg font-semibold text-gray-700">₹{booking.totalCost.toLocaleString()}</p>
                  </div>
                </div>
              )) : <p className="text-sm text-gray-500">No past bookings.</p>}
            </div>
          </section>
        </div>
        <div className="bg-gray-50 px-6 py-4 flex justify-end">
          <button onClick={onClose} className="px-6 py-2 text-sm font-medium text-white bg-emerald-600 rounded-lg hover:bg-emerald-700 shadow">Close</button>
        </div>
      </div>
       <style>{`
        @keyframes scale-in {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        .animate-scale-in { animation: scale-in 0.2s ease-out forwards; }
      `}</style>
    </div>
  );
};
