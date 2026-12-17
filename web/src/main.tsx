import { StrictMode, useState } from 'react';
import ReactDOM from 'react-dom/client';
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter
} from '@tanstack/react-router';
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools';
import '@/styles.css';
import type { RouteTree } from '@shared/index';
import reportWebVitals from '@/reportWebVitals';
import App from '@/App.tsx';
import Handler from '@/components/Rendrer';
import { SidebarProvider } from '@/components/ui/sidebar';
import { pathsContext } from '@/contexts';
import Fonts from '@/components/Fonts';
import Orb from '@/components/Orb';
import constants from '@shared/constants.json' with { type: 'json' };
import InvalidateStoreButton from './components/InvalidateStoreButton';
import RoutesCacheProvider from './lib/RoutesCacheProvider';

const STATIC_TEMP_CONTENT_PREFIX = constants.STATIC_TEMP_CONTENT_PREFIX;

const rootRoute = createRootRoute({
  component: () => {
    return (
      <>
        <RoutesCacheProvider>
          <pathsContext.Provider value={[] as Array<RouteTree>}>
            <SidebarProvider>
              <App>
                <Outlet />
                <Fonts />
                <Orb />

                {/* Only used by injected websocket script to reload data. Populator automatically fetches and populates store when cleared. */}
                <InvalidateStoreButton />
              </App>
            </SidebarProvider>
          </pathsContext.Provider>
        </RoutesCacheProvider>
        <TanStackRouterDevtools />
      </>
    );
  }
});

export const docsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/$',
  component: () => <Handler />
});
// routes.push(docsRoute);

const routeTree = rootRoute.addChildren([docsRoute]);

const router = createRouter({
  routeTree,
  context: {},
  defaultPreload: 'intent',
  scrollRestoration: true,
  defaultStructuralSharing: true,
  defaultPreloadStaleTime: 0
});

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

// Just a safe side in case the code below this one doesn't run;
setTimeout(() => {
  document.body.classList.remove('loading');
}, 10000);

const rootElement = document.getElementById('app');
if (
  rootElement &&
  (!rootElement.innerHTML ||
    rootElement.innerText.startsWith(STATIC_TEMP_CONTENT_PREFIX))
) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>
  );

  document.body.classList.remove('loading');
}

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
