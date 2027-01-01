import * as React from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import { ThemeRoot } from "@/site/theme/ThemeRoot";
import PreviewPage from "@/site/pages/PreviewPage";

const AppShell = React.lazy(() => import("@/site/layout/AppShell"));
const ThemesPage = React.lazy(() => import("@/site/pages/ThemesPage"));
const StudioPage = React.lazy(() => import("@/site/pages/StudioPage"));
const CatalogPage = React.lazy(() => import("@/site/pages/CatalogPage"));
const ItemDetailPage = React.lazy(() => import("@/site/pages/ItemDetailPage"));
const DocsPage = React.lazy(() => import("@/site/pages/DocsPage"));

const wrap = (el: React.ReactNode) => <React.Suspense fallback={null}>{el}</React.Suspense>;

const router = createBrowserRouter([
  { path: "/preview/:kind/:name", element: <PreviewPage /> },
  {
    path: "/",
    element: wrap(<AppShell />),
    children: [
      { index: true, element: wrap(<CatalogPage kind="discover" />) },
      { path: "saved", element: wrap(<CatalogPage kind="saved" />) },
      { path: "recent", element: wrap(<CatalogPage kind="recent" />) },
      { path: "themes", element: wrap(<ThemesPage />) },
      { path: "studio", element: wrap(<StudioPage />) },
      { path: "components", element: wrap(<CatalogPage kind="ui" />) },
      { path: "components/:name", element: wrap(<ItemDetailPage kind="ui" />) },
      { path: "backgrounds", element: wrap(<CatalogPage kind="background" />) },
      { path: "backgrounds/:name", element: wrap(<ItemDetailPage kind="background" />) },
      { path: "motion", element: wrap(<CatalogPage kind="motion" />) },
      { path: "motion/:name", element: wrap(<ItemDetailPage kind="motion" />) },
      { path: "templates", element: wrap(<CatalogPage kind="block" />) },
      { path: "templates/:name", element: wrap(<ItemDetailPage kind="block" />) },
      { path: "docs", element: wrap(<DocsPage />) },
    ],
  },
]);

export function App() {
  return (
    <>
      <ThemeRoot />
      <RouterProvider router={router} />
    </>
  );
}
