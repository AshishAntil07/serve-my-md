import type { AppData } from '@/types';
import type { Route } from '@shared/index';
import { create } from 'zustand/react';

interface BaseStoreReducers {
  setMeta: (meta: AppData['meta']) => void;
  setRegistry: (registry: AppData['registry']) => void;
  setRouteTree: (routeTree: AppData['routeTree']) => void;
  setSearchIndex: (searchIndex: AppData['searchIndex']) => void;
  setAppData: (appData: AppData) => void;
  setCurrentRoute: (currentRoute: Route) => void;
  set404: () => void;
  clearAppData: () => void;
  clearCurrentRoute: () => void;
}

export const useBaseStore = create<
  Partial<AppData & { currentRoute: Route; is404: boolean }> & BaseStoreReducers
>((set) => ({
  setMeta: (meta: AppData['meta']) => set(() => ({ meta })),
  setRegistry: (registry: AppData['registry']) =>
    set(() => ({ registry })),
  setRouteTree: (routeTree: AppData['routeTree']) =>
    set(() => ({ routeTree })),
  setSearchIndex: (searchIndex: AppData['searchIndex']) =>
    set(() => ({ searchIndex })),
  setAppData: (appData: AppData) => set(() => ({ ...appData })),
  setCurrentRoute: (currentRoute: Route) =>
    set(() => ({ currentRoute, is404: false })),
  set404: (is404: boolean = true) =>
    set(() => ({
      is404
    })),
  clearAppData: () =>
    set(() => ({
      meta: undefined,
      registry: undefined,
      routeTree: undefined,
      searchIndex: undefined,
      currentRoute: undefined,
      is404: false
    })),
  clearCurrentRoute: () =>
    set(() => ({ currentRoute: undefined }))
}));