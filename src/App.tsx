import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import { ModalProvider } from './context/ModalContext';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import RoleGuard from './components/auth/RoleGuard';

const Home = lazy(() => import('./pages/Home'));
const Doces = lazy(() => import('./pages/Doces'));
const Auth = lazy(() => import('./pages/Auth'));
const Pedidos = lazy(() => import('./pages/Pedidos'));
const Checkout = lazy(() => import('./pages/Checkout'));
const Sobre = lazy(() => import('./pages/Sobre'));


const LayoutWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const hideLayout = ['/login', '/cadastro'].includes(location.pathname);

  return (
    <div className="flex flex-col min-h-screen">
      {!hideLayout && <Header />}
      <main className="flex-1 pt-24 lg:pt-28">
        {children}
      </main>
      {!hideLayout && <Footer />}
      {!hideLayout && <CartDrawer />}
    </div>
  );
};

function App() {
  return (
    <ModalProvider>
      <AuthProvider>
        <CartProvider>
          <Router>
            <LayoutWrapper>
              <Suspense fallback={
                <div className="flex items-center justify-center min-h-[60vh]">
                  <div className="w-12 h-12 border-4 border-[#FFD166] border-t-[#FFB6C1] rounded-full animate-spin"></div>
                </div>
              }>
                <Routes>
                  <Route path="/" element={<RoleGuard><Home /></RoleGuard>} />
                  <Route path="/doces" element={<RoleGuard><Doces /></RoleGuard>} />
                  <Route path="/login" element={<Auth />} />
                  <Route path="/cadastro" element={<Auth />} />
                  
                  {/* Protected Routes */}
                  <Route element={<ProtectedRoute allowedRoles={['cliente']} />}>
                    <Route path="/pedidos" element={<Pedidos />} />
                    <Route path="/checkout" element={<Checkout />} />
                  </Route>

                  <Route path="/sobre" element={<Sobre />} />

                  {/* Fallback */}
                  <Route path="*" element={<Home />} />
                </Routes>
              </Suspense>
            </LayoutWrapper>
          </Router>
        </CartProvider>
      </AuthProvider>
    </ModalProvider>
  );
}

export default App;
