export const fallbackSkills = [
  { id: 1, name: 'Vue3', category: '前端', icon: 'V', level: 92 },
  { id: 2, name: 'Vite', category: '前端', icon: 'Vi', level: 88 },
  { id: 3, name: 'Pinia', category: '前端', icon: 'P', level: 84 },
  { id: 4, name: 'Vue Router', category: '前端', icon: 'R', level: 86 },
  { id: 5, name: 'Axios', category: '前端', icon: 'A', level: 82 },
  { id: 6, name: 'Tailwind CSS', category: '前端', icon: 'T', level: 90 },
  { id: 7, name: 'Node.js', category: '后端', icon: 'N', level: 82 },
  { id: 8, name: 'Express', category: '后端', icon: 'E', level: 80 },
  { id: 9, name: 'MySQL', category: '数据库', icon: 'M', level: 78 },
];

export const fallbackProjects = [
  {
    id: 1,
    name: 'Personal Website',
    description:
      '个人作品集与博客系统，包含首页、技能、项目展示、博客阅读流、文章数据源兜底和后台管理入口。前端使用 Vue3 + Vite + Tailwind CSS，后端预留 Express + MySQL API，适合作为长期维护的个人技术主页。',
    github_url: 'https://github.com/cdj1115/personalWebsite',
    demo_url: '',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
    tech_stack: ['Vue3', 'Vite', 'Tailwind CSS', 'Express', 'MySQL'],
    featured: 1,
  },
  {
    id: 2,
    name: 'Blog Admin CMS',
    description:
      '面向个人博客的轻量内容管理后台，提供管理员登录、文章创建、编辑、删除、分类管理、封面上传和个人资料维护。项目重点是把内容发布流程做成可持续维护的后台闭环。',
    github_url: 'https://github.com/cdj1115/blog-admin-cms',
    demo_url: '',
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=80',
    tech_stack: ['Vue Router', 'Pinia', 'Axios', 'JWT', 'Node.js'],
    featured: 1,
  },
];

export const fallbackArticles = [
  {
    id: 1,
    slug: 'build-maintainable-portfolio',
    title: '如何搭建一个可持续维护的个人作品集',
    summary: '个人网站不只是简历页面，它需要稳定的内容结构、清晰的展示路径和可持续更新的后台。',
    content: `## 个人网站不是线上简历

一个好的个人网站应该同时服务两个目标：让访问者快速理解你是谁，也让你自己能持续沉淀作品和文章。只做一个静态简历页很快，但它很难承载长期更新。

这个项目把首页、技能、项目、博客、联系方式和后台文章管理放在同一个产品结构里。第一阶段先完成最小闭环：前台能看，后台能管，数据库能支撑后续扩展。

## 先做内容结构，再做视觉包装

我把内容拆成几个稳定模块：

- 首页负责第一印象和入口分发
- 项目页负责展示完成度和技术取舍
- 博客页负责沉淀思考和复盘
- 后台负责持续维护内容

这样的结构不会被某一次视觉改版绑死。后续无论换设计、换后端，内容模型都可以继续复用。

## 可持续维护的关键

最重要的不是一次性把页面做满，而是让新增内容的成本足够低。当前前台会优先请求后台接口，接口不可用时回退到本地示例文章，因此开发、演示和部署初期都不会出现空页面。`,
    cover: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=80',
    author_name: 'admin',
    category_id: 3,
    category_name: '项目复盘',
    tags: ['作品集', '内容系统', '工程化'],
    views: 128,
    create_time: '2026-06-09',
  },
  {
    id: 2,
    slug: 'vue-express-layering',
    title: 'Vue3 + Express 的前后端分层思路',
    summary: '前端负责体验和状态组织，后端负责数据边界、权限和持久化，这是个人项目走向工程化的关键。',
    content: `## 分层不是为了复杂

前后端分离不是简单地把页面和接口拆开，而是让每一层承担清晰职责。个人项目尤其容易把展示、数据请求、权限判断和数据库操作揉在一起，短期很快，长期会越来越难改。

Vue3 负责组件、路由、状态和交互体验。Express 负责认证、权限校验、输入检查和数据库访问。MySQL 则用稳定的关系模型承载用户、文章、项目、技能等核心数据。

## 前台只关心可展示模型

博客前台不直接依赖数据库字段，而是先把 API 返回值归一化为文章模型：

- routeId 决定详情页链接
- summary 决定列表摘要
- readingMinutes 决定阅读预期
- tags 和 category_name 决定筛选与信息层级

这样后端字段调整时，前台只需要改数据适配层。

## 后台继续保留扩展空间

当前接口已经支持发布状态、分类、作者和阅读量。后续可以继续加草稿预览、标签表、全文搜索和相关文章推荐，不需要重写前台阅读流程。`,
    cover: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
    author_name: 'admin',
    category_id: 2,
    category_name: '后端开发',
    tags: ['Vue3', 'Express', '架构'],
    views: 96,
    create_time: '2026-06-09',
  },
  {
    id: 3,
    slug: 'frontend-reading-experience',
    title: '博客阅读体验的几个细节',
    summary: '列表、筛选、空状态、阅读时长和正文排版，会共同决定一个博客是否真的适合阅读。',
    content: `## 阅读流程要完整

博客不是把文章标题列出来就结束。一个完整的阅读流程至少包括：从导航进入列表，按分类或关键词找到文章，打开详情页，读完后能回到列表或继续看下一篇。

在这个版本里，列表页补齐了分类筛选、关键词搜索、文章数量提示和空状态。详情页补齐了封面、作者、分类、阅读时长、标签、正文排版和上一篇/下一篇入口。

## 正文排版比装饰重要

文章详情页的重点是可读性。宽度不能太满，行高要足够舒展，标题和段落要有明确节奏。示例文章使用轻量 Markdown 写法，前台渲染为安全的 HTML 结构。

## 数据源要适合开发阶段

项目早期数据库不一定随时可用，所以前台采用 API 优先、本地数据兜底的方案。这样页面可以立刻演示，也不会阻碍后续接入真实后台内容。`,
    cover: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=80',
    author_name: 'admin',
    category_id: 1,
    category_name: '前端开发',
    tags: ['阅读体验', '前端', 'Markdown'],
    views: 74,
    create_time: '2026-06-10',
  },
  {
    id: 4,
    slug: 'content-source-plan',
    title: '个人网站的文章数据源方案',
    summary: '用统一的数据适配层连接后台 API 和本地示例内容，让博客在开发、演示、上线初期都能稳定工作。',
    content: `## 为什么需要数据源方案

个人网站的内容会经历三个阶段：本地开发时需要假数据，演示时需要完整页面，上线后需要后台持续发布。如果每个阶段都改一遍组件，维护成本会很高。

当前方案把数据读取集中到 src/data/blog.js：

- 优先请求后台文章接口
- API 不可用时使用本地示例文章
- 列表和详情都使用同一套归一化模型
- 正文由轻量 Markdown 渲染函数输出

## 前台组件只消费稳定模型

列表卡片、详情页和首页最近文章都不再关心数据来自哪里。它们只读取 title、summary、cover、category_name、tags、readingMinutes 和 routeId。

这使得后续迁移到 Markdown 文件、Headless CMS 或数据库接口时，主要改动集中在数据源模块，而不是散落在每个页面里。

## 下一步可以扩展什么

后续可以继续增加分页、标签页、相关文章、文章目录和草稿预览。当前结构已经把这些扩展点留出来了。`,
    cover: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=80',
    author_name: 'admin',
    category_id: 3,
    category_name: '项目复盘',
    tags: ['数据源', '博客系统', '可维护性'],
    views: 61,
    create_time: '2026-06-10',
  },
];

export const fallbackCategories = [
  { id: 1, name: '前端开发', description: 'Vue、工程化、交互体验与组件设计。', article_count: 1 },
  { id: 2, name: '后端开发', description: 'Node.js、Express、接口设计与权限认证。', article_count: 1 },
  { id: 3, name: '项目复盘', description: '项目实现过程、问题复盘和技术取舍。', article_count: 1 },
];

export const contactProfile = {
  email: 'hello@example.com',
  github: 'https://github.com/example',
  location: '中国',
};
