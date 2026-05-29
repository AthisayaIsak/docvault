import React, { useEffect, useState, useCallback } from 'react';
import { getDocuments, downloadDocument, deleteDocument } from '../utils/api';
import { formatBytes, formatDate } from '../utils/format';

export default function DocumentsPage() {
  const [docs, setDocs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    try {
      setLoading(true);
      const { data } = await getDocuments();
      setDocs(data);
    } catch (e) {
      setError('Failed to load documents.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const handleDownload = async (doc) => {
    try {
      const { data } = await downloadDocument(doc.id);
      const url = URL.createObjectURL(new Blob([data], { type: doc.mime_type }));
      const a = document.createElement('a');
      a.href = url; a.download = doc.original_name; a.click();
      URL.revokeObjectURL(url);
    } catch { alert('Download failed.'); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this document?')) return;
    try {
      await deleteDocument(id);
      setDocs((prev) => prev.filter((d) => d.id !== id));
    } catch { alert('Delete failed.'); }
  };

  const th = { fontSize: 12, fontWeight: 600, color: 'var(--muted)', padding: '10px 14px', textAlign: 'left', borderBottom: '0.5px solid var(--border)', background: '#f8f7f3', textTransform: 'uppercase', letterSpacing: '.5px' };
  const td = { fontSize: 13, padding: '11px 14px', borderBottom: '0.5px solid var(--border)', verticalAlign: 'middle' };

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '32px 24px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 600, marginBottom: 4 }}>Documents</h1>
          <p style={{ color: 'var(--muted)', fontSize: 13 }}>All successfully uploaded files.</p>
        </div>
        <button onClick={load} style={{ fontSize: 13, padding: '6px 14px', background: 'none', border: '0.5px solid var(--border)', borderRadius: 8, color: 'var(--muted)', cursor: 'pointer' }}>↻ Refresh</button>
      </div>

      {loading && <p style={{ color: 'var(--muted)' }}>Loading…</p>}
      {error && <p style={{ color: 'var(--red)' }}>{error}</p>}

      {!loading && docs.length === 0 && (
        <div style={{ textAlign: 'center', padding: '64px 0', color: 'var(--faint)' }}>
          <div style={{ fontSize: 36, marginBottom: 12 }}>📂</div>
          <p>No documents uploaded yet.</p>
        </div>
      )}

      {!loading && docs.length > 0 && (
        <div style={{ background: 'var(--surface)', border: '0.5px solid var(--border)', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th style={th}>Name</th>
                <th style={th}>Size</th>
                <th style={th}>Type</th>
                <th style={th}>Uploaded</th>
                <th style={{ ...th, textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {docs.map((doc) => (
                <tr key={doc.id} style={{ transition: 'background .1s' }}
                  onMouseEnter={(e) => e.currentTarget.style.background = '#f8f7f3'}
                  onMouseLeave={(e) => e.currentTarget.style.background = ''}>
                  <td style={{ ...td, fontWeight: 500 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ fontSize: 16 }}>📄</span>
                      {doc.original_name}
                    </div>
                  </td>
                  <td style={{ ...td, color: 'var(--muted)' }}>{formatBytes(doc.size)}</td>
                  <td style={{ ...td }}>
                    <span style={{ fontSize: 11, fontWeight: 600, padding: '2px 8px', borderRadius: 10, background: '#e6f1fb', color: '#185FA5' }}>
                      {doc.original_name.split('.').pop().toUpperCase()}
                    </span>
                  </td>
                  <td style={{ ...td, color: 'var(--muted)', fontSize: 12 }}>{formatDate(doc.upload_date)}</td>
                  <td style={{ ...td, textAlign: 'right' }}>
                    <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                      <button onClick={() => handleDownload(doc)} style={{ fontSize: 12, color: 'var(--blue)', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'var(--font)' }}>⬇ Download</button>
                      <button onClick={() => handleDelete(doc.id)} style={{ fontSize: 12, color: 'var(--red)', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'var(--font)' }}>✕ Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
