import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './index.css';

// Import your page components
import LoginPage from './components/LoginPage';
import DashboardPage from './components/DashboardPage';
import BoardDetailPage from './pages/BoardDetailPage';
import ProtectedRoute from './components/ProtectedRouter'; // Import the bouncer
import { AuthProvider } from './context/AuthContext';
import AppLayout from './components/AppLayout';
import Navbar from './components/Navbar';

// Define your new route structure
const router = createBrowserRouter([
  {
    path: "/login", // The public login page
    element: <LoginPage />,
  },
  {
    path: "/", // The parent route for all protected pages
    element: <ProtectedRoute />,
    children: [
      {
        path: "dashboard", // The child protected page
        element: <DashboardPage />,
      },
      {
        path: "board/:id",
        element: <BoardDetailPage />,
      },
      // We can add more protected routes here later (e.g., /profile)
    ],
  },
]);

// Render the RouterProvider as before
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>,
);