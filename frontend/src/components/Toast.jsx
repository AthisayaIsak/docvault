import React from 'react';

const ICONS = {
  info: '⏳',
  success: '✅',
  error: '❌',
};

const BG = {
  info: '#185FA5',
  success: '#3b6d11',
  error: '#a32d2d',
};

export default function Toast({ toast }) {
  if (!toast) return null;
  return (
    <div style={{
      position: 'fixed',
      top: 68,
      left: '50%',
      transform: 'translateX(-50%)',
      background: BG[toast.type] || BG.info,
      color: '#fff',
      padding: '10px 20px',
      borderRadius: 10,
      fontSize: 13,
      fontWeight: 500,
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      zIndex: 9999,
      whiteSpace: 'nowrap',
      boxShadow: '0 4px 16px rgba(0,0,0,.18)',
      animation: 'fadeIn .2s ease',
    }}>
      <span>{ICONS[toast.type]}</span>
      <span>{toast.msg}</span>
    </div>
  );
}
