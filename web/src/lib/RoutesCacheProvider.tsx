import { useState } from 'react';
import RoutesCache from './routesCache';
import { routesCacheContext } from '@/contexts';

export default function RoutesCacheProvider({
  children
}: {
  children: React.ReactNode;
}) {
  const [cache] = useState(() => new RoutesCache());

  return (
    <routesCacheContext.Provider value={cache}>
      {children}
    </routesCacheContext.Provider>
  );
}
