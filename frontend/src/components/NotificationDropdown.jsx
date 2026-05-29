import React, { useRef, useEffect } from 'react';
import { timeAgo } from '../utils/format';
import { useNavigate } from 'react-router-dom';

const TYPE_COLOR = { success: '#3b6d11', error: '#a32d2d', info: '#185FA5' };
const TYPE_BG    = { success: '#eaf3de', error: '#fcebeb', info: '#e6f1fb' };

export default function NotificationDropdown({ notifications, unreadCount, markRead, markAllRead, onClose }) {
  const ref = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) onClose(); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [onClose]);

  const preview = notifications.slice(0, 7);

  return (
    <div ref={ref} style={{
      position: 'absolute', top: 44, right: 0, width: 340,
      background: 'var(--surface)', border: '0.5px solid var(--border)',
      borderRadius: 'var(--radius-lg)', zIndex: 500,
      boxShadow: '0 8px 32px rgba(0,0,0,.1)', overflow: 'hidden',
    }}>
      {/* Header */}
      <div style={{ padding: '12px 16px', borderBottom: '0.5px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontWeight: 600, fontSize: 14 }}>Notifications</span>
        <div style={{ display: 'flex', gap: 12 }}>
          <button onClick={markAllRead} style={{ fontSize: 12, color: 'var(--blue)', background: 'none', border: 'none' }}>Mark all read</button>
          <button onClick={() => { navigate('/notifications'); onClose(); }} style={{ fontSize: 12, color: 'var(--blue)', background: 'none', border: 'none' }}>View all</button>
        </div>
      </div>

      {/* List */}
      <div style={{ maxHeight: 360, overflowY: 'auto' }}>
        {preview.length === 0 ? (
          <div style={{ padding: '32px 16px', textAlign: 'center', color: 'var(--faint)', fontSize: 13 }}>
            No notifications yet
          </div>
        ) : preview.map((n) => (
          <div key={n.id} onClick={() => markRead(n.id)} style={{
            padding: '11px 16px', borderBottom: '0.5px solid var(--border)',
            cursor: 'pointer', background: n.read ? 'transparent' : '#f0f6fd',
            display: 'flex', gap: 10, alignItems: 'flex-start',
            transition: 'background .15s',
          }}>
            <div style={{
              width: 7, height: 7, borderRadius: '50%', marginTop: 5, flexShrink: 0,
              background: n.read ? 'transparent' : 'var(--blue)',
            }} />
            <div style={{ flex: 1 }}>
              <span style={{
                display: 'inline-block', fontSize: 10, fontWeight: 600,
                padding: '2px 7px', borderRadius: 10, marginBottom: 3,
                background: TYPE_BG[n.type], color: TYPE_COLOR[n.type],
                textTransform: 'uppercase', letterSpacing: '.4px',
              }}>{n.type}</span>
              <div style={{ fontSize: 13, lineHeight: 1.45 }}>{n.message}</div>
              <div style={{ fontSize: 11, color: 'var(--faint)', marginTop: 3 }}>{timeAgo(n.created_at)}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
