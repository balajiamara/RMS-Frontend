import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useContext } from "react";

import Login from "./pages/Login.jsx";
import Home from "./pages/Home.jsx";
import Register from "./pages/Register.jsx";
import ProtectedRoute from "./pages/ProtectedRoute.jsx";

import AuthProvider from "./context/AuthProvider.jsx";
import { AuthContext } from "./context/AuthContext";

import MenuPage from "./pages/Menu.jsx";
import AddDish from "./pages/AddDish.jsx";
import EditDish from "./pages/EditDish.jsx";
import EditUser from "./pages/EditUsers.jsx";
import ViewDish from "./pages/ViewDish.jsx";
import ManageUsers from "./pages/ManageUsers.jsx";
import CartPage from "./pages/Cart.jsx";
import Checkout from "./pages/Checkout.jsx";
import AskAI from "./pages/AskAI.jsx";
import OrderHistory from "./pages/OrderHistory.jsx";
import ReserveTable from "./pages/ReserveTable.jsx";
import AdminAnalytics from "./pages/AdminAnalytics.jsx";

import NavbarPublic from "./components/NavbarPublic";
import NavbarPrivate from "./components/NavbarPrivate";
import LandingPage from "./pages/LandingPage";

function AppContent() {
  const { user } = useContext(AuthContext);

  return (
    <BrowserRouter>

      {/* 🔥 NAVBAR SWITCH */}
      {user ? <NavbarPrivate /> : <NavbarPublic />}

      <Routes>

        {/* public landing page */}
        <Route path="/" element={<LandingPage />} />

        {/* public routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* optional aliases so backend-like paths work in frontend */}
        <Route path="/login_user" element={<Login />} />
        <Route path="/register_user" element={<Register />} />

        {/* protected */}
        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />

        <Route
          path="/menu"
          element={
            <ProtectedRoute>
              <MenuPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/add_item"
          element={
            <ProtectedRoute>
              <AddDish />
            </ProtectedRoute>
          }
        />

        <Route
          path="/modify_item/:id"
          element={
            <ProtectedRoute>
              <EditDish />
            </ProtectedRoute>
          }
        />

        <Route
          path="/view_item/:id"
          element={
            <ProtectedRoute>
              <ViewDish />
            </ProtectedRoute>
          }
        />

        <Route
          path="/manage_users"
          element={
            <ProtectedRoute>
              <ManageUsers />
            </ProtectedRoute>
          }
        />

        <Route
          path="/editusers/:id"
          element={
            <ProtectedRoute>
              <EditUser />
            </ProtectedRoute>
          }
        />

        <Route
          path="/cart"
          element={
            <ProtectedRoute>
              <CartPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/checkout"
          element={
            <ProtectedRoute>
              <Checkout />
            </ProtectedRoute>
          }
        />

        <Route
          path="/ask-ai"
          element={
            <ProtectedRoute>
              <AskAI />
            </ProtectedRoute>
          }
        />

        <Route
          path="/orders"
          element={
            <ProtectedRoute>
              <OrderHistory />
            </ProtectedRoute>
          }
        />

        <Route
          path="/reserve-table"
          element={
            <ProtectedRoute>
              <ReserveTable />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin-analytics"
          element={
            <ProtectedRoute>
              <AdminAnalytics />
            </ProtectedRoute>
          }
        />

        {/* fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </BrowserRouter>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
