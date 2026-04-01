// components/NotificationExample.tsx
import React from 'react';
import { toast, ToastOptions, ToastPosition } from 'react-toastify';

const NotificationExample: React.FC = () => {
  const notify = () => {
    const options: ToastOptions = {
      className: 'bg-green-500 text-white',
      progressClassName: 'bg-green-700',
      position: 'top-right' as ToastPosition, // Use ToastPosition enum
      autoClose: 5000,
    };

    toast.success('This is a success message!', options);

    toast.error('This is an error message!', {
      className: 'bg-red-500 text-white',
      progressClassName: 'bg-red-700',
      position: 'top-left' as ToastPosition, // Use ToastPosition enum
      autoClose: 5000,
    });
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Notification Example</h1>
      <button
        onClick={notify}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Show Notifications
      </button>
    </div>
  );
};

export default NotificationExample;
