import React, { useState } from 'react';
import { WelcomeScreen } from './components/WelcomeScreen';
import { LoginScreen } from './components/LoginScreen';
import { RegistrationScreen } from './components/RegistrationScreen';
import { FarmerDashboard } from './components/FarmerDashboard';
import { ProviderDashboard } from './components/ProviderDashboard';
import { FarmerMapScreen } from './components/FarmerMapScreen';
import { BookingModal } from './components/BookingModal';
import type { UserRole, View, Equipment, FarmerBooking } from './types';
import { FARMER_BOOKINGS_DATA } from './constants';


function App() {
  const [view, setView] = useState<View>('welcome');
  const [userRole, setUserRole] = useState<UserRole | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [animationKey, setAnimationKey] = useState(0);

  // State for global booking modal
  const [bookingEquipment, setBookingEquipment] = useState<Equipment | null>(null);
  const [farmerBookings, setFarmerBookings] = useState<FarmerBooking[]>(FARMER_BOOKINGS_DATA);


  const handleNavigate = (newView: View) => {
    setView(newView);
    setAnimationKey(prevKey => prevKey + 1); // Trigger re-animation
  };

  const handleSelectRole = (role: UserRole) => {
    setUserRole(role);
    handleNavigate('login');
  };
  
  const handleAuthSuccess = () => {
    setIsAuthenticated(true);
    if (userRole === 'farmer') {
      handleNavigate('farmerDashboard');
    } else if (userRole === 'provider') {
      handleNavigate('providerDashboard');
    }
  };

  const handleLogout = () => {
    setUserRole(null);
    setIsAuthenticated(false);
    handleNavigate('welcome');
  };
  
  const handleOpenBookingModal = (equipment: Equipment) => {
    setBookingEquipment(equipment);
  };

  const handleCloseBookingModal = () => {
    setBookingEquipment(null);
  };

  const handleAddBooking = (equipment: Equipment, durationHours: number, totalCost: number, startDate: Date) => {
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
    setFarmerBookings(prev => [newBooking, ...prev]);
  };

  const renderView = () => {
    if (!isAuthenticated) {
       switch (view) {
        case 'login':
          return <LoginScreen role={userRole!} onLogin={handleAuthSuccess} onNavigate={handleNavigate} onBack={() => handleNavigate('welcome')} />;
        case 'register':
          return <RegistrationScreen role={userRole!} onRegister={handleAuthSuccess} onNavigate={handleNavigate} onBack={() => handleNavigate('login')} />;
        case 'welcome':
        default:
          return <WelcomeScreen onSelectRole={handleSelectRole} />;
      }
    }

    switch (view) {
      case 'farmerDashboard':
        return <FarmerDashboard onNavigate={handleNavigate} onLogout={handleLogout} onBookEquipment={handleOpenBookingModal} farmerBookings={farmerBookings} />;
      case 'farmerMap':
        return <FarmerMapScreen onNavigate={handleNavigate} onBookEquipment={handleOpenBookingModal} />;
      case 'providerDashboard':
        return <ProviderDashboard onLogout={handleLogout} />;
      default:
        // Fallback for authenticated users if view is somehow incorrect
        return <FarmerDashboard onNavigate={handleNavigate} onLogout={handleLogout} onBookEquipment={handleOpenBookingModal} farmerBookings={farmerBookings} />;
    }
  };

  return (
    <div key={animationKey} className="h-screen w-screen bg-gray-50 font-sans animate-fade-in">
      {renderView()}
      {bookingEquipment && (
         <BookingModal
          equipment={bookingEquipment}
          onClose={handleCloseBookingModal}
          onBookingConfirmed={handleAddBooking}
        />
      )}
    </div>
  );
}

export default App;
