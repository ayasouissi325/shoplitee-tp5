import { createBrowserRouter } from "react-router-dom";
import Layout from "./components/layout/Layout";
import ProtectedRoute from "./features/auth/ProtectedRoute";
import AdminRoute from "./features/auth/AdminRoute";

import HomePage from "./pages/HomePage";
import CatalogPage from "./pages/CatalogPage";
import ProductPage from "./pages/ProductPage";
import CartPage from "./pages/CartPage";
import FavoritesPage from "./pages/FavoritesPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import CheckoutPage from "./pages/CheckoutPage";
import OrderConfirmationPage from "./pages/OrderConfirmationPage";
import AccountPage from "./pages/AccountPage";
import OrdersPage from "./pages/OrdersPage";
import AdminDashboardPage from "./pages/admin/AdminDashboardPage";
import AdminProductsPage from "./pages/admin/AdminProductsPage";
import AdminProductFormPage from "./pages/admin/AdminProductFormPage";
import AdminOrdersPage from "./pages/admin/AdminOrdersPage";
import DevUiPage from "./pages/DevUiPage";
import NotFoundPage from "./pages/NotFoundPage";

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/produits", element: <CatalogPage /> },
      { path: "/produits/:id", element: <ProductPage /> },
      { path: "/panier", element: <CartPage /> },
      { path: "/favoris", element: <FavoritesPage /> },
      { path: "/connexion", element: <LoginPage /> },
      { path: "/inscription", element: <RegisterPage /> },
      { path: "/dev/ui", element: <DevUiPage /> },

      {
        element: <ProtectedRoute />,
        children: [
          { path: "/commande", element: <CheckoutPage /> },
          {
            path: "/commande/confirmation/:id",
            element: <OrderConfirmationPage />,
          },
          { path: "/compte", element: <AccountPage /> },
          { path: "/compte/commandes", element: <OrdersPage /> },
        ],
      },

      {
        element: <AdminRoute />,
        children: [
          { path: "/admin", element: <AdminDashboardPage /> },
          { path: "/admin/produits", element: <AdminProductsPage /> },
          { path: "/admin/produits/nouveau", element: <AdminProductFormPage /> },
          { path: "/admin/produits/:id", element: <AdminProductFormPage /> },
          { path: "/admin/commandes", element: <AdminOrdersPage /> },
        ],
      },

      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);
