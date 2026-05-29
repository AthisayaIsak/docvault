import axios from 'axios';

const api = axios.create({ baseURL: '/api' });

export const uploadFiles = (files, onProgress) => {
  const form = new FormData();
  files.forEach((f) => form.append('files', f));
  return api.post('/upload', form, {
    headers: { 'Content-Type': 'multipart/form-data' },
    onUploadProgress: onProgress,
  });
};

export const getDocuments = () => api.get('/documents');
export const downloadDocument = (id) =>
  api.get(`/documents/${id}/download`, { responseType: 'blob' });
export const deleteDocument = (id) => api.delete(`/documents/${id}`);

export const getNotifications = () => api.get('/notifications');
export const getUnreadCount = () => api.get('/notifications/unread-count');
export const markNotificationRead = (id) => api.patch(`/notifications/${id}/read`);
export const markAllNotificationsRead = () => api.patch('/notifications/mark-all-read');
export const deleteNotification = (id) => api.delete(`/notifications/${id}`);
