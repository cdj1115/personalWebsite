import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { query } from '../db/pool.js';

export async function requireAuth(req, res, next) {
  try {
    const authorization = req.headers.authorization || '';
    const token = authorization.startsWith('Bearer ')
      ? authorization.slice('Bearer '.length)
      : '';

    if (!token) {
      return res.status(401).json({ message: '请先登录' });
    }

    const payload = jwt.verify(token, env.jwtSecret);
    const users = await query(
      'SELECT id, username, avatar, create_time FROM users WHERE id = ? LIMIT 1',
      [payload.id],
    );

    if (!users.length) {
      return res.status(401).json({ message: '登录状态已失效' });
    }

    req.user = users[0];
    return next();
  } catch (error) {
    return res.status(401).json({ message: '登录状态已失效' });
  }
}

