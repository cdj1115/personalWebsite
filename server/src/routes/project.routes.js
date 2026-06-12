import express from 'express';
import { query } from '../db/pool.js';

export const projectRouter = express.Router();

projectRouter.get('/', async (req, res, next) => {
  try {
    const rows = await query(
      `SELECT id, name, description, github_url, demo_url, image, tech_stack, featured, create_time
      FROM projects
      ORDER BY featured DESC, create_time DESC`,
    );

    res.json({
      list: rows.map((project) => ({
        ...project,
        tech_stack:
          typeof project.tech_stack === 'string'
            ? JSON.parse(project.tech_stack || '[]')
            : project.tech_stack || [],
      })),
    });
  } catch (error) {
    next(error);
  }
});

