const CMS_API_URL = process.env.CMS_API_URL ?? 'http://localhost:3000';

export interface Post {
  id: string;
  title: string;
  slug: string;
  content: unknown;
  excerpt: string | null;
  status: string;
  authorId: string;
  publishedAt: string | null;
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  parentId: string | null;
}

export async function getActivePlugins(): Promise<string[]> {
  const res = await fetch(`${CMS_API_URL}/api/v1/plugins/active`, {
    next: { revalidate: 300 },
  });
  if (!res.ok) return [];
  return res.json();
}

export async function getPosts(params: { page?: number; perPage?: number } = {}): Promise<{ posts: Post[]; total: number }> {
  const q = new URLSearchParams();
  if (params.page)    q.set('page', String(params.page));
  if (params.perPage) q.set('perPage', String(params.perPage));
  q.set('status', 'published');

  const res = await fetch(`${CMS_API_URL}/api/v1/content/posts?${q}`, {
    next: { revalidate: 60 },
  });
  if (!res.ok) return { posts: [], total: 0 };
  return res.json();
}

export async function getPost(slug: string): Promise<Post | null> {
  const res = await fetch(`${CMS_API_URL}/api/v1/content/posts/${slug}`, {
    next: { revalidate: 60 },
  });
  if (!res.ok) return null;
  const data = await res.json();
  return data.post as Post;
}

export async function getCategories(): Promise<Category[]> {
  const res = await fetch(`${CMS_API_URL}/api/v1/content/categories`, {
    next: { revalidate: 300 },
  });
  if (!res.ok) return [];
  return res.json();
}

export async function getCategory(slug: string): Promise<Category | null> {
  const categories = await getCategories();
  return categories.find((c) => c.slug === slug) ?? null;
}
