import { getCategory, getPosts } from '../lib/cms-client.js';
import type { ControllerResult } from '../lib/route-matcher.js';

export const CategoryController = {
  async index(params: Record<string, string>): Promise<ControllerResult> {
    const category = await getCategory(params['slug']!);
    if (!category) return null;
    const { posts } = await getPosts({ perPage: 20 });
    return { view: 'category', data: { category, posts } };
  },
};
