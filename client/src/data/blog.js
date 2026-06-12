import { fallbackArticles, fallbackCategories } from './fallback';
import { portfolioApi } from '../services/api';

export const localBlogSource = {
  label: '本地示例文章',
  description: '前台读取后台 API，接口不可用或没有发布文章时自动回退到本地示例文章。',
};

function slugify(value) {
  return String(value || '')
    .trim()
    .toLowerCase()
    .replace(/[^\w\u4e00-\u9fa5]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function countWords(content) {
  const text = String(content || '').replace(/[#>*_`[\]()~-]/g, ' ');
  const chinese = text.match(/[\u4e00-\u9fa5]/g)?.length || 0;
  const words = text.match(/[A-Za-z0-9]+/g)?.length || 0;
  return chinese + words;
}

export function getReadingMinutes(content) {
  return Math.max(1, Math.ceil(countWords(content) / 450));
}

export function normalizeArticle(article) {
  const generatedSlug = slugify(article.title) || String(article.id);
  const slug = article.slug || generatedSlug;
  const content = article.content || '';

  return {
    ...article,
    id: article.id ?? slug,
    slug,
    routeId: article.slug || article.id || slug,
    content,
    summary: article.summary || content.replace(/\s+/g, ' ').slice(0, 120),
    tags: Array.isArray(article.tags) ? article.tags : [],
    readingMinutes: article.readingMinutes || getReadingMinutes(content),
    create_time: article.create_time || article.created_at,
    update_time: article.update_time || article.updated_at,
  };
}

export function normalizeArticles(articles) {
  return articles.map(normalizeArticle);
}

export async function getBlogArticles(params = {}) {
  try {
    const data = await portfolioApi.getArticles(params);
    const list = normalizeArticles(data.list || []);

    if (list.length) {
      return { list, pagination: data.pagination, source: 'api' };
    }
  } catch (error) {
    // Local content keeps the reading flow available before the backend is configured.
  }

  const categoryId = Number(params.categoryId || 0);
  const keyword = String(params.keyword || '').trim().toLowerCase();
  const filtered = normalizeArticles(fallbackArticles).filter((article) => {
    const matchesCategory = !categoryId || Number(article.category_id) === categoryId;
    const haystack = [article.title, article.summary, article.category_name, ...(article.tags || [])]
      .join(' ')
      .toLowerCase();
    const matchesKeyword = !keyword || haystack.includes(keyword);
    return matchesCategory && matchesKeyword;
  });

  return {
    list: filtered,
    pagination: { page: 1, pageSize: filtered.length, total: filtered.length },
    source: 'local',
  };
}

export async function getBlogCategories() {
  try {
    const categories = await portfolioApi.getCategories();
    if (categories.length) return categories;
  } catch (error) {
    // Fall back to curated categories below.
  }

  return fallbackCategories;
}

export async function getBlogArticle(routeId) {
  try {
    const article = await portfolioApi.getArticle(routeId);
    return normalizeArticle(article);
  } catch (error) {
    const articles = normalizeArticles(fallbackArticles);
    return articles.find((item) => String(item.id) === String(routeId) || item.slug === routeId) || null;
  }
}

function escapeHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function inlineMarkdown(value) {
  return escapeHtml(value)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/`(.+?)`/g, '<code>$1</code>');
}

export function renderArticleContent(content) {
  const lines = String(content || '').split(/\r?\n/);
  const html = [];
  let paragraph = [];
  let list = [];

  function flushParagraph() {
    if (!paragraph.length) return;
    html.push(`<p>${inlineMarkdown(paragraph.join(' '))}</p>`);
    paragraph = [];
  }

  function flushList() {
    if (!list.length) return;
    html.push(`<ul>${list.map((item) => `<li>${inlineMarkdown(item)}</li>`).join('')}</ul>`);
    list = [];
  }

  lines.forEach((line) => {
    const trimmed = line.trim();

    if (!trimmed) {
      flushParagraph();
      flushList();
      return;
    }

    if (trimmed.startsWith('## ')) {
      flushParagraph();
      flushList();
      html.push(`<h2>${inlineMarkdown(trimmed.slice(3))}</h2>`);
      return;
    }

    if (trimmed.startsWith('### ')) {
      flushParagraph();
      flushList();
      html.push(`<h3>${inlineMarkdown(trimmed.slice(4))}</h3>`);
      return;
    }

    if (trimmed.startsWith('- ')) {
      flushParagraph();
      list.push(trimmed.slice(2));
      return;
    }

    flushList();
    paragraph.push(trimmed);
  });

  flushParagraph();
  flushList();

  return html.join('');
}
