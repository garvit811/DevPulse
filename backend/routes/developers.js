import express from 'express';
import db from '../utils/db.js';

const router = express.Router();

router.get('/', (req, res) => {
  if (req.baseUrl.endsWith('/managers')) {
    res.json(db.managers);
    return;
  }

  res.json(db.developers);
});

export default router;
