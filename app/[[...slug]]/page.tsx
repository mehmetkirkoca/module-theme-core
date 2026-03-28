import { notFound } from 'next/navigation';
import { routes } from '../../routes/web.js';
import { matchRoute } from '../../lib/route-matcher.js';
import { getActivePlugins } from '../../lib/cms-client.js';
import HomeView     from '../../views/home.js';
import PostView     from '../../views/post.js';
import CategoryView from '../../views/category.js';
import NotFoundView from '../../views/not-found.js';

const views: Record<string, React.ComponentType<Record<string, unknown>>> = {
  home:     HomeView     as React.ComponentType<Record<string, unknown>>,
  post:     PostView     as React.ComponentType<Record<string, unknown>>,
  category: CategoryView as React.ComponentType<Record<string, unknown>>,
};

interface Props {
  params: Promise<{ slug?: string[] }>;
}

export default async function FrontController({ params }: Props) {
  const { slug = [] } = await params;
  const activePlugins = await getActivePlugins();

  const match = matchRoute(slug, routes);
  if (!match) return <NotFoundView />;

  // Route requires a plugin that is not active
  if (match.route.requires && !activePlugins.includes(match.route.requires)) {
    return <NotFoundView />;
  }

  const result = await match.route.controller[match.route.action]!(match.params);
  if (!result) return <NotFoundView />;

  const View = views[result.view];
  if (!View) return notFound();

  return <View {...result.data} />;
}
