import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, useNavigate, useLocation, useParams } from 'react-router-dom';
import './style.css';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import LoginPage from './LoginPage';
import OrderSuccessPage from './pages/OrderSuccessPage';
import KhaltiPaymentPage from './pages/KhaltiPaymentPage';
import { products } from './data/products';

const App: React.FC = () => {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
};

const AppRoutes: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Helper to determine active page for Layout
  const getCurrentPage = () => {
    const path = location.pathname;
    if (path === '/') return 'home';
    if (path.startsWith('/product')) return 'product';
    if (path === '/cart') return 'cart';
    if (path === '/checkout') return 'checkout';
    return 'home';
  };

  return (
    <Routes>
      <Route path="/login" element={<LoginPage onBack={() => navigate('/')} />} />
      <Route path="/payment/khalti" element={<KhaltiPaymentPage />} />
      <Route path="/order-success" element={<OrderSuccessPage onContinueShopping={() => navigate('/')} />} />

      <Route path="*" element={
        <Layout onNavigate={(page) => navigate(page === 'home' ? '/' : `/${page}`)} currentPage={getCurrentPage()}>
          <Routes>
            <Route path="/" element={<HomePage onProductClick={(p) => navigate(`/product/${p.id}`)} />} />
            <Route path="/product/:id" element={<ProductWrapper />} />
            <Route path="/cart" element={<CartPage onCheckout={() => navigate('/checkout')} />} />
            <Route path="/checkout" element={<CheckoutPage onBack={() => navigate('/cart')} onPlaceOrder={() => { }} />} />
          </Routes>
        </Layout>
      } />
    </Routes>
  );
};

// Wrapper to get product ID from URL
const ProductWrapper: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product = products.find(p => p.id === id);

  if (!product) {
    return <div>Product not found</div>;
  }

  return <ProductDetailPage product={product} onBack={() => navigate('/')} />;
};

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
