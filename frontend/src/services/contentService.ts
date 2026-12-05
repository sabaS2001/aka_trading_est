const API_URL = import.meta.env.VITE_API_URL;

export type ContentSection = {
  key: string;
  label: string;
  title: string;
  subtitle: string;
  body: string;
  image: string;
};

// Returns null (instead of throwing) when a section hasn't been set up in
// the admin yet, so pages can fall back to their own default copy.
export async function getContentSection(key: string): Promise<ContentSection | null> {
  const res = await fetch(`${API_URL}/api/content/${key}`);
  if (!res.ok) return null;
  return res.json();
}
