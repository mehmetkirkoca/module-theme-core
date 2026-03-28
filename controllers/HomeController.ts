import { getPosts } from '../lib/cms-client.js';
import type { ControllerResult } from '../lib/route-matcher.js';

export const HomeController = {
  async index(_params: Record<string, string>): Promise<ControllerResult> {
    const { posts, total } = await getPosts({ perPage: 10 });
    return { view: 'home', data: { posts, total } };
  },
};
