import express from 'express';
import { query } from '../db/pool.js';
import { requireAuth } from '../middleware/auth.js';
import { imageUpload } from '../middleware/upload.js';
import { hashPassword } from '../utils/password.js';

export const adminRouter = express.Router();

adminRouter.use(requireAuth);

adminRouter.get('/articles', async (req, res, next) => {
  try {
    const rows = await query(
      `SELECT
        a.id,
        a.title,
        a.summary,
        a.content,
        a.cover,
        a.category_id,
        c.name AS category_name,
        a.status,
        a.views,
        a.create_time,
        a.update_time,
        u.username AS author_name
      FROM articles a
      LEFT JOIN users u ON u.id = a.author_id
      LEFT JOIN categories c ON c.id = a.category_id
      ORDER BY a.update_time DESC`,
    );

    res.json({ list: rows });
  } catch (error) {
    next(error);
  }
});

adminRouter.get('/articles/:id', async (req, res, next) => {
  try {
    const rows = await query(
      'SELECT id, title, summary, content, cover, category_id, status FROM articles WHERE id = ? LIMIT 1',
      [req.params.id],
    );

    if (!rows.length) {
      return res.status(404).json({ message: '文章不存在' });
    }

    return res.json({ article: rows[0] });
  } catch (error) {
    return next(error);
  }
});

adminRouter.post('/articles', async (req, res, next) => {
  try {
    const { title, summary = '', content, cover = '', category_id = null, status = 'draft' } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: '标题和正文不能为空' });
    }

    const safeCategoryId = Number(category_id) > 0 ? Number(category_id) : null;
    const safeStatus = status === 'published' ? 'published' : 'draft';
    const result = await query(
      `INSERT INTO articles (title, summary, content, cover, author_id, category_id, status)
      VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [title.trim(), summary.trim(), content.trim(), cover.trim(), req.user.id, safeCategoryId, safeStatus],
    );

    return res.status(201).json({ id: result.insertId, message: '文章已发布' });
  } catch (error) {
    return next(error);
  }
});

adminRouter.put('/articles/:id', async (req, res, next) => {
  try {
    const { title, summary = '', content, cover = '', category_id = null, status = 'draft' } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: '标题和正文不能为空' });
    }

    const safeCategoryId = Number(category_id) > 0 ? Number(category_id) : null;
    const safeStatus = status === 'published' ? 'published' : 'draft';
    const result = await query(
      `UPDATE articles
      SET title = ?, summary = ?, content = ?, cover = ?, category_id = ?, status = ?
      WHERE id = ?`,
      [title.trim(), summary.trim(), content.trim(), cover.trim(), safeCategoryId, safeStatus, req.params.id],
    );

    if (!result.affectedRows) {
      return res.status(404).json({ message: '文章不存在' });
    }

    return res.json({ message: '文章已更新' });
  } catch (error) {
    return next(error);
  }
});

adminRouter.delete('/articles/:id', async (req, res, next) => {
  try {
    const result = await query('DELETE FROM articles WHERE id = ?', [req.params.id]);

    if (!result.affectedRows) {
      return res.status(404).json({ message: '文章不存在' });
    }

    return res.json({ message: '文章已删除' });
  } catch (error) {
    return next(error);
  }
});

adminRouter.get('/categories', async (req, res, next) => {
  try {
    const rows = await query(
      `SELECT c.id, c.name, c.description, c.sort_order, c.create_time, c.update_time, COUNT(a.id) AS article_count
      FROM categories c
      LEFT JOIN articles a ON a.category_id = c.id
      GROUP BY c.id
      ORDER BY c.sort_order ASC, c.id ASC`,
    );

    res.json({ list: rows });
  } catch (error) {
    next(error);
  }
});

adminRouter.post('/categories', async (req, res, next) => {
  try {
    const { name, description = '', sort_order = 0 } = req.body;

    if (!name) {
      return res.status(400).json({ message: '分类名称不能为空' });
    }

    const result = await query(
      'INSERT INTO categories (name, description, sort_order) VALUES (?, ?, ?)',
      [name.trim(), description.trim(), Number(sort_order) || 0],
    );

    return res.status(201).json({ id: result.insertId, message: '分类已创建' });
  } catch (error) {
    return next(error);
  }
});

adminRouter.put('/categories/:id', async (req, res, next) => {
  try {
    const { name, description = '', sort_order = 0 } = req.body;

    if (!name) {
      return res.status(400).json({ message: '分类名称不能为空' });
    }

    const result = await query(
      'UPDATE categories SET name = ?, description = ?, sort_order = ? WHERE id = ?',
      [name.trim(), description.trim(), Number(sort_order) || 0, req.params.id],
    );

    if (!result.affectedRows) {
      return res.status(404).json({ message: '分类不存在' });
    }

    return res.json({ message: '分类已更新' });
  } catch (error) {
    return next(error);
  }
});

adminRouter.delete('/categories/:id', async (req, res, next) => {
  try {
    const articleRows = await query('SELECT COUNT(*) AS total FROM articles WHERE category_id = ?', [
      req.params.id,
    ]);

    if (Number(articleRows[0]?.total || 0) > 0) {
      return res.status(400).json({ message: '该分类下还有文章，不能删除' });
    }

    const result = await query('DELETE FROM categories WHERE id = ?', [req.params.id]);

    if (!result.affectedRows) {
      return res.status(404).json({ message: '分类不存在' });
    }

    return res.json({ message: '分类已删除' });
  } catch (error) {
    return next(error);
  }
});

adminRouter.post('/upload', imageUpload.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: '请选择图片文件' });
  }

  const url = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;
  return res.status(201).json({ url, filename: req.file.filename });
});

adminRouter.put('/profile', async (req, res, next) => {
  try {
    const { username, avatar = '', password = '' } = req.body;

    if (!username) {
      return res.status(400).json({ message: '用户名不能为空' });
    }

    const existing = await query('SELECT id FROM users WHERE username = ? AND id <> ? LIMIT 1', [
      username.trim(),
      req.user.id,
    ]);

    if (existing.length) {
      return res.status(409).json({ message: '用户名已存在' });
    }

    if (password) {
      await query('UPDATE users SET username = ?, avatar = ?, password = ? WHERE id = ?', [
        username.trim(),
        avatar.trim(),
        hashPassword(password),
        req.user.id,
      ]);
    } else {
      await query('UPDATE users SET username = ?, avatar = ? WHERE id = ?', [
        username.trim(),
        avatar.trim(),
        req.user.id,
      ]);
    }

    const rows = await query(
      'SELECT id, username, avatar, create_time FROM users WHERE id = ? LIMIT 1',
      [req.user.id],
    );

    return res.json({ user: rows[0], message: '用户信息已更新' });
  } catch (error) {
    return next(error);
  }
});
