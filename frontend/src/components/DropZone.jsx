import React, { useRef, useState } from 'react';

const ACCEPT = '.pdf,.docx,.png,.jpg,.jpeg';

export default function DropZone({ onFiles }) {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);

  const handle = (files) => {
    const arr = Array.from(files).filter((f) => f.size > 0);
    if (arr.length) onFiles(arr);
  };

  return (
    <div
      onClick={() => inputRef.current.click()}
      onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => { e.preventDefault(); setDragging(false); handle(e.dataTransfer.files); }}
      style={{
        border: `1.5px dashed ${dragging ? 'var(--blue)' : 'var(--border-md)'}`,
        borderRadius: 'var(--radius-lg)',
        padding: '44px 24px',
        textAlign: 'center',
        cursor: 'pointer',
        background: dragging ? 'var(--blue-bg)' : 'var(--surface)',
        transition: 'border-color .2s, background .2s',
        userSelect: 'none',
      }}
    >
      <input
        ref={inputRef}
        type="file"
        multiple
        accept={ACCEPT}
        style={{ display: 'none' }}
        onChange={(e) => { handle(e.target.files); e.target.value = ''; }}
      />
      <div style={{ fontSize: 36, marginBottom: 10 }}>📤</div>
      <p style={{ fontWeight: 600, fontSize: 15, marginBottom: 6 }}>Drag & drop files here</p>
      <p style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 16 }}>
        PDF, DOCX, PNG, JPG — up to 50 MB each
      </p>
      <button
        onClick={(e) => { e.stopPropagation(); inputRef.current.click(); }}
        style={{
          padding: '8px 22px', background: 'var(--blue)', color: '#fff',
          border: 'none', borderRadius: 8, fontSize: 13, fontWeight: 500,
          cursor: 'pointer', transition: 'background .15s',
        }}
      >
        Browse Files
      </button>
    </div>
  );
}
