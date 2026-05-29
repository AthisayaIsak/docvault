import { useState, useEffect, useCallback, useRef } from 'react';
import {
  getNotifications,
  markNotificationRead,
  markAllNotificationsRead,
  deleteNotification,
} from '../utils/api';

export function useNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const esRef = useRef(null);

  const fetchAll = useCallback(async () => {
    try {
      const { data } = await getNotifications();
      setNotifications(data);
    } catch (err) {
      console.error('Failed to fetch notifications', err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Bootstrap SSE connection
  useEffect(() => {
    fetchAll();

    const es = new EventSource('/api/notifications/stream');
    esRef.current = es;

    es.addEventListener('notification', (e) => {
      const notif = JSON.parse(e.data);
      setNotifications((prev) => [notif, ...prev]);
    });

    es.onerror = () => {
      // Browser auto-reconnects SSE; just log
      console.warn('SSE connection lost, reconnecting…');
    };

    return () => es.close();
  }, [fetchAll]);

  const markRead = useCallback(async (id) => {
    await markNotificationRead(id);
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  }, []);

  const markAllRead = useCallback(async () => {
    await markAllNotificationsRead();
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const remove = useCallback(async (id) => {
    await deleteNotification(id);
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  return { notifications, loading, unreadCount, markRead, markAllRead, remove };
}
