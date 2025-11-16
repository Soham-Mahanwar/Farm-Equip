import React, { useState, useEffect } from 'react';
import { PROVIDER_EQUIPMENT_DATA, NOTIFICATIONS_DATA } from '../constants';
import { EquipmentCardProvider } from './EquipmentCardProvider';
import { AddEquipmentModal } from './AddEquipmentModal';
import { EditEquipmentModal } from './EditEquipmentModal';
import { ViewBookingsModal } from './ViewBookingsModal';
import { NotificationToast } from './NotificationToast';
import { Header } from './Header';
import { PlusIcon } from './icons/PlusIcon';
import { ListIcon } from './icons/ListIcon';
import { MapIcon } from './icons/MapIcon';
import type { Equipment, Notification } from '../types';

interface ProviderDashboardProps {
  onLogout: () => void;
}

export const ProviderDashboard: React.FC<ProviderDashboardProps> = ({ onLogout }) => {
  const [viewMode, setViewMode] = useState('list');
  const [providerEquipment, setProviderEquipment] = useState<Equipment[]>(PROVIDER_EQUIPMENT_DATA);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingEquipment, setEditingEquipment] = useState<Equipment | null>(null);
  const [viewingBookingsFor, setViewingBookingsFor] = useState<Equipment | null>(null);
  const [notification, setNotification] = useState<Notification | null>(null);
  const [notificationResponse, setNotificationResponse] = useState<Notification | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      const randomNotification = NOTIFICATIONS_DATA[Math.floor(Math.random() * NOTIFICATIONS_DATA.length)];
      setNotification({ ...randomNotification, id: Date.now() });
    }, 120000); // 2 minutes

    return () => clearInterval(interval);
  }, []);

  const handleAddEquipment = (newEquipment: Omit<Equipment, 'id' | 'provider' | 'location'>) => {
    const newId = `pe${providerEquipment.length + 1}${Date.now()}`;
    const fullNewEquipment: Equipment = {
      ...newEquipment,
      id: newId,
      provider: PROVIDER_EQUIPMENT_DATA[0].provider, // Mock provider
      location: { top: '0', left: '0' },
      rating: Math.round((Math.random() * 0.5 + 4.5) * 10) / 10, // Random rating 4.5-5.0
    };
    setProviderEquipment(prev => [fullNewEquipment, ...prev]);
    setIsAddModalOpen(false);
  };

  const handleOpenEditModal = (equipment: Equipment) => {
    setEditingEquipment(equipment);
  };

  const handleUpdateEquipment = (updatedData: Omit<Equipment, 'id' | 'provider' | 'location'>) => {
    if (!editingEquipment) return;
    
    setProviderEquipment(prev => 
        prev.map(eq => 
            eq.id === editingEquipment.id 
                ? { ...eq, ...updatedData } 
                : eq
        )
    );
    setEditingEquipment(null);
  };

  const handleRemoveEquipment = (equipmentId: string) => {
    if (window.confirm("Are you sure you want to remove this equipment? This action cannot be undone.")) {
      const equipmentToRemove = providerEquipment.find(eq => eq.id === equipmentId);
      setProviderEquipment(prevEquipment =>
        prevEquipment.filter(eq => eq.id !== equipmentId)
      );
      if (equipmentToRemove) {
        setNotificationResponse({
          id: Date.now(),
          title: 'Success',
          message: `'${equipmentToRemove.name}' has been removed.`,
          time: 'now',
          type: 'info',
        });
      }
    }
  };

  const handleViewBookings = (equipment: Equipment) => {
    setViewingBookingsFor(equipment);
  };

  const handleAcceptBooking = (notificationId: number) => {
    setNotification(null);
    setNotificationResponse({
        id: Date.now(),
        title: "Booking Accepted",
        message: "The booking has been confirmed and the farmer notified.",
        time: "now",
        type: 'info'
    });
  };

  const handleRejectBooking = (notificationId: number) => {
    setNotification(null);
    setNotificationResponse({
        id: Date.now(),
        title: "Booking Rejected",
        message: "The booking has been rejected.",
        time: "now",
        type: 'info'
    });
  };

  return (
    <div className="flex flex-col h-full bg-gray-50 font-sans">
        <Header
            title="Provider Dashboard"
            onLogout={onLogout}
        />

        <div className="bg-gradient-to-r from-emerald-600 to-green-500 text-white">
            <div className="max-w-7xl mx-auto px-6 py-8 flex justify-between items-center">
                <div>
                    <h2 className="text-4xl font-extrabold">Your Equipment Hub</h2>
                    <p className="text-green-100 mt-2 max-w-lg">Manage your listings, view bookings, and connect with farmers.</p>
                </div>
                <button
                onClick={() => setIsAddModalOpen(true)}
                className="flex-shrink-0 flex items-center gap-3 px-6 py-3 bg-white text-emerald-700 font-bold rounded-xl shadow-lg hover:bg-green-50 transform hover:scale-105 transition-all duration-300">
                    <PlusIcon className="w-6 h-6"/>
                    <span>Add New Equipment</span>
                </button>
            </div>
        </div>

      <main className="flex-grow p-6 overflow-y-auto">
        <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-gray-800">Your Equipment ({providerEquipment.length})</h3>
                <div className="flex items-center gap-2 p-1.5 bg-gray-200 rounded-xl">
                    <button 
                        onClick={() => setViewMode('list')}
                        className={`flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg transition-colors ${viewMode === 'list' ? 'bg-white shadow-md text-emerald-700' : 'text-gray-600 hover:bg-gray-300/50'}`}>
                        <ListIcon className="w-5 h-5" />
                        <span>List</span>
                    </button>
                    <button 
                        onClick={() => setViewMode('map')}
                        className={`flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg transition-colors ${viewMode === 'map' ? 'bg-white shadow-md text-emerald-700' : 'text-gray-600 hover:bg-gray-300/50'}`}>
                        <MapIcon className="w-5 h-5" />
                        <span>Map</span>
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {providerEquipment.map(equipment => (
                    <EquipmentCardProvider 
                      key={equipment.id} 
                      equipment={equipment} 
                      onViewBookings={handleViewBookings}
                      onEdit={handleOpenEditModal}
                      onRemove={handleRemoveEquipment}
                    />
                ))}
            </div>
        </div>
      </main>

      {isAddModalOpen && (
        <AddEquipmentModal 
          onClose={() => setIsAddModalOpen(false)}
          onAddEquipment={handleAddEquipment}
        />
      )}

      {editingEquipment && (
        <EditEquipmentModal
          equipment={editingEquipment}
          onClose={() => setEditingEquipment(null)}
          onUpdateEquipment={handleUpdateEquipment}
        />
      )}

      {viewingBookingsFor && (
        <ViewBookingsModal
          equipment={viewingBookingsFor}
          onClose={() => setViewingBookingsFor(null)}
        />
      )}

      {notification && (
        <NotificationToast 
          key={notification.id}
          notification={notification}
          onDismiss={() => setNotification(null)}
          onAccept={handleAcceptBooking}
          onReject={handleRejectBooking}
        />
      )}
      {notificationResponse && (
        <NotificationToast
          key={notificationResponse.id}
          notification={notificationResponse}
          onDismiss={() => setNotificationResponse(null)}
        />
       )}
    </div>
  );
};