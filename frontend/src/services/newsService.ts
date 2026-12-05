import fallbackNewsData from '../../data/news';

const API_URL = import.meta.env.VITE_API_URL;

// Shape the News/NewsDetail pages render — matches the old hardcoded
// data/news.ts entries so neither page needed to change its JSX.
export type NewsArticle = {
  id: string;
  date_num: string;
  date_year: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  imageLeft: boolean;
};

type ApiNewsItem = {
  id: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  publishedAt: string;
};

async function getAllNews(): Promise<ApiNewsItem[]> {
  const res = await fetch(`${API_URL}/api/news`);
  if (!res.ok) throw new Error('Failed to fetch news');
  return res.json();
}

function toArticle(item: ApiNewsItem, index: number): NewsArticle {
  const date = new Date(item.publishedAt);
  return {
    id: item.id,
    date_num: String(date.getDate()),
    date_year: `${date.toLocaleString('en-US', { month: 'short' }).toUpperCase()} ${date.getFullYear()}`,
    title: item.title,
    description: item.description,
    imageSrc: item.imageSrc,
    imageAlt: item.imageAlt,
    imageLeft: index % 2 === 1,
  };
}

// Tries the admin-managed news collection first; falls back to the site's
// original hardcoded articles if the API is empty or unreachable, so the
// News page never renders blank.
export async function getAllNewsOrFallback(): Promise<NewsArticle[]> {
  try {
    const items = await getAllNews();
    if (items.length > 0) return items.map(toArticle);
  } catch {
    // fall through to the static fallback below
  }
  return fallbackNewsData.map((item) => ({ ...item, id: String(item.id) }));
}
