const express = require('express');
const multer = require('multer');
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const { docQueries, notifQueries } = require('../db/database');
const { broadcast } = require('../middleware/sse');

const router = express.Router();

// ---------------------------------------------------------------------------
// Multer storage — files saved to /uploads with a uuid-based filename
// ---------------------------------------------------------------------------
const storage = multer.diskStorage({
  destination: path.join(__dirname, '../uploads'),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `${uuidv4()}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 50 * 1024 * 1024 }, // 50 MB per file
  fileFilter: (_req, file, cb) => {
    const allowed = [
      'application/pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'image/png',
      'image/jpeg',
      'image/jpg',
    ];
    if (allowed.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error(`File type not allowed: ${file.mimetype}`));
    }
  },
});

// ---------------------------------------------------------------------------
// Helper: save a notification to DB and broadcast it via SSE
// ---------------------------------------------------------------------------
function pushNotification(message, type) {
  const notif = {
    id: uuidv4(),
    message,
    type,
    created_at: new Date().toISOString(),
  };
  notifQueries.insert.run(notif);
  broadcast('notification', { ...notif, read: false });
  return notif;
}

// ---------------------------------------------------------------------------
// POST /api/upload  — single OR bulk file upload
// ---------------------------------------------------------------------------
router.post('/', upload.array('files'), (req, res) => {
  try {
    const files = req.files;

    if (!files || files.length === 0) {
      return res.status(400).json({ error: 'No files received.' });
    }

    const isBulk = files.length > 3;
    const saved = [];
    const failed = [];

    for (const file of files) {
      try {
        const doc = {
          id: uuidv4(),
          original_name: file.originalname,
          stored_name: file.filename,
          mime_type: file.mimetype,
          size: file.size,
          upload_date: new Date().toISOString(),
          status: 'complete',
        };
        docQueries.insert.run(doc);
        saved.push(doc);
      } catch (err) {
        failed.push({ name: file.originalname, error: err.message });
      }
    }

    // Notifications
    if (isBulk) {
      // One combined notification for bulk uploads
      const ts = new Date().toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
      });
      const msg =
        saved.length > 0
          ? `${saved.length} file${saved.length !== 1 ? 's' : ''} uploaded successfully at ${ts}.${
              failed.length ? ` ${failed.length} failed.` : ''
            }`
          : `Bulk upload failed — ${failed.length} file${failed.length !== 1 ? 's' : ''} could not be processed.`;
      pushNotification(msg, saved.length > 0 ? 'success' : 'error');
    } else {
      // Individual notification per file
      for (const doc of saved) {
        pushNotification(`"${doc.original_name}" uploaded successfully.`, 'success');
      }
      for (const f of failed) {
        pushNotification(`"${f.name}" failed to upload: ${f.error}`, 'error');
      }
    }

    return res.status(200).json({
      uploaded: saved,
      failed,
      bulk: isBulk,
    });
  } catch (err) {
    console.error('Upload error:', err);
    return res.status(500).json({ error: err.message });
  }
});

module.exports = router;
