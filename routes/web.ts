import { HomeController }     from '../controllers/HomeController.js';
import { PostController }     from '../controllers/PostController.js';
import { CategoryController } from '../controllers/CategoryController.js';
import type { RouteDefinition } from '../lib/route-matcher.js';

export const routes: RouteDefinition[] = [
  { path: '/',           controller: HomeController,     action: 'index', requires: null      },
  { path: '/blog/:slug', controller: PostController,     action: 'show',  requires: 'content' },
  { path: '/cat/:slug',  controller: CategoryController, action: 'index', requires: 'content' },
];
