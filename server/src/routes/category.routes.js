import express from 'express';
import { query } from '../db/pool.js';

export const categoryRouter = express.Router();

categoryRouter.get('/', async (req, res, next) => {
  try {
    const rows = await query(
      `SELECT c.id, c.name, c.description, c.sort_order, COUNT(a.id) AS article_count
      FROM categories c
      LEFT JOIN articles a ON a.category_id = c.id AND a.status = 'published'
      GROUP BY c.id
      ORDER BY c.sort_order ASC, c.id ASC`,
    );

    res.json({ list: rows });
  } catch (error) {
    next(error);
  }
});

