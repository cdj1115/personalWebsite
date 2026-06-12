import express from 'express';
import { query } from '../db/pool.js';

export const articleRouter = express.Router();

articleRouter.get('/', async (req, res, next) => {
  try {
    const page = Math.max(Number(req.query.page || 1), 1);
    const pageSize = Math.min(Math.max(Number(req.query.pageSize || 9), 1), 50);
    const offset = (page - 1) * pageSize;
    const categoryId = Number(req.query.categoryId || 0);
    const filters = ["a.status = 'published'"];
    const params = [];

    if (categoryId > 0) {
      filters.push('a.category_id = ?');
      params.push(categoryId);
    }

    const whereClause = filters.join(' AND ');

    const totalRows = await query(
      `SELECT COUNT(*) AS total FROM articles a WHERE ${whereClause}`,
      params,
    );
    const rows = await query(
      `SELECT
        a.id,
        a.title,
        a.summary,
        a.cover,
        a.category_id,
        a.views,
        a.create_time,
        a.update_time,
        c.name AS category_name,
        u.username AS author_name,
        u.avatar AS author_avatar
      FROM articles a
      LEFT JOIN users u ON u.id = a.author_id
      LEFT JOIN categories c ON c.id = a.category_id
      WHERE ${whereClause}
      ORDER BY a.create_time DESC
      LIMIT ${pageSize} OFFSET ${offset}`,
      params,
    );

    res.json({
      list: rows,
      pagination: {
        page,
        pageSize,
        total: Number(totalRows[0]?.total || 0),
      },
    });
  } catch (error) {
    next(error);
  }
});

articleRouter.get('/:id', async (req, res, next) => {
  try {
    const rows = await query(
      `SELECT
        a.id,
        a.title,
        a.summary,
        a.content,
        a.cover,
        a.category_id,
        a.views,
        a.create_time,
        a.update_time,
        c.name AS category_name,
        u.username AS author_name,
        u.avatar AS author_avatar
      FROM articles a
      LEFT JOIN users u ON u.id = a.author_id
      LEFT JOIN categories c ON c.id = a.category_id
      WHERE a.id = ? AND a.status = 'published'
      LIMIT 1`,
      [req.params.id],
    );

    if (!rows.length) {
      return res.status(404).json({ message: '文章不存在' });
    }

    await query('UPDATE articles SET views = views + 1 WHERE id = ?', [req.params.id]);
    return res.json({ article: { ...rows[0], views: Number(rows[0].views || 0) + 1 } });
  } catch (error) {
    return next(error);
  }
});
