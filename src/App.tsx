import React from 'react';
import { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Link } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import CartDrawer from './components/layout/CartDrawer';
import RoleGuard from './components/auth/RoleGuard';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import { ModalProvider } from './context/ModalContext';

const Home = lazy(() => import('./pages/Home'));
const Doces = lazy(() => import('./pages/Doces'));
const Sobre = lazy(() => import('./pages/Sobre'));
const ProductDetail = lazy(() => import('./pages/ProductDetail'));
const BakerDetail = lazy(() => import('./pages/BakerDetail'));
const Auth = lazy(() => import('./pages/Auth'));
const Pedidos = lazy(() => import('./pages/Pedidos'));
const Checkout = lazy(() => import('./pages/Checkout'));
const ClientLayout = lazy(() => import('./pages/cliente/ClientLayout'));
const ProfileVisaoGeral = lazy(() => import('./pages/cliente/VisaoGeral'));
const MeusDados = lazy(() => import('./pages/cliente/MeusDados'));
const Enderecos = lazy(() => import('./pages/cliente/Enderecos'));
const Pagamentos = lazy(() => import('./pages/cliente/Pagamentos'));
const AcompanharPedido = lazy(() => import('./pages/cliente/AcompanharPedido'));

// Páginas do Vendedor (Confeiteira)
const BakerLayoutConfig = lazy(() => import('./pages/vendedor/BakerLayout'));
const VisaoGeral = lazy(() => import('./pages/vendedor/VisaoGeral'));
const MeusProdutos = lazy(() => import('./pages/vendedor/MeusProdutos'));
const PedidosRecebidos = lazy(() => import('./pages/vendedor/PedidosRecebidos'));
const ConfiguracoesLoja = lazy(() => import('./pages/vendedor/ConfiguracoesLoja'));

// Páginas do Entregador
const DriverLayout = lazy(() => import('./pages/entregador/DriverLayout'));
const EntregasDisponiveis = lazy(() => import('./pages/entregador/EntregasDisponiveis'));
const EntregasAtivas = lazy(() => import('./pages/entregador/EntregasAtivas'));
const HistoricoEntregas = lazy(() => import('./pages/entregador/HistoricoEntregas'));
const ConfiguracoesDriver = lazy(() => import('./pages/entregador/ConfiguracoesDriver'));

import { Home as HomeIcon, ChevronRight } from 'lucide-react';

// Mapeamento de rótulos das rotas
const ROUTE_LABELS: Record<string, string> = {
  '/doces': 'Doces',
  '/sobre': 'Sobre',
  '/pedidos': 'Meus Pedidos',
  '/checkout': 'Checkout',
  '/perfil': 'Meus Dados',
  '/perfil/enderecos': 'Endereços',
  '/perfil/pagamentos': 'Formas de Pagamento',
  '/produto': 'Produto',
  '/confeitaria': 'Confeitaria',
};

const HIDDEN_PATHS = ['/', '/login', '/cadastro'];

const GlobalBreadcrumb: React.FC = () => {
  const location = useLocation();
  const { pathname } = location;

  const isHiddenPath = HIDDEN_PATHS.includes(pathname) ||
    pathname.startsWith('/vendedor') ||
    pathname.startsWith('/entregador');

  if (isHiddenPath) return null;

  // Constrói a lista de crumbs a partir dos segmentos do caminho
  const segments = pathname.split('/').filter(Boolean);
  const crumbs: { label: string; href?: string }[] = [];

  segments.forEach((_, i) => {
    const path = '/' + segments.slice(0, i + 1).join('/');
    const label = ROUTE_LABELS[path] ?? segments[i]; // fallback to raw segment
    const isLast = i === segments.length - 1;
    crumbs.push({ label, href: isLast ? undefined : path });
  });

  return (
    <div className="fixed top-[84px] left-0 right-0 z-[900] bg-mellow-yellow-300/95 backdrop-blur-sm border-b border-mellow-yellow-500/30 shadow-sm">
      <nav className="container mx-auto px-6 h-10 flex items-center gap-2 text-sm" aria-label="Breadcrumb">
        <Link to="/" className="text-cosy-brown-600 hover:text-cosy-brown-900 transition-colors flex items-center" aria-label="Início">
          <HomeIcon className="w-4 h-4" />
        </Link>
        {crumbs.map((c, i) => (
          <React.Fragment key={i}>
            <ChevronRight className="w-4 h-4 text-cosy-brown-400 shrink-0" aria-hidden />
            {c.href ? (
              <Link to={c.href} className="font-bold text-cosy-brown-600 hover:text-cosy-brown-900 transition-colors truncate max-w-[200px]">{c.label}</Link>
            ) : (
              <span className="font-black text-cosy-brown-800 truncate max-w-[200px]" aria-current="page">{c.label}</span>
            )}
          </React.Fragment>
        ))}
      </nav>
    </div>
  );
};

const LayoutWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const isDashboard = location.pathname.startsWith('/vendedor') || location.pathname.startsWith('/entregador');
  const hideLayout = ['/login', '/cadastro'].includes(location.pathname) || isDashboard;
  const hideBreadcrumb = ['/', '/login', '/cadastro'].includes(location.pathname) || isDashboard;

  const paddingTopClass = hideLayout ? (isDashboard ? 'pt-0' : '') : hideBreadcrumb ? 'pt-[84px]' : 'pt-[124px]';

  return (
    <div className="flex flex-col min-h-screen">
      {!hideLayout && <Header />}
      {!hideLayout && <GlobalBreadcrumb />}
      <main className={`flex-1 ${paddingTopClass}`}>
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
                  <div className="w-12 h-12 border-4 border-mellow-yellow-400 border-t-sweet-pink rounded-full animate-spin"></div>
                </div>
              }>
                <Routes>
                  <Route path="/" element={<RoleGuard><Home /></RoleGuard>} />
                  <Route path="/doces" element={<RoleGuard><Doces /></RoleGuard>} />
                  <Route path="/sobre" element={<RoleGuard><Sobre /></RoleGuard>} />
                  <Route path="/produto/:id" element={<RoleGuard><ProductDetail /></RoleGuard>} />
                  <Route path="/confeitaria/:id" element={<RoleGuard><BakerDetail /></RoleGuard>} />
                  <Route path="/login" element={<Auth />} />
                  <Route path="/cadastro" element={<Auth />} />
                  <Route path="/pedidos" element={<RoleGuard allowedRoles={['cliente']}><Pedidos /></RoleGuard>} />
                  <Route path="/checkout" element={<RoleGuard allowedRoles={['cliente']}><Checkout /></RoleGuard>} />
                  {/* Perfil do cliente */}
                  <Route path="/perfil" element={<RoleGuard allowedRoles={['cliente']}><ClientLayout /></RoleGuard>}>
                    <Route index element={<ProfileVisaoGeral />} />
                    <Route path="dados" element={<MeusDados />} />
                    <Route path="enderecos" element={<Enderecos />} />
                    <Route path="pagamentos" element={<Pagamentos />} />
                    <Route path="pedido/:id" element={<AcompanharPedido />} />
                  </Route>

                  {/* Painel da Confeiteira */}
                  <Route path="/vendedor" element={<BakerLayoutConfig />}>
                    <Route index element={<VisaoGeral />} />
                    <Route path="produtos" element={<MeusProdutos />} />
                    <Route path="pedidos" element={<PedidosRecebidos />} />
                    <Route path="configuracoes" element={<ConfiguracoesLoja />} />
                  </Route>

                  {/* Painel do Entregador */}
                  <Route path="/entregador" element={<DriverLayout />}>
                    <Route index element={<EntregasDisponiveis />} />
                    <Route path="ativas" element={<EntregasAtivas />} />
                    <Route path="historico" element={<HistoricoEntregas />} />
                    <Route path="configuracoes" element={<ConfiguracoesDriver />} />
                  </Route>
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
