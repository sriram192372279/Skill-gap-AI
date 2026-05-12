// @ts-nocheck
import { Route as rootRoute } from './routes/__root';
import { Route as indexRoute } from './routes/index';
import { Route as analyzeRoute } from './routes/analyze';
import { Route as dashboardRoute } from './routes/dashboard';
import { Route as roadmapRoute } from './routes/roadmap';
import { Route as interviewRoute } from './routes/interview';
import { Route as improveRoute } from './routes/improve';

const indexRouteWithParent = indexRoute.update({
  path: '/',
  getParentRoute: () => rootRoute,
} as any);

const analyzeRouteWithParent = analyzeRoute.update({
  path: '/analyze',
  getParentRoute: () => rootRoute,
} as any);

const dashboardRouteWithParent = dashboardRoute.update({
  path: '/dashboard',
  getParentRoute: () => rootRoute,
} as any);

const roadmapRouteWithParent = roadmapRoute.update({
  path: '/roadmap',
  getParentRoute: () => rootRoute,
} as any);

const interviewRouteWithParent = interviewRoute.update({
  path: '/interview',
  getParentRoute: () => rootRoute,
} as any);

const improveRouteWithParent = improveRoute.update({
  path: '/improve',
  getParentRoute: () => rootRoute,
} as any);

export const routeTree = rootRoute.addChildren([
  indexRouteWithParent,
  analyzeRouteWithParent,
  dashboardRouteWithParent,
  roadmapRouteWithParent,
  interviewRouteWithParent,
  improveRouteWithParent,
]);
