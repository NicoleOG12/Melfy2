import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import MiniFooter from './components/layout/MiniFooter';
import CartDrawer from './components/features/CartDrawer';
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

// Profile Pages
const ProfileLayout = lazy(() => import('./components/features/perfil/ProfileLayout'));
const MeusDados = lazy(() => import('./pages/perfil/MeusDados'));
const Enderecos = lazy(() => import('./pages/perfil/Enderecos'));
const Pagamentos = lazy(() => import('./pages/perfil/Pagamentos'));
const RastreioPedido = lazy(() => import('./pages/perfil/RastreioPedido'));

const LayoutWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const isProfileRoute = location.pathname.startsWith('/perfil') || location.pathname.startsWith('/pedidos') || location.pathname.startsWith('/rastreio');
  const hideLayout = ['/login', '/cadastro', '/checkout'].includes(location.pathname);

  return (
    <div className="flex flex-col min-h-screen bg-[#FFF9E6]">
      {!hideLayout && <Header />}
      <main className={`flex-1 ${
        ['/login', '/cadastro'].includes(location.pathname) 
          ? 'h-screen overflow-hidden' 
          : hideLayout ? '' : 'pt-[84px]'
      }`}>
        {children}
      </main>
      {!hideLayout && (isProfileRoute ? <MiniFooter /> : <Footer />)}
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
                    
                    {/* Perfil Routes */}
                    <Route path="/perfil" element={<ProfileLayout />}>
                      <Route index element={<Navigate to="/perfil/dados" replace />} />
                      <Route path="dados" element={<MeusDados />} />
                      <Route path="enderecos" element={<Enderecos />} />
                      <Route path="pagamentos" element={<Pagamentos />} />
                    </Route>
                    <Route path="/rastreio/:id" element={<RastreioPedido />} />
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
