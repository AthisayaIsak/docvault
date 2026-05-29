const express = require('express');
const { notifQueries } = require('../db/database');
const { addClient } = require('../middleware/sse');

const router = express.Router();

// GET /api/notifications — all notifications
router.get('/', (_req, res) => {
  try {
    const notifications = notifQueries.findAll.all().map((n) => ({
      ...n,
      read: n.read === 1,
    }));
    return res.json(notifications);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// GET /api/notifications/unread-count
router.get('/unread-count', (_req, res) => {
  try {
    const { count } = notifQueries.findUnreadCount.get();
    return res.json({ count });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// GET /api/notifications/stream — SSE endpoint
router.get('/stream', (req, res) => {
  addClient(res);
});

// PATCH /api/notifications/:id/read
router.patch('/:id/read', (req, res) => {
  try {
    notifQueries.markRead.run(req.params.id);
    return res.json({ success: true });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// PATCH /api/notifications/mark-all-read
router.patch('/mark-all-read', (_req, res) => {
  try {
    notifQueries.markAllRead.run();
    return res.json({ success: true });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// DELETE /api/notifications/:id
router.delete('/:id', (req, res) => {
  try {
    notifQueries.delete.run(req.params.id);
    return res.json({ success: true });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

module.exports = router;
