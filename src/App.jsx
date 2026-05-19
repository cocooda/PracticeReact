import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./components/Login";
import Dashboard from "./components/Dashboard";

import ProductsPage from "./pages/ProductsPage";
import CategoriesPage from "./pages/CategoriesPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import AddProductPage from "./pages/AddProductPage";
import EditProductPage from "./pages/EditProductPage";

import "./App.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");

  const handleLoginSuccess = (username) => {
    setUsername(username);
    setIsLoggedIn(true);
  };

  return (
    //Route handle pages
    <Routes>
      <Route
        path="/"
        element={
          <Login onLoginSuccess={handleLoginSuccess} />
        }
      />

      <Route
        path="/dashboard"
        element={
          isLoggedIn ? (
            <Dashboard username={username} />
          ) : (
            <Navigate to="/" /> //redirect user if havent login
          )
        }
      />

      <Route
        path="/products"
        element={
          isLoggedIn ? (
            <ProductsPage />
          ) : (
            <Navigate to="/" />
          )
        }
      />

      <Route
      path="/products/:id"
      element={
        isLoggedIn ? (
          <ProductDetailPage />
        ) : (
          <Navigate to="/" />
        )
      }
    />

      <Route
        path="/categories"
        element={
          isLoggedIn ? (
            <CategoriesPage />
          ) : (
            <Navigate to="/" />
          )
        }
      />

      <Route
        path="/products/add"
        element={
          isLoggedIn ? (
            <AddProductPage />
          ) : (
            <Navigate to="/" />
          )
        }
      />

      <Route
        path="/products/edit/:id"
        element={
          isLoggedIn ? (
            <EditProductPage />
          ) : (
            <Navigate to="/" />
          )
        }
      />
    </Routes>
  );
}

export default App;