import React, { useState } from 'react';
import type { UserRole, View } from '../types';
import { ScreenHeader } from './ScreenHeader';

interface LoginScreenProps {
  role: UserRole;
  onLogin: () => void;
  onBack: () => void;
  onNavigate: (view: View) => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ role, onLogin, onBack, onNavigate }) => {
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  
  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setOtpSent(true);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you'd verify the OTP. Here we just log in.
    onLogin();
  };

  return (
    <div className="flex flex-col h-full bg-white">
      <ScreenHeader title={`Sign In as ${role === 'farmer' ? 'Farmer' : 'Provider'}`} onBack={onBack} />
      <div 
        className="flex-grow flex items-center justify-center p-4 bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1492496913980-501348b61469?q=80&w=1920&h=1080&fit=crop')" }}
      >
        <div className="w-full max-w-sm mx-auto">
            <div className="bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-lg">
              {!otpSent ? (
                <form onSubmit={handleSendOtp}>
                  <h2 className="text-2xl font-bold text-center text-gray-800 mb-2">Enter your number</h2>
                  <p className="text-center text-gray-500 mb-6">We'll send you a confirmation code.</p>
                  <div className="mb-4">
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 sr-only">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/[^0-9]/g, '').slice(0, 10))}
                      placeholder="e.g., 9876543210"
                      className="w-full px-4 py-3 text-lg text-gray-900 border-2 border-gray-200 bg-white/70 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 transition"
                      required
                      maxLength={10}
                      inputMode="numeric"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full px-6 py-3 font-bold text-white bg-emerald-600 rounded-lg hover:bg-emerald-700 shadow-lg transition"
                  >
                    Send OTP
                  </button>
                </form>
              ) : (
                 <form onSubmit={handleLogin}>
                  <h2 className="text-2xl font-bold text-center text-gray-800 mb-2">Enter OTP</h2>
                  <p className="text-center text-gray-500 mb-6">Sent to +91 {phone}.</p>
                  <div className="mb-4">
                    <label htmlFor="otp" className="block text-sm font-medium text-gray-700 sr-only">OTP</label>
                    <input
                      type="text"
                      id="otp"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value.replace(/[^0-9]/g, ''))}
                      placeholder="1234"
                      className="w-full px-4 py-3 font-mono text-3xl text-center text-gray-900 border-2 border-gray-200 bg-white/70 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 transition"
                      required
                      maxLength={4}
                      inputMode="numeric"
                      autoComplete="one-time-code"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full px-6 py-3 font-bold text-white bg-emerald-600 rounded-lg hover:bg-emerald-700 shadow-lg transition"
                  >
                    Verify & Sign In
                  </button>
                   <button type="button" onClick={() => setOtpSent(false)} className="w-full mt-3 text-sm text-gray-500 hover:text-emerald-600">Change number</button>
                </form>
              )}
            </div>
             <p className="text-center text-sm text-gray-600 mt-6 bg-white/80 backdrop-blur-sm py-2 px-4 rounded-full w-fit mx-auto">
                Don't have an account?{' '}
                <button onClick={() => onNavigate('register')} className="font-semibold text-emerald-600 hover:underline">
                    Sign Up
                </button>
            </p>
        </div>
      </div>
    </div>
  );
};