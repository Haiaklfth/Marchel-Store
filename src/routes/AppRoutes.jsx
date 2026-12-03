import { BrowserRouter, Routes, Route } from "react-router-dom";

import ScrollToTop from "../components/layout/ScrollToTop";
import MainLayout from "../layouts/MainLayout";

import Home from "../pages/Home/Home";
import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";
import Product from "../pages/Product/Product";
import Cart from "../pages/Cart/Cart";
import Wishlist from "../pages/Wishlist/Wishlist";
import Profile from "../pages/Profile/Profile";
import ProductDetail from "../pages/ProductDetail/ProductDetail";
import Checkout from "../pages/Checkout/Checkout";
import OrderSuccess from "../pages/OrderSuccess/OrderSuccess";
import OrderHistory from "../pages/OrderHistory/OrderHistory";
import AdminPlaceholder from "../pages/Admin/AdminPlaceholder";
import AdminProducts from "../pages/Admin/AdminProducts";
import AdminOrders from "../pages/Admin/AdminOrders";
import AdminUsers from "../pages/Admin/AdminUsers";
import AdminCategories from "../pages/Admin/AdminCategories";
import AdminBankAccounts from "../pages/Admin/AdminBankAccounts";
import AdminLayout from "../layouts/AdminLayout";
import ProtectedRoute from "./ProtectedRoute";
import AdminRoute from "./AdminRoute";
import InformationPage, {
  BlogDetailPage,
  BlogPage,
} from "../pages/Information/InformationPage";

function AppRoutes() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        {/* Halaman customer menggunakan MainLayout */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/product" element={<Product />} />
          <Route
            path="/cart"
            element={
              <ProtectedRoute>
                <Cart />
              </ProtectedRoute>
            }
          />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route
            path="/checkout"
            element={
              <ProtectedRoute>
                <Checkout />
              </ProtectedRoute>
            }
          />
          <Route
            path="/order-success"
            element={<ProtectedRoute><OrderSuccess /></ProtectedRoute>}
          />
          <Route
            path="/order-success/:orderId"
            element={<ProtectedRoute><OrderSuccess /></ProtectedRoute>}
          />
          <Route
            path="/orders"
            element={
              <ProtectedRoute>
                <OrderHistory />
              </ProtectedRoute>
            }
          />
          <Route path="/about" element={<InformationPage pageKey="about" />} />
          <Route path="/careers" element={<InformationPage pageKey="careers" />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogDetailPage />} />
          <Route path="/partners" element={<InformationPage pageKey="partners" />} />
          <Route path="/help" element={<InformationPage pageKey="help" />} />
          <Route path="/how-to-shop" element={<InformationPage pageKey="shopping" />} />
          <Route path="/shipping" element={<InformationPage pageKey="shipping" />} />
          <Route path="/returns" element={<InformationPage pageKey="returns" />} />
          <Route path="/privacy" element={<InformationPage pageKey="privacy" />} />
          <Route path="/terms" element={<InformationPage pageKey="terms" />} />
          <Route path="/security" element={<InformationPage pageKey="security" />} />
          <Route path="/user-terms" element={<InformationPage pageKey="userTerms" />} />
        </Route>

        <Route
          path="/admin/*"
          element={
            <AdminRoute>
              <AdminLayout />
            </AdminRoute>
          }
        >
          <Route index element={<AdminPlaceholder />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="orders" element={<AdminOrders />} />
          <Route path="bank-accounts" element={<AdminBankAccounts />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="categories" element={<AdminCategories />} />
        </Route>

        {/* Halaman tanpa Navbar & Footer */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
