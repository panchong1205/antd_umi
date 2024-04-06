import { useSyncExternalStore, useCallback } from 'react';
import { useRouteData, useLocation } from '@umijs/max';
const useManageRoutes = () => {
  let listenFn = null;
  const location = useLocation();
  const route = useRouteData();
  let routesList = [];
  try {
    routesList = JSON.parse(sessionStorage.getItem('routesList')) || [];
  } catch (e) {

  }
  const save = () => {
    const findPathIndex = routesList?.findIndex(item => item.path === route.route.path);
    const findPathnameIndex = routesList?.findIndex(item => item.pathname === location.pathname);
    if (findPathIndex < 0 && findPathnameIndex < 0) {
      routesList = routesList.concat([
        {
          pathname: location.pathname,
          path: route.route.path,
          title: route.route.name,
          state: location.state,
        }
      ]);
      sessionStorage.setItem('routesList', JSON.stringify(routesList));
      return;
    }
    if (findPathIndex >= 0 && findPathnameIndex < 0) {
      routesList[findPathIndex] = {
        pathname: location.pathname,
        path: route.route.path,
        title: route.route.name,
        state: location.state,
      }
      sessionStorage.setItem('routesList', JSON.stringify(routesList));
      return;
    }
    if (findPathIndex >= 0 && findPathnameIndex >= 0 && findPathIndex === findPathnameIndex) {
      routesList = routesList?.slice(0, findPathIndex + 1);
      sessionStorage.setItem('routesList', JSON.stringify(routesList));
    }
  };
  const subscribe = (l) => {
    if (location.pathname !== routesList?.[routesList.length - 1]?.pathname) {
      save();
      listenFn = l;
    }
    return () => {
      listenFn = null;
    }
  }
  const getSnapshot = () => {
    return routesList;
  }
  const list = useSyncExternalStore(subscribe, getSnapshot);
  return list;
};
export default useManageRoutes;
