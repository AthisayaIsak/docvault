import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import NotificationDropdown from './NotificationDropdown';

export default function Header({ notifications, unreadCount, markRead, markAllRead }) {
  const [open, setOpen] = useState(false);

  const linkStyle = ({ isActive }) => ({
    padding: '5px 12px',
    borderRadius: 6,
    fontSize: 13,
    fontWeight: isActive ? 500 : 400,
    color: isActive ? 'var(--text)' : 'var(--muted)',
    background: isActive ? '#eeede8' : 'transparent',
    textDecoration: 'none',
    transition: 'background .15s, color .15s',
  });

  return (
    <header style={{
      height: 56, background: 'var(--surface)', borderBottom: '0.5px solid var(--border)',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 24px', position: 'sticky', top: 0, zIndex: 100,
    }}>
      {/* Left */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <span style={{ fontWeight: 600, fontSize: 15, letterSpacing: '-.3px' }}>
          Doc<span style={{ color: 'var(--blue)' }}>Vault</span>
        </span>
        <nav style={{ display: 'flex', gap: 4 }}>
          <NavLink to="/" end style={linkStyle}>Upload</NavLink>
          <NavLink to="/documents" style={linkStyle}>Documents</NavLink>
          <NavLink to="/notifications" style={linkStyle}>Notification Center</NavLink>
        </nav>
      </div>

      {/* Bell */}
      <div style={{ position: 'relative' }}>
        <button
          onClick={() => setOpen((o) => !o)}
          style={{
            width: 36, height: 36, borderRadius: 8,
            border: '0.5px solid var(--border)', background: 'var(--surface)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 17, cursor: 'pointer', position: 'relative',
            transition: 'background .15s',
          }}
          aria-label="Notifications"
        >
          🔔
          {unreadCount > 0 && (
            <span style={{
              position: 'absolute', top: -4, right: -4,
              background: '#D85A30', color: '#fff',
              fontSize: 10, fontWeight: 600,
              minWidth: 16, height: 16, borderRadius: 8,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              padding: '0 4px', border: '2px solid var(--surface)',
            }}>{unreadCount > 9 ? '9+' : unreadCount}</span>
          )}
        </button>

        {open && (
          <NotificationDropdown
            notifications={notifications}
            unreadCount={unreadCount}
            markRead={markRead}
            markAllRead={markAllRead}
            onClose={() => setOpen(false)}
          />
        )}
      </div>
    </header>
  );
}
