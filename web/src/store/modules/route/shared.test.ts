import type { ElegantConstRoute } from '@elegant-router/types';
import { describe, expect, it, vi } from 'vitest';
import { filterRoutesByDev } from './shared';

vi.mock('@/hooks/common/icon', () => ({}));
vi.mock('@/locales', () => ({}));

function route(name: string, isDev = false, children?: ElegantConstRoute[]) {
  return { name, path: '/' + name, meta: { isDev }, children } as ElegantConstRoute;
}

describe('development-only routes', () => {
  it('keeps all routes in development', () => {
    const routes = [route('tools', true)];
    expect(filterRoutesByDev(routes, true)).toEqual(routes);
  });

  it('removes hidden subtrees and newly empty groups in production', () => {
    const routes = [route('tools', true, [route('public')]), route('group', false, [route('debug', true)])];
    expect(filterRoutesByDev(routes, false)).toEqual([]);
  });

  it('keeps dynamic leaves with empty children without changing the source menu', () => {
    const leaf = route('home', false, []);
    const routes = [route('group', false, [leaf, route('debug', true)])];
    expect(filterRoutesByDev(routes, false)).toEqual([route('group', false, [leaf])]);
    expect(routes[0].children).toHaveLength(2);
  });
});
