import { createBrowserRouter } from 'react-router-dom';
import { RootLayout } from '../layouts/RootLayout';
import { DashboardPage } from '../pages/DashboardPage';
import { AddApplicationPage } from '../pages/AddApplicationPage';
import { EditApplicationPage } from '../pages/EditApplicationPage';
import { NotFoundPage } from '../pages/NotFoundPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'add', element: <AddApplicationPage /> },
      { path: 'edit/:id', element: <EditApplicationPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
