// src/routes.jsx
import React from 'react';
import AppLayout from './components/AppLayout.jsx';
import PrivateRoute from './features/auth/PrivateRoute.jsx';
import LoginPage from './features/auth/LoginPage.jsx';
import RegisterPage from './features/auth/RegisterPage.jsx';
import ContactsPage from './features/contacts/ContactsPage.jsx';
import CompaniesPage from './features/companies/CompaniesPage.jsx';
import ProfilePage from './features/profile/ProfilePage.jsx';

const Dashboard = () => <div>Dashboard Home</div>;

const routes = [
  {
    path: '/',
    element: <LoginPage />,
  },
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/register',
    element: <RegisterPage />,
  },
  {
    path: '/dashboard',
    element: (
      <PrivateRoute>
        <AppLayout>
          <Dashboard />
        </AppLayout>
      </PrivateRoute>
    ),
  },
  {
    path: '/contacts',
    element: (
      <PrivateRoute>
        <AppLayout>
          <ContactsPage />
        </AppLayout>
      </PrivateRoute>
    ),
  },
  {
    path: '/companies',
    element: (
      <PrivateRoute>
        <AppLayout>
          <CompaniesPage />
        </AppLayout>
      </PrivateRoute>
    ),
  },
  {
    path: '/profile',
    element: (
      <PrivateRoute>
        <AppLayout>
          <ProfilePage />
        </AppLayout>
      </PrivateRoute>
    ),
  },
];

export default routes;
