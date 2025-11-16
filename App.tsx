import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import useStore from './store';
import { WelcomeScreen } from './components/WelcomeScreen';
import { LoginScreen } from './components/LoginScreen';
import { RegistrationScreen } from './components/RegistrationScreen';
import { FarmerDashboard } from './components/FarmerDashboard';
import { ProviderDashboard } from './components/ProviderDashboard';
import { FarmerMapScreen } from './components/FarmerMapScreen';
import { BookingModal } from './components/BookingModal';

const pageVariants = {
  initial: {
    opacity: 0,
    x: "-100vw",
    scale: 0.8
  },
  in: {
    opacity: 1,
    x: 0,
    scale: 1
  },
  out: {
    opacity: 0,
    x: "100vw",
    scale: 1.2
  }
};

const pageTransition = {
  type: "tween",
  ease: "anticipate",
  duration: 0.5
};

function App() {
  const {
    view,
    userRole,
    isAuthenticated,
    bookingEquipment,
    farmerBookings,
    navigate,
    selectRole,
    authSuccess,
    logout,
    openBookingModal,
    closeBookingModal,
    addBooking,
  } = useStore();

  const renderView = () => {
    let componentToRender;
    if (!isAuthenticated) {
       switch (view) {
        case 'login':
          componentToRender = <LoginScreen role={userRole!} onLogin={authSuccess} onNavigate={navigate} onBack={() => navigate('welcome')} />;
          break;
        case 'register':
          componentToRender = <RegistrationScreen role={userRole!} onRegister={authSuccess} onNavigate={navigate} onBack={() => navigate('login')} />;
          break;
        case 'welcome':
        default:
          componentToRender = <WelcomeScreen onSelectRole={selectRole} />;
          break;
      }
    } else {
      switch (view) {
        case 'farmerDashboard':
          componentToRender = <FarmerDashboard onNavigate={navigate} onLogout={logout} onBookEquipment={openBookingModal} farmerBookings={farmerBookings} />;
          break;
        case 'farmerMap':
          componentToRender = <FarmerMapScreen onNavigate={navigate} onBookEquipment={openBookingModal} />;
          break;
        case 'providerDashboard':
          componentToRender = <ProviderDashboard onLogout={logout} />;
          break;
        default:
          componentToRender = <FarmerDashboard onNavigate={navigate} onLogout={logout} onBookEquipment={openBookingModal} farmerBookings={farmerBookings} />;
          break;
      }
    }
    return (
      <motion.div
        key={view}
        initial="initial"
        animate="in"
        exit="out"
        variants={pageVariants}
        transition={pageTransition}
        className="h-full w-full"
      >
        {componentToRender}
      </motion.div>
    );
  };

  return (
    <div className="h-screen w-screen bg-gray-50 font-sans overflow-hidden">
      <AnimatePresence mode="wait">
        {renderView()}
      </AnimatePresence>
      {bookingEquipment && (
         <BookingModal
          equipment={bookingEquipment}
          onClose={closeBookingModal}
          onBookingConfirmed={addBooking}
        />
      )}
    </div>
  );
}

export default App;
