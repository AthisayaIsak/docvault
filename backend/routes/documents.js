const express = require('express');
const path = require('path');
const fs = require('fs');
const { docQueries } = require('../db/database');

const router = express.Router();

const UPLOADS_DIR = path.join(__dirname, '../uploads');

// GET /api/documents — list all documents
router.get('/', (_req, res) => {
  try {
    const docs = docQueries.findAll.all();
    return res.json(docs);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// GET /api/documents/:id/download — download a file
router.get('/:id/download', (req, res) => {
  try {
    const doc = docQueries.findById.get(req.params.id);
    if (!doc) return res.status(404).json({ error: 'Document not found.' });

    const filePath = path.join(UPLOADS_DIR, doc.stored_name);
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ error: 'File not found on disk.' });
    }

    res.setHeader('Content-Disposition', `attachment; filename="${doc.original_name}"`);
    res.setHeader('Content-Type', doc.mime_type);
    return res.sendFile(filePath);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// DELETE /api/documents/:id
router.delete('/:id', (req, res) => {
  try {
    const doc = docQueries.findById.get(req.params.id);
    if (!doc) return res.status(404).json({ error: 'Document not found.' });

    // Remove from disk
    const filePath = path.join(UPLOADS_DIR, doc.stored_name);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);

    docQueries.delete.run(req.params.id);
    return res.json({ success: true });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

module.exports = router;
