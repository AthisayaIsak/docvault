import React from 'react';
import DropZone from '../components/DropZone';
import FileQueue from '../components/FileQueue';
import { useUpload } from '../hooks/useUpload';
import Toast from '../components/Toast';

export default function UploadPage() {
  const { queue, toast, upload, clearQueue } = useUpload();
  const hasFinished = queue.length > 0 && queue.every((f) => f.status === 'complete' || f.status === 'failed');

  return (
    <div style={{ maxWidth: 680, margin: '0 auto', padding: '32px 24px' }}>
      <Toast toast={toast} />

      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 22, fontWeight: 600, marginBottom: 4 }}>Upload Files</h1>
        <p style={{ color: 'var(--muted)', fontSize: 13 }}>
          Select one or more files. Uploading more than 3 at once switches to bulk mode with a background notification.
        </p>
      </div>

      <DropZone onFiles={upload} />
      <FileQueue queue={queue} />

      {hasFinished && (
        <div style={{ marginTop: 16, textAlign: 'right' }}>
          <button
            onClick={clearQueue}
            style={{
              fontSize: 13, padding: '6px 16px', background: 'none',
              border: '0.5px solid var(--border)', borderRadius: 8,
              color: 'var(--muted)', cursor: 'pointer',
            }}
          >Clear queue</button>
        </div>
      )}
    </div>
  );
}
