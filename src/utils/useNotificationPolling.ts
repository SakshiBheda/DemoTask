import {useEffect, useRef} from 'react';
import {useDispatch} from 'react-redux';
import {addNotifications} from '../redux/notificationSlice';
import {mockNotificationsAPI} from '../data/mockNotifications';

export const useNotificationPolling = (isAuthenticated: boolean) => {
  const dispatch = useDispatch();
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!isAuthenticated) {
      // Clear polling if user is not authenticated
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    // Start polling for notifications every 10 seconds
    const pollNotifications = async () => {
      try {
        const newNotifications = await mockNotificationsAPI.fetchNotifications();
        if (newNotifications.length > 0) {
          dispatch(addNotifications(newNotifications));
        }
      } catch (error) {
        console.error('Error fetching notifications:', error);
      }
    };

    // Initial fetch
    pollNotifications();

    // Set up interval
    intervalRef.current = setInterval(pollNotifications, 10000);

    // Cleanup on unmount
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isAuthenticated, dispatch]);
};
