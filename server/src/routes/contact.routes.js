import express from 'express';
import { query } from '../db/pool.js';

export const contactRouter = express.Router();

contactRouter.post('/', async (req, res, next) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ message: '请填写姓名、邮箱和留言内容' });
    }

    const result = await query(
      'INSERT INTO contact_messages (name, email, message) VALUES (?, ?, ?)',
      [name.trim(), email.trim(), message.trim()],
    );

    return res.status(201).json({ id: result.insertId, message: '留言已发送' });
  } catch (error) {
    return next(error);
  }
});

