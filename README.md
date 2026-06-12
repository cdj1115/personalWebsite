# 个人作品集 + 博客

Vue3 + Vite + Pinia + Vue Router + Axios + Tailwind CSS 前台，Express + MySQL 后台 API。

## 功能

- 前台：首页、关于我、技术栈、项目展示、博客列表、文章详情、联系方式。
- 后台：登录、发布文章、编辑文章、删除文章。
- 数据库：`users`、`articles`、`projects`、`skills`、`contact_messages`。

## 快速启动

1. 安装依赖：

```bash
npm install
```

2. 创建数据库并导入表结构：

```bash
mysql -u root -p < database/schema.sql
```

3. 配置后端环境变量：

```bash
cp server/.env.example server/.env
```

4. 启动开发环境：

```bash
npm run dev
```

- 前台地址：`http://localhost:5173`
- API 地址：`http://localhost:3001/api`
- 后台入口：`http://localhost:5173/admin/login`

默认管理员：

- 用户名：`admin`
- 密码：`admin123456`

## 目录结构

```text
.
├── client          # Vue3 前台和后台管理界面
├── server          # Express API
└── database        # MySQL 表结构和初始化数据
```

