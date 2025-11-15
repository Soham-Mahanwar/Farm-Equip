import React, { useState, useEffect } from 'react';
import { PROVIDER_EQUIPMENT_DATA, NOTIFICATIONS_DATA } from '../constants';
import { EquipmentCardProvider } from './EquipmentCardProvider';
import { AddEquipmentModal } from './AddEquipmentModal';
import { EditEquipmentModal } from './EditEquipmentModal';
import { ViewBookingsModal } from './ViewBookingsModal';
import { NotificationToast } from './NotificationToast';
import { PlusIcon } from './icons/PlusIcon';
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
    // Confirm with the user before permanently deleting the item.
    if (window.confirm("Are you sure you want to remove this equipment? This action cannot be undone.")) {
      const equipmentToRemove = providerEquipment.find(eq => eq.id === equipmentId);

      // Update state by filtering out the equipment with the matching ID.
      // This creates a new array, which correctly triggers a re-render in React.
      setProviderEquipment(prevEquipment =>
        prevEquipment.filter(eq => eq.id !== equipmentId)
      );

      // Show a confirmation toast to give the user feedback.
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
    setNotification(null); // Dismiss original
    setNotificationResponse({
        id: Date.now(),
        title: "Booking Accepted",
        message: "The booking has been confirmed and the farmer notified.",
        time: "now",
        type: 'info'
    });
  };

  const handleRejectBooking = (notificationId: number) => {
    setNotification(null); // Dismiss original
    setNotificationResponse({
        id: Date.now(),
        title: "Booking Rejected",
        message: "The booking has been rejected.",
        time: "now",
        type: 'info'
    });
  };

  return (
    <div className="flex flex-col h-full bg-gray-100">
        <header className="flex-shrink-0 bg-white shadow-sm z-10 border-b">
             <div className="flex items-center justify-between p-4 h-16 max-w-7xl mx-auto">
                 <h1 className="text-xl font-bold text-emerald-800">FarmEquip Connect</h1>
                 <button onClick={onLogout} className="text-sm font-medium text-gray-600 hover:text-emerald-600">Logout</button>
            </div>
        </header>

      <div 
        className="relative bg-cover bg-center text-white"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1615725227788-53a1645a2794?q=80&w=1920&h=1080&fit=crop')" }}
      >
        <div className="absolute inset-0 bg-[#3A5A40]/80" />
        <div className="relative z-10 max-w-7xl mx-auto p-6 flex justify-between items-center">
            <div>
                <h2 className="text-3xl font-bold">Provider Dashboard</h2>
                <p className="text-gray-200">Welcome, Returning User!</p>
            </div>
            <button 
              onClick={() => setIsAddModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2 bg-amber-400 text-amber-900 font-bold rounded-lg hover:bg-amber-500 transition-colors shadow-lg">
                <PlusIcon className="w-5 h-5"/>
                <span>Add Equipment</span>
            </button>
        </div>
      </div>

      <main className="flex-grow p-6 overflow-y-auto">
        <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-gray-800">Your Equipment ({providerEquipment.length})</h3>
                <div className="flex items-center gap-1 p-1 bg-gray-200 rounded-lg">
                    <button 
                        onClick={() => setViewMode('list')}
                        className={`px-4 py-1.5 text-sm font-semibold rounded-md transition-colors ${viewMode === 'list' ? 'bg-white shadow-sm' : 'text-gray-600 hover:bg-gray-300/50'}`}>
                        List
                    </button>
                    <button 
                        onClick={() => setViewMode('map')}
                        className={`px-4 py-1.5 text-sm font-semibold rounded-md transition-colors ${viewMode === 'map' ? 'bg-white shadow-sm' : 'text-gray-600 hover:bg-gray-300/50'}`}>
                        Map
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