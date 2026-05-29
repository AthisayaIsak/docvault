import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import UploadPage from './pages/UploadPage';
import DocumentsPage from './pages/DocumentsPage';
import NotificationsPage from './pages/NotificationsPage';
import { useNotifications } from './hooks/useNotifications';

export default function App() {
  const { notifications, loading, unreadCount, markRead, markAllRead, remove } = useNotifications();

  return (
    <BrowserRouter>
      <Header
        notifications={notifications}
        unreadCount={unreadCount}
        markRead={markRead}
        markAllRead={markAllRead}
      />
      <Routes>
        <Route path="/" element={<UploadPage />} />
        <Route path="/documents" element={<DocumentsPage />} />
        <Route
          path="/notifications"
          element={
            <NotificationsPage
              notifications={notifications}
              loading={loading}
              markRead={markRead}
              markAllRead={markAllRead}
              remove={remove}
            />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
