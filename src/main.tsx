import ReactDOM from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import './index.css'
import App from './App'
import Home from './pages/home';
import SignUp from './pages/AuthPages/SignUp';
import BillsToPay from "./pages/billsToPay";
import Expenses from "./pages/expenses";
import { ErrorBoundary } from "./pages/errorPage";
import ProfilePage from "./pages/profilePage";
import Dashboard from "./pages/dashboard";
import { seedLocalStorage } from "./api/mockDB";

seedLocalStorage(); // <-- CHAME A FUNÇÃO AQUI

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
    errorElement: <ErrorBoundary />,
  },
  {
    path: "/login",
    element: <App />,
  },
  {
    path: "/signup",
    element: <SignUp />,
  },
  {
    path: "/dashboard",
    element: <Dashboard />,
  },
  {
    path: "/bills",
    element: <BillsToPay />,
  },
  {
    path: "/expenses",
    element: <Expenses />,
  },
  {
    path: "/profile",
    element: <ProfilePage />,
  },
]);

const root = document.getElementById("root");

ReactDOM.createRoot(root!).render(
  <RouterProvider router={router} />,
);