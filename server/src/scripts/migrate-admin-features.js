import dotenv from 'dotenv';
import mysql from 'mysql2/promise';
import { env } from '../config/env.js';

dotenv.config();

const connection = await mysql.createConnection({
  ...env.db,
  multipleStatements: true,
});

async function hasColumn(tableName, columnName) {
  const [rows] = await connection.execute(
    `SELECT COUNT(*) AS total
    FROM information_schema.COLUMNS
    WHERE TABLE_SCHEMA = ? AND TABLE_NAME = ? AND COLUMN_NAME = ?`,
    [env.db.database, tableName, columnName],
  );

  return Number(rows[0]?.total || 0) > 0;
}

async function hasIndex(tableName, indexName) {
  const [rows] = await connection.execute(
    `SELECT COUNT(*) AS total
    FROM information_schema.STATISTICS
    WHERE TABLE_SCHEMA = ? AND TABLE_NAME = ? AND INDEX_NAME = ?`,
    [env.db.database, tableName, indexName],
  );

  return Number(rows[0]?.total || 0) > 0;
}

async function hasForeignKey(tableName, constraintName) {
  const [rows] = await connection.execute(
    `SELECT COUNT(*) AS total
    FROM information_schema.TABLE_CONSTRAINTS
    WHERE TABLE_SCHEMA = ? AND TABLE_NAME = ? AND CONSTRAINT_NAME = ?`,
    [env.db.database, tableName, constraintName],
  );

  return Number(rows[0]?.total || 0) > 0;
}

try {
  await connection.query(`
    CREATE TABLE IF NOT EXISTS categories (
      id INT UNSIGNED NOT NULL AUTO_INCREMENT,
      name VARCHAR(80) NOT NULL,
      description VARCHAR(300) NULL,
      sort_order INT NOT NULL DEFAULT 0,
      create_time TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
      update_time TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      PRIMARY KEY (id),
      UNIQUE KEY uk_categories_name (name),
      KEY idx_categories_sort_order (sort_order)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);

  if (!(await hasColumn('articles', 'category_id'))) {
    await connection.query('ALTER TABLE articles ADD COLUMN category_id INT UNSIGNED NULL AFTER author_id');
  }

  if (!(await hasIndex('articles', 'idx_articles_category_id'))) {
    await connection.query('ALTER TABLE articles ADD INDEX idx_articles_category_id (category_id)');
  }

  if (!(await hasForeignKey('articles', 'fk_articles_category'))) {
    await connection.query(`
      ALTER TABLE articles
      ADD CONSTRAINT fk_articles_category
      FOREIGN KEY (category_id) REFERENCES categories(id)
      ON DELETE SET NULL
      ON UPDATE CASCADE
    `);
  }

  await connection.query(`
    INSERT INTO categories (name, description, sort_order)
    VALUES
      ('前端开发', 'Vue、工程化、交互体验与组件设计。', 10),
      ('后端开发', 'Node.js、Express、接口设计与权限认证。', 20),
      ('项目复盘', '项目实现过程、问题复盘和技术取舍。', 30)
    ON DUPLICATE KEY UPDATE description = VALUES(description), sort_order = VALUES(sort_order)
  `);

  await connection.query(`
    UPDATE articles
    SET category_id = (SELECT id FROM categories WHERE name = '项目复盘' LIMIT 1)
    WHERE category_id IS NULL
  `);

  console.log('admin feature migration completed.');
} finally {
  await connection.end();
}

