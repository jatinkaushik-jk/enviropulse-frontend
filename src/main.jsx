import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import '@mantine/core/styles.css';
import { MantineProvider } from '@mantine/core';
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import AccountPage from './components/account/AccountPage.jsx';
import SignUpPage from './components/forms/SignUpPage.jsx';
import LoginPage from './components/forms/LoginPage.jsx';
import ContributionPage from './components/contributions/ContributionPage.jsx';
import TasksPage from './components/tasks/TasksPage.jsx';
import ErrorPage from './components/ErrorPage.jsx';
import { WeatherProvider } from './components/context/WeatherContext.jsx';
import { LocationProvider } from './components/context/LocationContext.jsx';
import { UserProvider } from './components/context/UserContext.jsx';
import ProtectedRoutes from './components/ProtectedRoutes.js';

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/user-account",
    element: <ProtectedRoutes><AccountPage /></ProtectedRoutes>,
  },
  {
    path: "/sign-up",
    element: <ProtectedRoutes><SignUpPage /></ProtectedRoutes>,
  },
  {
    path: "/login",
    element: <ProtectedRoutes><LoginPage /></ProtectedRoutes>,
  },
  {
    path: "/user-contribution",
    element: <ProtectedRoutes><ContributionPage /></ProtectedRoutes>,
  },
  {
    path: "/user-tasks",
    element: <ProtectedRoutes><TasksPage /></ProtectedRoutes>,
  },
  {
    path: "*",
    element: <ErrorPage />,
  },
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <UserProvider>
      <MantineProvider>
        <LocationProvider>
          <WeatherProvider>
            <RouterProvider router={router} />
          </WeatherProvider>
        </LocationProvider>
      </MantineProvider>
    </UserProvider>
  </React.StrictMode>,
)
