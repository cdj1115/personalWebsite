import express from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { query } from '../db/pool.js';
import { requireAuth } from '../middleware/auth.js';
import { verifyPassword } from '../utils/password.js';

export const authRouter = express.Router();

authRouter.post('/login', async (req, res, next) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: '请输入用户名和密码' });
    }

    const users = await query(
      'SELECT id, username, password, avatar, create_time FROM users WHERE username = ? LIMIT 1',
      [username],
    );

    if (!users.length || !verifyPassword(password, users[0].password)) {
      return res.status(401).json({ message: '用户名或密码错误' });
    }

    const user = {
      id: users[0].id,
      username: users[0].username,
      avatar: users[0].avatar,
      create_time: users[0].create_time,
    };
    const token = jwt.sign({ id: user.id, username: user.username }, env.jwtSecret, {
      expiresIn: env.jwtExpiresIn,
    });

    return res.json({ token, user });
  } catch (error) {
    return next(error);
  }
});

authRouter.get('/me', requireAuth, (req, res) => {
  res.json({ user: req.user });
});

