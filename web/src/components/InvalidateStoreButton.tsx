import { routesCacheContext } from '@/contexts';
import { useBaseStore } from '@/store/base.store';
import { useContext } from 'react';

export default function InvalidateStoreButton() {
  const routesCache = useContext(routesCacheContext);
  const clearAppData = useBaseStore((store) => store.clearAppData);

  return (
    <button
      className="hidden"
      id="invalidateStore"
      onClick={() => {
        routesCache.clear();
        clearAppData();
      }}
    ></button>
  );
}
