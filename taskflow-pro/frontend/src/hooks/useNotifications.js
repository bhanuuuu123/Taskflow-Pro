import { useEffect } from 'react';

// Requests browser notification permission and exposes a helper to fire one.
export const useNotifications = () => {
  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, []);

  const notify = (title, options) => {
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification(title, options);
    }
  };

  return { notify };
};
