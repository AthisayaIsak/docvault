import { useState, useCallback } from 'react';
import { uploadFiles } from '../utils/api';

export const STATUS = {
  PENDING: 'pending',
  UPLOADING: 'uploading',
  COMPLETE: 'complete',
  FAILED: 'failed',
};

export function useUpload() {
  const [queue, setQueue] = useState([]);
  const [toast, setToast] = useState(null);

  const updateItem = (id, patch) =>
    setQueue((prev) => prev.map((f) => (f.id === id ? { ...f, ...patch } : f)));

  const showToast = (msg, type = 'info') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 6000);
  };

  const upload = useCallback(async (files) => {
    if (!files.length) return;

    const isBulk = files.length > 3;

    const items = files.map((file) => ({
      id: `${Date.now()}-${Math.random()}`,
      file,
      name: file.name,
      size: file.size,
      type: file.type,
      status: STATUS.PENDING,
      progress: 0,
      error: null,
    }));

    setQueue((prev) => [...items, ...prev]);

    if (isBulk) {
      showToast(`Upload in progress — processing ${files.length} files in background.`, 'info');
    }

    // Mark all as uploading
    items.forEach((item) => updateItem(item.id, { status: STATUS.UPLOADING }));

    try {
      const { data } = await uploadFiles(files, (evt) => {
        if (evt.lengthComputable) {
          const pct = Math.round((evt.loaded / evt.total) * 100);
          items.forEach((item) => updateItem(item.id, { progress: pct }));
        }
      });

      const uploadedNames = new Set(data.uploaded.map((d) => d.original_name));
      const failedNames = new Set(data.failed.map((d) => d.name));

      items.forEach((item) => {
        if (uploadedNames.has(item.name)) {
          updateItem(item.id, { status: STATUS.COMPLETE, progress: 100 });
        } else if (failedNames.has(item.name)) {
          updateItem(item.id, { status: STATUS.FAILED, progress: 0, error: 'Server rejected file' });
        }
      });

      if (isBulk) {
        showToast(
          `${data.uploaded.length} files uploaded successfully!${data.failed.length ? ` ${data.failed.length} failed.` : ''}`,
          data.uploaded.length > 0 ? 'success' : 'error'
        );
      }
    } catch (err) {
      items.forEach((item) =>
        updateItem(item.id, { status: STATUS.FAILED, error: err.message })
      );
      showToast('Upload failed. Please try again.', 'error');
    }
  }, []);

  const clearQueue = useCallback(() => setQueue([]), []);

  return { queue, toast, upload, clearQueue };
}
