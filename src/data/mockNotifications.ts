import {Notification} from '../types';

const notificationTemplates = [
  {title: 'New Message', message: 'You have received a new message'},
  {title: 'Update Available', message: 'A new version is available for download'},
  {title: 'Reminder', message: 'You have a meeting in 15 minutes'},
  {title: 'Achievement Unlocked', message: 'You have completed 10 tasks!'},
  {title: 'System Alert', message: 'System maintenance scheduled for tonight'},
  {title: 'New Comment', message: 'Someone commented on your post'},
  {title: 'Price Drop', message: 'Item in your wishlist is now on sale'},
  {title: 'Friend Request', message: 'You have a new friend request'},
];

let notificationCounter = 1;

export const generateRandomNotification = (): Notification => {
  const template =
    notificationTemplates[
      Math.floor(Math.random() * notificationTemplates.length)
    ];
  return {
    id: `notif-${Date.now()}-${notificationCounter++}`,
    title: template.title,
    message: template.message,
    timestamp: new Date().toISOString(),
    read: false,
  };
};

export const mockNotificationsAPI = {
  fetchNotifications: async (): Promise<Notification[]> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // 30% chance of returning a new notification
    if (Math.random() < 0.3) {
      return [generateRandomNotification()];
    }
    return [];
  },
};

export const initialNotifications: Notification[] = [
  {
    id: 'notif-1',
    title: 'Welcome!',
    message: 'Welcome to the Notification App',
    timestamp: new Date(Date.now() - 3600000).toISOString(),
    read: false,
  },
  {
    id: 'notif-2',
    title: 'Getting Started',
    message: 'Check out the dashboard to see your notifications',
    timestamp: new Date(Date.now() - 7200000).toISOString(),
    read: false,
  },
];
