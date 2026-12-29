import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import './index.css';
import App from './App.tsx';
import ProductPage from './components/ProductPage.tsx';
import RegisterPage from './components/RegisterPage.tsx';
import LoginPage from './components/LoginPage.tsx';
import ProfilePage from './components/ProfilePage.tsx';
import VerifyEmailPage from './components/VerifyEmailPage.tsx';
import ForgotPasswordPage from './components/ForgotPasswordPage.tsx';
import ResetPasswordPage from './components/ResetPasswordPage.tsx';
import { Provider } from 'react-redux';
import { store } from './store/store.ts';

const queryClient = new QueryClient();

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
  },
  {
    path: '/products/:id',
    element: <ProductPage />,
  },
  {
    path: '/register',
    element: <RegisterPage />,
  },
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/profile',
    element: <ProfilePage />,
  },
  {
    path: '/user/verify-email',
    element: <VerifyEmailPage />,
  },
  {
    path: '/forgot-password',
    element: <ForgotPasswordPage />,
  },
  {
    path: '/user/reset-password',
    element: <ResetPasswordPage />,
  },
  {
    path: '*',
    element: <h1>404 — Page not found</h1>,
  },
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
      </QueryClientProvider>
    </Provider>
  </StrictMode>
);
