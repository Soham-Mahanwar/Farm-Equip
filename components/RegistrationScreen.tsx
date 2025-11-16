import React, { useState } from 'react';
import type { UserRole, View } from '../types';
import { ArrowLeftIcon } from './icons/ArrowLeftIcon';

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
    if (name && phone.length === 10 && password.length >= 6) {
      onRegister();
    }
  };

  const roleText = role.charAt(0).toUpperCase() + role.slice(1);

  return (
    <div className="relative flex flex-col h-full overflow-hidden">
        <video
            autoPlay
            loop
            muted
            className="absolute z-0 w-auto min-w-full min-h-full max-w-none"
        >
            <source
            src="https://cdn.pixabay.com/video/2024/02/26/200843-914350116_large.mp4"
            type="video/mp4"
            />
            Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-black/60 z-10" />

        <div className="relative z-20 flex flex-col h-full">
            <header className="absolute top-0 left-0 w-full p-4 text-white">
                 <button onClick={onBack} className="flex items-center gap-2 text-lg font-semibold hover:opacity-80 transition-opacity">
                    <ArrowLeftIcon className="w-6 h-6" />
                    <span>Back</span>
                </button>
            </header>

            <main className="flex-grow flex items-center justify-center p-4">
                <div className="w-full max-w-md mx-auto">
                    <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-2xl border border-white/20 text-white animate-fade-in">
                        <form onSubmit={handleRegister}>
                        <h2 className="text-3xl font-bold text-center mb-2">Create {roleText} Account</h2>
                        <p className="text-center text-gray-300 mb-8">Join our community of farmers and providers.</p>
                        <div className="space-y-4">
                            <div>
                                <label htmlFor="name" className="sr-only">Full Name</label>
                                <input
                                type="text"
                                id="name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Full Name"
                                className="w-full px-5 py-3 text-lg text-white bg-white/10 border-2 border-white/20 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 transition placeholder-gray-400"
                                required
                                />
                            </div>
                            <div>
                                <label htmlFor="phone" className="sr-only">Phone Number</label>
                                <input
                                type="tel"
                                id="phone"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value.replace(/[^0-9]/g, '').slice(0, 10))}
                                placeholder="10-digit mobile number"
                                className="w-full px-5 py-3 text-lg text-white bg-white/10 border-2 border-white/20 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 transition placeholder-gray-400"
                                required
                                maxLength={10}
                                inputMode="numeric"
                                />
                            </div>
                            <div>
                                <label htmlFor="password" className="sr-only">Password</label>
                                <input
                                type="password"
                                id="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Password (min. 6 characters)"
                                className="w-full px-5 py-3 text-lg text-white bg-white/10 border-2 border-white/20 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 transition placeholder-gray-400"
                                required
                                minLength={6}
                                />
                            </div>
                        </div>
                        <button
                            type="submit"
                            className="w-full mt-8 px-6 py-4 font-bold text-white bg-emerald-600 rounded-lg hover:bg-emerald-700 shadow-lg transform hover:scale-105 transition-all duration-300"
                        >
                            Create Account
                        </button>
                        </form>
                    </div>
                    <p className="text-center text-base text-gray-200 mt-8">
                        Already have an account?{' '}
                        <button onClick={() => onNavigate('login')} className="font-semibold text-emerald-400 hover:underline">
                            Sign In
                        </button>
                    </p>
                </div>
            </main>
        </div>
    </div>
  );
};