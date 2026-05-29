import React from 'react';
import { formatDate } from '../utils/format';

const TYPE_COLOR = { success: '#3b6d11', error: '#a32d2d', info: '#185FA5' };
const TYPE_BG    = { success: '#eaf3de', error: '#fcebeb', info: '#e6f1fb' };
const TYPE_ICON  = { success: '✅', error: '❌', info: 'ℹ️' };

export default function NotificationsPage({ notifications, loading, markRead, markAllRead, remove }) {
  return (
    <div style={{ maxWidth: 720, margin: '0 auto', padding: '32px 24px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 600, marginBottom: 4 }}>Notification Center</h1>
          <p style={{ color: 'var(--muted)', fontSize: 13 }}>All system notifications — fetched from the database.</p>
        </div>
        <button
          onClick={markAllRead}
          style={{ fontSize: 13, padding: '6px 14px', background: 'none', border: '0.5px solid var(--border)', borderRadius: 8, color: 'var(--blue)', cursor: 'pointer' }}
        >Mark all as read</button>
      </div>

      {loading && <p style={{ color: 'var(--muted)' }}>Loading…</p>}

      {!loading && notifications.length === 0 && (
        <div style={{ textAlign: 'center', padding: '64px 0', color: 'var(--faint)' }}>
          <div style={{ fontSize: 36, marginBottom: 12 }}>🔔</div>
          <p>No notifications yet.</p>
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {notifications.map((n) => (
          <div key={n.id} onClick={() => markRead(n.id)} style={{
            background: 'var(--surface)',
            border: `0.5px solid var(--border)`,
            borderLeft: n.read ? '0.5px solid var(--border)' : '3px solid var(--blue)',
            borderRadius: 'var(--radius-lg)',
            padding: '14px 16px',
            display: 'flex', gap: 12, alignItems: 'flex-start',
            cursor: 'pointer', transition: 'background .1s',
          }}
          onMouseEnter={(e) => e.currentTarget.style.background = '#f8f7f3'}
          onMouseLeave={(e) => e.currentTarget.style.background = 'var(--surface)'}>

            {/* Icon */}
            <div style={{
              width: 38, height: 38, borderRadius: 10, flexShrink: 0,
              background: TYPE_BG[n.type], display: 'flex', alignItems: 'center',
              justifyContent: 'center', fontSize: 18,
            }}>{TYPE_ICON[n.type]}</div>

            {/* Body */}
            <div style={{ flex: 1 }}>
              <span style={{
                display: 'inline-block', fontSize: 10, fontWeight: 700,
                padding: '2px 8px', borderRadius: 10, marginBottom: 4,
                background: TYPE_BG[n.type], color: TYPE_COLOR[n.type],
                textTransform: 'uppercase', letterSpacing: '.5px',
              }}>{n.type}</span>
              <p style={{ fontSize: 13, lineHeight: 1.5 }}>{n.message}</p>
              <p style={{ fontSize: 11, color: 'var(--faint)', marginTop: 4 }}>{formatDate(n.created_at)}</p>
            </div>

            {/* Actions */}
            <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
              {!n.read && (
                <button onClick={(e) => { e.stopPropagation(); markRead(n.id); }} style={{ fontSize: 11, color: 'var(--blue)', background: 'none', border: 'none', cursor: 'pointer' }}>
                  Mark read
                </button>
              )}
              <button onClick={(e) => { e.stopPropagation(); remove(n.id); }} style={{ fontSize: 11, color: 'var(--red)', background: 'none', border: 'none', cursor: 'pointer' }}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
