import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import Header from './components/header/Header';
import Footer from './components/footer/Footer';
import Home from './pages/Home';
import CategoryPage from './pages/CategoryPage';
import ProductDetailPage from './pages/ProductDetailPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import CustomerServicePage from './pages/CustomerServicePage';
import OrdersPage from './pages/OrdersPage';
import AdminPage from './pages/AdminPage';

// Importar utilidades de interfaz globales
import ToastContainer from './components/ToastContainer';

// Componente Wrapper para condicionalidad del Header
const HeaderWrapper = () => {
  const location = useLocation();
  const isAuthRoute = location.pathname === '/login' || location.pathname === '/register';
  return isAuthRoute ? null : <Header />;
};

function App() {
  return (
    <StoreProvider>
      <Router>
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          {/* Cabecera superior condicional (oculta en rutas de acceso) */}
          <HeaderWrapper />
          
          {/* Contenido principal de la ruta activa */}
          <div style={{ flex: '1 0 auto' }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/category/:id" element={<CategoryPage />} />
              <Route path="/product/:id" element={<ProductDetailPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/servicio-cliente" element={<CustomerServicePage />} />
              <Route path="/orders" element={<OrdersPage />} />
              <Route path="/admin" element={<AdminPage />} />
            </Routes>
          </div>
          
          {/* Pie de página persistente */}
          <Footer />

          {/* Componente flotante de notificaciones */}
          <ToastContainer />
        </div>
      </Router>
    </StoreProvider>
  );
}

export default App;
