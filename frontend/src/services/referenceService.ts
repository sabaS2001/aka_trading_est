import fallbackReferenceData from '../../data/reference';

const API_URL = import.meta.env.VITE_API_URL;

// Shape the References/ReferenceDetail pages render — matches the old
// hardcoded data/reference.ts entries so neither page needed to change its JSX.
export type ReferenceArticle = {
  id: string;
  imageSrc: string;
  imageAlt: string;
  category: string;
  title: string;
  description: string;
};

type ApiReferenceItem = {
  id: string;
  title: string;
  description: string;
  category: string;
  imageSrc: string;
  imageAlt: string;
  order: number;
};

async function getAllReferences(): Promise<ApiReferenceItem[]> {
  const res = await fetch(`${API_URL}/api/references`);
  if (!res.ok) throw new Error('Failed to fetch references');
  return res.json();
}

function toArticle(item: ApiReferenceItem): ReferenceArticle {
  return {
    id: item.id,
    imageSrc: item.imageSrc,
    imageAlt: item.imageAlt,
    category: item.category,
    title: item.title,
    description: item.description,
  };
}

// Tries the admin-managed references collection first; falls back to the
// site's original hardcoded project showcase if the API is empty or
// unreachable, so the References page never renders blank.
export async function getAllReferencesOrFallback(): Promise<ReferenceArticle[]> {
  try {
    const items = await getAllReferences();
    if (items.length > 0) return items.map(toArticle);
  } catch {
    // fall through to the static fallback below
  }
  return fallbackReferenceData.map((item) => ({ ...item, id: String(item.id) }));
}
