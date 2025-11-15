import React, { useState, useEffect } from 'react';
import type { Equipment } from '../types';
import { CreditCardIcon } from './icons/CreditCardIcon';
import { UpiIcon } from './icons/UpiIcon';
import { WalletIcon } from './icons/WalletIcon';

interface BookingModalProps {
  equipment: Equipment | null;
  onClose: () => void;
  onBookingConfirmed: (equipment: Equipment, durationHours: number, totalCost: number, startDate: Date) => void;
}

type BookingStep = 'details' | 'payment' | 'paymentDetails' | 'processing' | 'confirmed';
type PaymentMethod = 'card' | 'upi' | 'netbanking';

const toLocalISOString = (date: Date) => {
    const y = date.getFullYear();
    const M = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    const h = String(date.getHours()).padStart(2, '0');
    const m = String(date.getMinutes()).padStart(2, '0');
    return `${y}-${M}-${d}T${h}:${m}`;
}

export const BookingModal: React.FC<BookingModalProps> = ({ equipment, onClose, onBookingConfirmed }) => {
  const [durationHours, setDurationHours] = useState(4);
  const [step, setStep] = useState<BookingStep>('details');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [cardDetails, setCardDetails] = useState({ number: '', expiry: '', cvc: '', name: '' });
  const [upiId, setUpiId] = useState('');
  const [bookingDate, setBookingDate] = useState('');


  useEffect(() => {
    if (equipment) {
      setStep('details');
      setDurationHours(4);
      setPaymentMethod('card');
      setCardDetails({ number: '', expiry: '', cvc: '', name: '' });
      setUpiId('');
      const now = new Date();
      now.setMinutes(now.getMinutes() + 5); // Default to 5 mins from now
      setBookingDate(toLocalISOString(now));
    }
  }, [equipment]);

  if (!equipment) return null;

  const totalCost = durationHours * equipment.pricePerHour;
  const commission = totalCost * 0.20;
  const providerEarnings = totalCost - commission;

  const handleConfirmDetails = () => setStep('payment');
  const handleSelectPaymentMethod = () => setStep('paymentDetails');
  
  const handleConfirmPaymentDetails = () => {
    setStep('processing');
    setTimeout(() => {
      setStep('confirmed');
      if (equipment) {
        onBookingConfirmed(equipment, durationHours, totalCost, new Date(bookingDate));
      }
    }, 2000);
  };

  const isCardFormValid =
    cardDetails.number.replace(/\s/g, '').length >= 14 &&
    cardDetails.expiry.replace(/\s/g, '').length >= 4 &&
    cardDetails.cvc.replace(/\s/g, '').length === 3 &&
    cardDetails.name.trim() !== '';

  const isUpiFormValid = upiId.includes('@') && upiId.length > 3;

  let isPaymentFormValid = false;
  if (paymentMethod === 'card') {
    isPaymentFormValid = isCardFormValid;
  } else if (paymentMethod === 'upi') {
    isPaymentFormValid = isUpiFormValid;
  } else if (paymentMethod === 'netbanking') {
    isPaymentFormValid = true;
  }

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isPaymentFormValid) {
        handleConfirmPaymentDetails();
    }
  };
  
  const renderDetails = () => {
    const minDate = toLocalISOString(new Date());

    return (
      <>
        <div className="p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-1">Confirm Booking</h2>
          <p className="text-gray-600 mb-4">You are booking the <span className="font-semibold">{equipment.name}</span>.</p>
          <div className="bg-gray-50 p-4 rounded-lg mb-4">
            <label htmlFor="booking-date" className="block text-sm font-medium text-gray-700 mb-2">Select Start Date & Time</label>
            <input
              type="datetime-local"
              id="booking-date"
              value={bookingDate}
              min={minDate}
              onChange={(e) => setBookingDate(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500"
            />
          </div>
          <div className="bg-gray-50 p-4 rounded-lg mb-4">
            <label htmlFor="duration" className="block text-sm font-medium text-gray-700 mb-2">Select Duration (hours)</label>
            <div className="flex items-center gap-4">
              <input
                type="range"
                id="duration"
                min="1"
                max="12"
                value={durationHours}
                onChange={(e) => setDurationHours(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
              />
              <span className="font-bold text-emerald-600 w-12 text-center">{durationHours} hr</span>
            </div>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Rental cost ({durationHours} hours)</span>
              <span className="font-medium text-gray-800">₹{totalCost.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-red-600">
              <span className="text-gray-500">Platform Fee (20%)</span>
              <span className="font-medium text-gray-800">₹{(commission).toFixed(2)}</span>
            </div>
            <div className="flex justify-between border-t pt-2 mt-2">
              <span className="font-bold text-lg text-gray-800">Total Payable</span>
              <span className="font-bold text-lg text-emerald-600">₹{totalCost.toFixed(2)}</span>
            </div>
            <p className="text-xs text-gray-400 text-center pt-2">Provider will receive ₹{providerEarnings.toFixed(2)}.</p>
          </div>
        </div>
        <div className="bg-gray-50 px-6 py-4 flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-100">Cancel</button>
          <button onClick={handleConfirmDetails} className="px-6 py-2 text-sm font-medium text-white bg-emerald-600 rounded-lg hover:bg-emerald-700 shadow">Proceed to Pay</button>
        </div>
      </>
    );
  }

  const renderPayment = () => (
    <>
      <div className="p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Select Payment Method</h2>
        <p className="text-gray-600 mb-4">Total amount to pay: <span className="font-bold text-emerald-600">₹{totalCost.toFixed(2)}</span></p>
        <div className="space-y-3">
            <button onClick={() => setPaymentMethod('card')} className={`w-full flex items-center gap-4 p-4 border-2 rounded-lg text-left transition-all ${paymentMethod === 'card' ? 'border-emerald-500 bg-emerald-50' : 'border-gray-300 bg-white hover:border-gray-400'}`}>
                <CreditCardIcon className="w-6 h-6 text-emerald-600"/>
                <div>
                    <p className="font-semibold text-gray-800">Credit / Debit Card</p>
                    <p className="text-xs text-gray-500">Visa, Mastercard, RuPay</p>
                </div>
            </button>
            <button onClick={() => setPaymentMethod('upi')} className={`w-full flex items-center gap-4 p-4 border-2 rounded-lg text-left transition-all ${paymentMethod === 'upi' ? 'border-emerald-500 bg-emerald-50' : 'border-gray-300 bg-white hover:border-gray-400'}`}>
                <UpiIcon className="w-6 h-6 text-gray-600"/>
                 <div>
                    <p className="font-semibold text-gray-800">UPI</p>
                    <p className="text-xs text-gray-500">Google Pay, PhonePe, Paytm</p>
                </div>
            </button>
            <button onClick={() => setPaymentMethod('netbanking')} className={`w-full flex items-center gap-4 p-4 border-2 rounded-lg text-left transition-all ${paymentMethod === 'netbanking' ? 'border-emerald-500 bg-emerald-50' : 'border-gray-300 bg-white hover:border-gray-400'}`}>
                <WalletIcon className="w-6 h-6 text-gray-600"/>
                <div>
                    <p className="font-semibold text-gray-800">Net Banking</p>
                    <p className="text-xs text-gray-500">All major banks supported</p>
                </div>
            </button>
        </div>
      </div>
       <div className="bg-gray-50 px-6 py-4 flex justify-between items-center gap-3">
        <button onClick={() => setStep('details')} className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-black">Back</button>
        <button onClick={handleSelectPaymentMethod} className="px-8 py-3 text-sm font-medium text-white bg-emerald-600 rounded-lg hover:bg-emerald-700 shadow-lg">Pay ₹{totalCost.toFixed(2)}</button>
      </div>
    </>
  );
  
  const renderPaymentDetails = () => (
     <>
      <form id="payment-form" onSubmit={handlePaymentSubmit}>
        <div className="p-6">
          {paymentMethod === 'card' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Enter Card Details</h2>
              <div className="space-y-4">
                <input type="text" placeholder="Card Number" value={cardDetails.number} onChange={(e) => setCardDetails(prev => ({...prev, number: e.target.value.replace(/[^0-9]/g, '').slice(0, 16)}))} maxLength={16} className="w-full px-4 py-3 border text-gray-900 border-gray-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500" required inputMode="numeric" />
                <div className="flex gap-4">
                  <input type="text" placeholder="MM/YY" value={cardDetails.expiry} onChange={(e) => setCardDetails(prev => ({...prev, expiry: e.target.value.replace(/[^0-9/]/g, '').slice(0, 5)}))} maxLength={5} className="w-1/2 px-4 py-3 border text-gray-900 border-gray-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500" required inputMode="numeric" />
                  <input type="text" placeholder="CVC" value={cardDetails.cvc} onChange={(e) => setCardDetails(prev => ({...prev, cvc: e.target.value.replace(/[^0-9]/g, '').slice(0, 4)}))} maxLength={4} className="w-1/2 px-4 py-3 border text-gray-900 border-gray-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500" required inputMode="numeric" />
                </div>
                <input type="text" placeholder="Cardholder Name" value={cardDetails.name} onChange={(e) => setCardDetails(prev => ({...prev, name: e.target.value}))} className="w-full px-4 py-3 border text-gray-900 border-gray-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500" required />
              </div>
            </div>
          )}
          {paymentMethod === 'upi' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Enter UPI ID</h2>
              <input type="text" placeholder="yourname@bank" value={upiId} onChange={(e) => setUpiId(e.target.value)} className="w-full px-4 py-3 border text-gray-900 border-gray-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500" required />
               <p className="text-xs text-gray-500 mt-2 text-center">A payment request will be sent to your UPI app.</p>
            </div>
          )}
          {paymentMethod === 'netbanking' && (
             <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Select Bank</h2>
              <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 bg-white text-gray-900">
                  <option>State Bank of India</option>
                  <option>HDFC Bank</option>
                  <option>ICICI Bank</option>
                  <option>Axis Bank</option>
              </select>
              <p className="text-xs text-gray-500 mt-2 text-center">You will be redirected to your bank's portal.</p>
            </div>
          )}
        </div>
      </form>
      <div className="bg-gray-50 px-6 py-4 flex justify-between items-center gap-3">
        <button onClick={() => setStep('payment')} className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-black">Back</button>
        <button 
          type="submit" 
          form="payment-form"
          disabled={!isPaymentFormValid}
          className="px-6 py-3 text-sm font-medium text-white bg-emerald-600 rounded-lg shadow-lg transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed hover:bg-emerald-700"
        >
          Confirm Payment
        </button>
      </div>
     </>
  );

  const renderProcessing = () => (
    <div className="p-10 flex flex-col items-center justify-center text-center h-80">
      <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-emerald-600 mb-4"></div>
      <h2 className="text-2xl font-bold text-gray-800">Processing Payment...</h2>
      <p className="text-gray-600 mt-2">Please wait, do not close this window.</p>
    </div>
  );
  
  const renderConfirmed = () => (
    <div className="p-10 flex flex-col items-center justify-center text-center h-80">
      <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
        <svg className="w-12 h-12 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <h2 className="text-2xl font-bold text-gray-800">Booking Confirmed!</h2>
      <p className="text-gray-600 mt-2 mb-6">Your {equipment.name} is booked. You can see the details in 'My Bookings'.</p>
      <button onClick={onClose} className="w-full px-6 py-3 text-sm font-medium text-white bg-emerald-600 rounded-lg hover:bg-emerald-700 shadow">Done</button>
    </div>
  );

  return (
    <div className="fixed inset-0 z-40 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden transform transition-all animate-scale-in">
        {step === 'details' && renderDetails()}
        {step === 'payment' && renderPayment()}
        {step === 'paymentDetails' && renderPaymentDetails()}
        {step === 'processing' && renderProcessing()}
        {step === 'confirmed' && renderConfirmed()}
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
