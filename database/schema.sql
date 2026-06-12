CREATE DATABASE IF NOT EXISTS portfolio_blog
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_unicode_ci;

USE portfolio_blog;

CREATE TABLE IF NOT EXISTS users (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  username VARCHAR(60) NOT NULL,
  password VARCHAR(255) NOT NULL,
  avatar VARCHAR(500) NULL,
  create_time TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  update_time TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uk_users_username (username)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS articles (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  title VARCHAR(180) NOT NULL,
  summary VARCHAR(300) NULL,
  content LONGTEXT NOT NULL,
  cover VARCHAR(500) NULL,
  author_id INT UNSIGNED NOT NULL,
  category_id INT UNSIGNED NULL,
  status ENUM('draft', 'published') NOT NULL DEFAULT 'draft',
  views INT UNSIGNED NOT NULL DEFAULT 0,
  create_time TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  update_time TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uk_articles_title (title),
  KEY idx_articles_author_id (author_id),
  KEY idx_articles_category_id (category_id),
  KEY idx_articles_status_create_time (status, create_time),
  CONSTRAINT fk_articles_author
    FOREIGN KEY (author_id) REFERENCES users(id)
    ON DELETE RESTRICT
    ON UPDATE CASCADE,
  CONSTRAINT fk_articles_category
    FOREIGN KEY (category_id) REFERENCES categories(id)
    ON DELETE SET NULL
    ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS projects (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  name VARCHAR(120) NOT NULL,
  description TEXT NOT NULL,
  github_url VARCHAR(500) NULL,
  demo_url VARCHAR(500) NULL,
  image VARCHAR(500) NULL,
  tech_stack JSON NULL,
  featured TINYINT(1) NOT NULL DEFAULT 0,
  create_time TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  update_time TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uk_projects_name (name),
  KEY idx_projects_featured (featured)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS skills (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  name VARCHAR(80) NOT NULL,
  category VARCHAR(60) NOT NULL,
  icon VARCHAR(80) NULL,
  level TINYINT UNSIGNED NOT NULL DEFAULT 80,
  sort_order INT NOT NULL DEFAULT 0,
  create_time TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uk_skills_name (name),
  KEY idx_skills_category_sort (category, sort_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS contact_messages (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  name VARCHAR(80) NOT NULL,
  email VARCHAR(120) NOT NULL,
  message TEXT NOT NULL,
  create_time TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_contact_messages_create_time (create_time)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO users (username, password, avatar)
VALUES (
  'admin',
  'scrypt$portfolio-admin$da6b5cd067e1f7cb54020b1be92cf4cc2230295bd569e49d1e734641b6d33927ab7aa60cf6dcee029a4e08c3a37fc39d5952184b4716b64de9c49e88580a3c12',
  'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=256&q=80'
)
ON DUPLICATE KEY UPDATE username = username;

INSERT INTO categories (name, description, sort_order)
VALUES
  ('前端开发', 'Vue、工程化、交互体验与组件设计。', 10),
  ('后端开发', 'Node.js、Express、接口设计与权限认证。', 20),
  ('项目复盘', '项目实现过程、问题复盘和技术取舍。', 30)
ON DUPLICATE KEY UPDATE name = VALUES(name);

INSERT INTO skills (name, category, icon, level, sort_order)
VALUES ('Vue3', '前端', 'V', 92, 10)
ON DUPLICATE KEY UPDATE name = name;

INSERT INTO skills (name, category, icon, level, sort_order)
VALUES ('Vite', '前端', 'Vi', 88, 20)
ON DUPLICATE KEY UPDATE name = name;

INSERT INTO skills (name, category, icon, level, sort_order)
VALUES ('Pinia', '前端', 'P', 84, 30)
ON DUPLICATE KEY UPDATE name = name;

INSERT INTO skills (name, category, icon, level, sort_order)
VALUES ('Vue Router', '前端', 'R', 86, 40)
ON DUPLICATE KEY UPDATE name = name;

INSERT INTO skills (name, category, icon, level, sort_order)
VALUES ('Axios', '前端', 'A', 82, 50)
ON DUPLICATE KEY UPDATE name = name;

INSERT INTO skills (name, category, icon, level, sort_order)
VALUES ('Tailwind CSS', '前端', 'T', 90, 60)
ON DUPLICATE KEY UPDATE name = name;

INSERT INTO skills (name, category, icon, level, sort_order)
VALUES ('Node.js', '后端', 'N', 82, 70)
ON DUPLICATE KEY UPDATE name = name;

INSERT INTO skills (name, category, icon, level, sort_order)
VALUES ('Express', '后端', 'E', 80, 80)
ON DUPLICATE KEY UPDATE name = name;

INSERT INTO skills (name, category, icon, level, sort_order)
VALUES ('MySQL', '数据库', 'M', 78, 90)
ON DUPLICATE KEY UPDATE name = name;

INSERT INTO projects (name, description, github_url, demo_url, image, tech_stack, featured)
VALUES (
  'Personal Website',
  '个人作品集与博客系统，包含首页、技能、项目展示、博客阅读流、文章数据源兜底和后台管理入口。前端使用 Vue3 + Vite + Tailwind CSS，后端预留 Express + MySQL API，适合作为长期维护的个人技术主页。',
  'https://github.com/cdj1115/personalWebsite',
  NULL,
  'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
  JSON_ARRAY('Vue3', 'Vite', 'Tailwind CSS', 'Express', 'MySQL'),
  1
)
ON DUPLICATE KEY UPDATE name = name;

INSERT INTO projects (name, description, github_url, demo_url, image, tech_stack, featured)
VALUES (
  'Blog Admin CMS',
  '面向个人博客的轻量内容管理后台，提供管理员登录、文章创建、编辑、删除、分类管理、封面上传和个人资料维护。项目重点是把内容发布流程做成可持续维护的后台闭环。',
  'https://github.com/cdj1115/blog-admin-cms',
  NULL,
  'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=80',
  JSON_ARRAY('Vue Router', 'Pinia', 'Axios', 'JWT', 'Node.js'),
  1
)
ON DUPLICATE KEY UPDATE name = name;

INSERT INTO articles (title, summary, content, cover, author_id, category_id, status)
VALUES (
  '如何搭建一个可持续维护的个人作品集',
  '个人网站不只是简历页面，它需要稳定的内容结构、清晰的展示路径和可持续更新的后台。',
  '# 如何搭建一个可持续维护的个人作品集

一个好的个人网站应该同时服务两个目标：让访问者快速理解你是谁，也让你自己能持续沉淀作品和文章。

这个项目把首页、技能、项目、博客、联系方式和后台文章管理放在同一个产品结构里。第一阶段先完成最小闭环：前台能看，后台能管，数据库能支撑后续扩展。',
  'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=80',
  (SELECT id FROM users WHERE username = 'admin' LIMIT 1),
  (SELECT id FROM categories WHERE name = '项目复盘' LIMIT 1),
  'published'
)
ON DUPLICATE KEY UPDATE title = title;

INSERT INTO articles (title, summary, content, cover, author_id, category_id, status)
VALUES (
  'Vue3 + Express 的前后端分层思路',
  '前端负责体验和状态组织，后端负责数据边界、权限和持久化，这是个人项目走向工程化的关键。',
  '# Vue3 + Express 的前后端分层思路

前后端分离不是简单地把页面和接口拆开，而是让每一层承担清晰职责。

Vue3 负责组件、路由、状态和交互体验。Express 负责认证、权限校验、输入检查和数据库访问。MySQL 则用稳定的关系模型承载用户、文章、项目、技能等核心数据。',
  'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
  (SELECT id FROM users WHERE username = 'admin' LIMIT 1),
  (SELECT id FROM categories WHERE name = '后端开发' LIMIT 1),
  'published'
)
ON DUPLICATE KEY UPDATE title = title;
