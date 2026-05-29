import React, { useState } from 'react';
import { formatBytes } from '../utils/format';

const STATUS_COLORS = {
  pending:   { bar: '#9c9b95', badge: '#f1efe8', text: '#5f5e5a' },
  uploading: { bar: '#185FA5', badge: '#e6f1fb', text: '#185FA5' },
  complete:  { bar: '#3b6d11', badge: '#eaf3de', text: '#3b6d11' },
  failed:    { bar: '#a32d2d', badge: '#fcebeb', text: '#a32d2d' },
};

function FileCard({ item }) {
  const c = STATUS_COLORS[item.status];
  const ext = item.name.split('.').pop().toUpperCase();

  return (
    <div style={{
      background: 'var(--surface)', border: '0.5px solid var(--border)',
      borderRadius: 'var(--radius-lg)', padding: '12px 14px',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
        {/* Icon */}
        <div style={{
          width: 34, height: 34, borderRadius: 8,
          background: 'var(--blue-bg)', display: 'flex', alignItems: 'center',
          justifyContent: 'center', fontSize: 16, flexShrink: 0,
        }}>📄</div>

        {/* Meta */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontWeight: 500, fontSize: 13, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.name}</div>
          <div style={{ fontSize: 11, color: 'var(--faint)', marginTop: 2 }}>{formatBytes(item.size)} · {ext}</div>
        </div>

        {/* Status badge */}
        <span style={{
          fontSize: 11, fontWeight: 600, padding: '3px 9px', borderRadius: 10,
          background: c.badge, color: c.text, textTransform: 'capitalize', whiteSpace: 'nowrap',
        }}>{item.status}</span>
      </div>

      {/* Progress */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ flex: 1, height: 4, background: '#f0ede4', borderRadius: 2, overflow: 'hidden' }}>
          <div style={{ width: `${item.progress}%`, height: '100%', background: c.bar, borderRadius: 2, transition: 'width .3s' }} />
        </div>
        <span style={{ fontSize: 11, color: 'var(--muted)', minWidth: 30, textAlign: 'right' }}>{item.progress}%</span>
      </div>

      {item.error && (
        <p style={{ fontSize: 11, color: 'var(--red)', marginTop: 5 }}>{item.error}</p>
      )}
    </div>
  );
}

export default function FileQueue({ queue }) {
  const [collapsed, setCollapsed] = useState(false);
  if (!queue.length) return null;

  const isBulk = queue.length > 3;
  const visible = collapsed ? queue.filter((f) => f.status !== 'complete').slice(0, 3) : queue;

  return (
    <div style={{ marginTop: 16 }}>
      {isBulk && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
          <span style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 500 }}>
            {queue.length} files — individual progress
          </span>
          <button
            onClick={() => setCollapsed((c) => !c)}
            style={{
              fontSize: 12, padding: '3px 10px', background: 'none',
              border: '0.5px solid var(--border)', borderRadius: 6,
              color: 'var(--muted)', cursor: 'pointer',
            }}
          >{collapsed ? 'Expand' : 'Collapse'}</button>
        </div>
      )}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {visible.map((item) => <FileCard key={item.id} item={item} />)}
      </div>
    </div>
  );
}
