export interface RouteDefinition {
  path: string;
  controller: Record<string, (params: Record<string, string>) => Promise<ControllerResult>>;
  action: string;
  requires: string | null;
}

export type ControllerResult =
  | { view: string; data: Record<string, unknown> }
  | null;

export interface MatchResult {
  route: RouteDefinition;
  params: Record<string, string>;
}

export function matchRoute(segments: string[], routes: RouteDefinition[]): MatchResult | null {
  const path = '/' + segments.join('/');

  for (const route of routes) {
    const params = matchPath(route.path, path);
    if (params !== null) {
      return { route, params };
    }
  }
  return null;
}

function matchPath(pattern: string, path: string): Record<string, string> | null {
  const patternParts = pattern.split('/').filter(Boolean);
  const pathParts    = path.split('/').filter(Boolean);

  if (patternParts.length !== pathParts.length) return null;

  const params: Record<string, string> = {};
  for (let i = 0; i < patternParts.length; i++) {
    const pp = patternParts[i]!;
    const lp = pathParts[i]!;
    if (pp.startsWith(':')) {
      params[pp.slice(1)] = lp;
    } else if (pp !== lp) {
      return null;
    }
  }
  return params;
}
