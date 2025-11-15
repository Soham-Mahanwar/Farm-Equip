import React, { useEffect } from 'react';
import type { Notification } from '../types';

interface NotificationToastProps {
  notification: Notification;
  onDismiss: () => void;
  onAccept?: (notificationId: number) => void;
  onReject?: (notificationId: number) => void;
}

export const NotificationToast: React.FC<NotificationToastProps> = ({ notification, onDismiss, onAccept, onReject }) => {

  useEffect(() => {
    if (notification.type !== 'booking_request') {
      const timer = setTimeout(onDismiss, 5000);
      return () => clearTimeout(timer);
    }
  }, [notification, onDismiss]);

  return (
    <div className="fixed bottom-6 right-6 z-50 w-full max-w-sm">
      <div className="bg-white rounded-xl shadow-2xl p-4 animate-toast flex flex-col gap-3">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
            <svg className="w-6 h-6 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
          </div>
          <div className="flex-grow">
            <h4 className="font-bold text-gray-800">{notification.title}</h4>
            <p className="text-sm text-gray-600">{notification.message}</p>
            <p className="text-xs text-gray-400 mt-1">{notification.time}</p>
          </div>
          <button onClick={onDismiss} className="p-1 rounded-full hover:bg-gray-100 flex-shrink-0 -mt-2 -mr-2">
            <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        {notification.type === 'booking_request' && (
            <div className="flex gap-2 self-end">
                <button 
                    onClick={() => onReject?.(notification.id)} 
                    className="px-4 py-1.5 text-xs font-semibold text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300 transition-colors">
                    Reject
                </button>
                <button 
                    onClick={() => onAccept?.(notification.id)} 
                    className="px-4 py-1.5 text-xs font-semibold text-white bg-emerald-600 rounded-md hover:bg-emerald-700 transition-colors">
                    Accept
                </button>
            </div>
        )}
      </div>
    </div>
  );
};