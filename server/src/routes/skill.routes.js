import express from 'express';
import { query } from '../db/pool.js';

export const skillRouter = express.Router();

skillRouter.get('/', async (req, res, next) => {
  try {
    const rows = await query(
      'SELECT id, name, category, icon, level, sort_order FROM skills ORDER BY sort_order ASC, id ASC',
    );
    res.json({ list: rows });
  } catch (error) {
    next(error);
  }
});

