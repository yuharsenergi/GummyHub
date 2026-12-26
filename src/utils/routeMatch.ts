export interface RouteAppLike {
  id: string;
  label: string;
  description: string;
  url: string;
  accentHex: string;
  accentDarkHex: string;
  deployed?: boolean;
}

export type RouteResolution<T extends RouteAppLike = RouteAppLike> =
  | { view: 'home' }
  | { view: 'not-cooked'; requestedPath: string; app: T | null };

export function normalizePathname(pathname: string): string {
  const withoutQuery = pathname.split('?')[0]?.split('#')[0] ?? '/';
  if (!withoutQuery || withoutQuery === '/') return '/';
  const ensuredLeading = withoutQuery.startsWith('/') ? withoutQuery : `/${withoutQuery}`;
  return ensuredLeading.replace(/\/+$/, '') || '/';
}

export function isHomePath(pathname: string): boolean {
  const normalized = normalizePathname(pathname);
  return normalized === '/' || normalized === '/index.html';
}

export function findAppByPath<T extends RouteAppLike>(
  pathname: string,
  apps: ReadonlyArray<T>,
): T | null {
  const target = normalizePathname(pathname).toLowerCase();
  if (target === '/') return null;

  for (const app of apps) {
    const cleanUrl = app.url.trim();
    if (cleanUrl.startsWith('/')) {
      const appPath = normalizePathname(cleanUrl).toLowerCase();
      if (target === appPath || target.startsWith(`${appPath}/`)) {
        return app;
      }
    }
    if (target === `/${app.id.toLowerCase()}`) {
      return app;
    }
  }
  return null;
}

export function resolveRouteState<T extends RouteAppLike>(
  pathname: string,
  apps: ReadonlyArray<T>,
): RouteResolution<T> {
  if (isHomePath(pathname)) {
    return { view: 'home' };
  }
  const normalized = normalizePathname(pathname);
  return {
    view: 'not-cooked',
    requestedPath: normalized,
    app: findAppByPath(normalized, apps),
  };
}

export function getNextQuipIndex(currentIndex: number, total: number): number {
  if (total <= 0) return 0;
  return (currentIndex + 1) % total;
}

export function shouldInterceptAppClick(app: Pick<RouteAppLike, 'url' | 'deployed'>): boolean {
  if (app.deployed === false) return true;
  if (!app.url.trim()) return true;
  return false;
}
