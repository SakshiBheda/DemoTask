import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {Notification, NotificationState} from '../types';
import {initialNotifications} from '../data/mockNotifications';

const initialState: NotificationState = {
  notifications: initialNotifications,
  unreadCount: initialNotifications.filter(n => !n.read).length,
  loading: false,
};

const notificationSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    addNotifications: (state, action: PayloadAction<Notification[]>) => {
      const newNotifications = action.payload.filter(
        newNotif => !state.notifications.some(n => n.id === newNotif.id),
      );
      state.notifications = [...newNotifications, ...state.notifications];
      state.unreadCount += newNotifications.length;
    },
    markAsRead: (state, action: PayloadAction<string>) => {
      const notification = state.notifications.find(
        n => n.id === action.payload,
      );
      if (notification && !notification.read) {
        notification.read = true;
        state.unreadCount = Math.max(0, state.unreadCount - 1);
      }
    },
    markAllAsRead: state => {
      state.notifications.forEach(n => {
        n.read = true;
      });
      state.unreadCount = 0;
    },
    deleteNotification: (state, action: PayloadAction<string>) => {
      const notification = state.notifications.find(
        n => n.id === action.payload,
      );
      if (notification && !notification.read) {
        state.unreadCount = Math.max(0, state.unreadCount - 1);
      }
      state.notifications = state.notifications.filter(
        n => n.id !== action.payload,
      );
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    clearNotifications: state => {
      state.notifications = [];
      state.unreadCount = 0;
    },
  },
});

export const {
  addNotifications,
  markAsRead,
  markAllAsRead,
  deleteNotification,
  setLoading,
  clearNotifications,
} = notificationSlice.actions;

export default notificationSlice.reducer;
