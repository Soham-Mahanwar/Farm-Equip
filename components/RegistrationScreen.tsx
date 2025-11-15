import React, { useState } from 'react';
import type { UserRole, View } from '../types';
import { ScreenHeader } from './ScreenHeader';

interface RegistrationScreenProps {
  role: UserRole;
  onRegister: () => void;
  onBack: () => void;
  onNavigate: (view: View) => void;
}

export const RegistrationScreen: React.FC<RegistrationScreenProps> = ({ role, onRegister, onBack, onNavigate }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  
  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you'd create the user account. Here we just log in.
    onRegister();
  };

  return (
    <div className="flex flex-col h-full bg-white">
      <ScreenHeader title={`Sign Up as ${role === 'farmer' ? 'Farmer' : 'Provider'}`} onBack={onBack} />
      <div 
        className="flex-grow flex items-center justify-center p-4 bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1492496913980-501348b61469?q=80&w=1920&h=1080&fit=crop')" }}
      >
        <div className="w-full max-w-sm mx-auto">
            <div className="bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-lg">
                <form onSubmit={handleRegister}>
                  <h2 className="text-2xl font-bold text-center text-gray-800 mb-2">Create your account</h2>
                  <p className="text-center text-gray-500 mb-6">Let's get you started!</p>
                  <div className="space-y-4">
                     <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 sr-only">Full Name</label>
                        <input
                        type="text"
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full Name"
                        className="w-full px-4 py-3 text-lg text-gray-900 border-2 border-gray-200 bg-white/70 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 transition"
                        required
                        />
                    </div>
                    <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 sr-only">Phone Number</label>
                        <input
                        type="tel"
                        id="phone"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value.replace(/[^0-9]/g, '').slice(0, 10))}
                        placeholder="Phone Number"
                        className="w-full px-4 py-3 text-lg text-gray-900 border-2 border-gray-200 bg-white/70 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 transition"
                        required
                        maxLength={10}
                        inputMode="numeric"
                        />
                    </div>
                     <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700 sr-only">Password</label>
                        <input
                        type="password"
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full px-4 py-3 font-mono text-2xl text-center tracking-[0.2em] text-gray-900 border-2 border-gray-200 bg-white/70 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 transition"
                        required
                        />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="w-full mt-6 px-6 py-3 font-bold text-white bg-emerald-600 rounded-lg hover:bg-emerald-700 shadow-lg transition"
                  >
                    Sign Up
                  </button>
                </form>
            </div>
            <p className="text-center text-sm text-gray-600 mt-6 bg-white/80 backdrop-blur-sm py-2 px-4 rounded-full w-fit mx-auto">
                Already have an account?{' '}
                <button onClick={() => onNavigate('login')} className="font-semibold text-emerald-600 hover:underline">
                    Sign In
                </button>
            </p>
        </div>
      </div>
    </div>
  );
};