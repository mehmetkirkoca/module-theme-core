import { getPost } from '../lib/cms-client.js';
import type { ControllerResult } from '../lib/route-matcher.js';

export const PostController = {
  async show(params: Record<string, string>): Promise<ControllerResult> {
    const post = await getPost(params['slug']!);
    if (!post) return null;
    return { view: 'post', data: { post } };
  },
};
