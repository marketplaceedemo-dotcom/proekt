import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./i18n";
import "./App.css";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import Layout      from "./components/Layout";
import HomePage    from "./pages/HomePage";
import CatalogPage from "./pages/CatalogPage";
import ProductPage from "./pages/ProductPage";
import CartPage    from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import SavedPage   from "./pages/SavedPage";
import ProfilePage from "./pages/ProfilePage";
import AuthPage    from "./pages/AuthPage";
import AdminPage   from "./pages/AdminPage";
import OrderSuccess from "./pages/OrderSuccess";
import MyOrdersPage from "./pages/MyOrdersPage";

function Private({children}){
  const {user, loading} = useAuth();
  if (loading) return <div style={{padding:60,textAlign:"center",color:"var(--gray4)"}}>...</div>;
  return user ? children : <Navigate to="/auth" replace/>;
}
function Admin({children}){
  const {user, isAdmin, loading} = useAuth();
  if (loading) return <div style={{padding:60,textAlign:"center",color:"var(--gray4)"}}>...</div>;
  if(!user) return <Navigate to="/auth" replace/>;
  if(!isAdmin) return <Navigate to="/" replace/>;
  return children;
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <Routes>
            <Route path="/" element={<Layout/>}>
              <Route index element={<HomePage/>}/>
              <Route path="catalog" element={<CatalogPage/>}/>
              <Route path="catalog/:cat" element={<CatalogPage/>}/>
              <Route path="product/:id" element={<ProductPage/>}/>
              <Route path="cart"    element={<CartPage/>}/>
              <Route path="saved"   element={<SavedPage/>}/>
              <Route path="profile" element={<Private><ProfilePage/></Private>}/>
              <Route path="checkout" element={<Private><CheckoutPage/></Private>}/>
              <Route path="order-success" element={<Private><OrderSuccess/></Private>}/>
              <Route path="my-orders"    element={<Private><MyOrdersPage/></Private>}/>
            </Route>
            <Route path="/auth"  element={<AuthPage/>}/>
            <Route path="/admin" element={<Admin><AdminPage/></Admin>}/>
          </Routes>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
