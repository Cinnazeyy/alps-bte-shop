import { StrictMode, lazy, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import Home from '@/pages/Home';
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-700.css';
import '@fontsource/inter/latin-800.css';
import './styles/global.scss';

const Produkt = lazy(() => import('@/pages/Produkt'));
const Api = lazy(() => import('@/pages/Api'));
const UeberUns = lazy(() => import('@/pages/UeberUns'));
const Lizenz = lazy(() => import('@/pages/Lizenz'));
const Quellen = lazy(() => import('@/pages/Quellen'));
const Datenschutz = lazy(() => import('@/pages/Datenschutz'));
const Barrierefreiheit = lazy(() => import('@/pages/Barrierefreiheit'));
const Kontakt = lazy(() => import('@/pages/Kontakt'));
const Impressum = lazy(() => import('@/pages/Impressum'));
const Checkout = lazy(() => import('@/pages/Checkout'));
const Widerruf = lazy(() => import('@/pages/Widerruf'));
const Faq = lazy(() => import('@/pages/Faq'));
const Cookies = lazy(() => import('@/pages/Cookies'));
const NotFound = lazy(() => import('@/pages/NotFound'));

const s = (el: React.ReactNode) => <Suspense fallback={<div style={{ minHeight: '100vh', background: '#000' }} />}>{el}</Suspense>;

// Vite's BASE_URL is "/" locally and "/<repo>/" on GitHub Pages project sites.
// Strip the trailing slash because React Router expects e.g. "/alps-bte-shop".
const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';

const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <Layout />,
      children: [
        { index: true, element: <Home /> },
        { path: 'produkt', element: s(<Produkt />) },
        { path: 'api', element: s(<Api />) },
        { path: 'ueber-uns', element: s(<UeberUns />) },
        { path: 'lizenz', element: s(<Lizenz />) },
        { path: 'quellen', element: s(<Quellen />) },
        { path: 'datenschutz', element: s(<Datenschutz />) },
        { path: 'barrierefreiheit', element: s(<Barrierefreiheit />) },
        { path: 'kontakt', element: s(<Kontakt />) },
        { path: 'impressum', element: s(<Impressum />) },
        { path: 'checkout', element: s(<Checkout />) },
        { path: 'widerruf', element: s(<Widerruf />) },
        { path: 'faq', element: s(<Faq />) },
        { path: 'cookies', element: s(<Cookies />) },
        { path: '*', element: s(<NotFound />) },
      ],
    },
  ],
  { basename },
);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
