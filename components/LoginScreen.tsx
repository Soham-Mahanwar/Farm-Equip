import React, { useState } from 'react';
import type { UserRole, View } from '../types';
import { ScreenHeader } from './ScreenHeader';
import { ArrowLeftIcon } from './icons/ArrowLeftIcon';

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
    // Basic validation
    if (phone.length === 10) {
      setOtpSent(true);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you'd verify the OTP.
    if (otp.length === 4) {
      onLogin();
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
                    <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-2xl border border-white/20 text-white">
                    {!otpSent ? (
                        <form onSubmit={handleSendOtp} className="animate-fade-in">
                        <h2 className="text-3xl font-bold text-center mb-2">Sign In as {roleText}</h2>
                        <p className="text-center text-gray-300 mb-8">Enter your mobile number to continue.</p>
                        <div className="mb-4">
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
                        <button
                            type="submit"
                            className="w-full px-6 py-4 font-bold text-white bg-emerald-600 rounded-lg hover:bg-emerald-700 shadow-lg transform hover:scale-105 transition-all duration-300"
                        >
                            Send OTP
                        </button>
                        </form>
                    ) : (
                        <form onSubmit={handleLogin} className="animate-fade-in">
                        <h2 className="text-3xl font-bold text-center mb-2">Enter OTP</h2>
                        <p className="text-center text-gray-300 mb-8">A 4-digit code was sent to <span className="font-semibold">+91 {phone}</span>.</p>
                        <div className="mb-4">
                            <label htmlFor="otp" className="sr-only">OTP</label>
                            <input
                            type="text"
                            id="otp"
                            value={otp}
                            onChange={(e) => setOtp(e.target.value.replace(/[^0-9]/g, ''))}
                            placeholder="XXXX"
                            className="w-full px-5 py-3 font-mono text-4xl text-center text-white bg-white/10 border-2 border-white/20 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 transition placeholder-gray-400 tracking-[1em]"
                            required
                            maxLength={4}
                            inputMode="numeric"
                            autoComplete="one-time-code"
                            />
                        </div>
                        <button
                            type="submit"
                            className="w-full px-6 py-4 font-bold text-white bg-emerald-600 rounded-lg hover:bg-emerald-700 shadow-lg transform hover:scale-105 transition-all duration-300"
                        >
                            Verify & Sign In
                        </button>
                        <button type="button" onClick={() => setOtpSent(false)} className="w-full mt-4 text-sm text-gray-300 hover:text-emerald-400 transition">Change number</button>
                        </form>
                    )}
                    </div>
                    <p className="text-center text-base text-gray-200 mt-8">
                        Don't have an account?{' '}
                        <button onClick={() => onNavigate('register')} className="font-semibold text-emerald-400 hover:underline">
                            Sign Up
                        </button>
                    </p>
                </div>
            </main>
        </div>
    </div>
  );
};