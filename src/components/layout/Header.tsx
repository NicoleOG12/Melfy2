import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingBag, User, Menu, X, Truck, LogOut, Settings } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useModal } from '../../context/ModalContext';
import { ConfirmModal } from '../ui/Modal';

const Header: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
    const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const { totalItems, toggleCart } = useCart();
    const { isLoggedIn, user, activeOrders, logout } = useAuth();
    const { modalCount } = useModal();
    const hasModal = modalCount > 0;
    const isCliente = isLoggedIn && (user?.role as string) === 'cliente';
    const isConfeiteira = isLoggedIn && (user?.role as string) === 'confeiteira';
    const isEntregador = isLoggedIn && (user?.role as string) === 'entregador';
    const canBuy = !isConfeiteira && !isEntregador;

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
    const toggleProfileMenu = () => setIsProfileMenuOpen(!isProfileMenuOpen);

    const dashboardLink = isConfeiteira ? '/vendedor' : isEntregador ? '/entregador' : '/';
    const profileLink = isConfeiteira ? '/vendedor/configuracoes' : isEntregador ? '/entregador/configuracoes' : '/perfil';

    const handleLogoutConfirm = () => {
        setIsLogoutModalOpen(false);
        logout();
        navigate('/');
    };

    const navLinks = [
        { label: 'Início', path: dashboardLink },
        ...(canBuy ? [{ label: 'Doces', path: '/doces' }] : []),
        ...(isConfeiteira ? [{ label: 'Meus Produtos', path: '/vendedor/produtos' }] : []),
        ...(isEntregador ? [{ label: 'Minhas Entregas', path: '/entregador/ativas' }] : []),
        { label: 'Sobre', path: '/sobre' },
    ];

    const linkBaseClass = "text-[#fef3c7] no-underline font-medium text-[0.875rem] uppercase tracking-wider py-2 relative transition-colors duration-200 hover:text-white after:content-[''] after:absolute after:w-0 after:h-[2px] after:bottom-0 after:left-1/2 after:bg-current after:transition-all after:duration-300 after:-translate-x-1/2 hover:after:w-full";
    const linkActiveClass = "text-white after:w-full";

    return (
        <header className={`bg-[#4A2014] text-[#fef3c7] fixed top-0 left-0 right-0 transition-all duration-300 ${hasModal ? 'z-[500] opacity-60 blur-sm pointer-events-none' : 'z-[1000]'}`}>
            <div className="max-w-[1200px] mx-auto px-5">
                <div className="flex items-center justify-between py-3">

                    <Link to={dashboardLink} className="flex items-center gap-2 no-underline transition-transform duration-300 hover:scale-105">
                        <img src="/assets/img/Logo/logo-melfy-dark.svg" alt="Melfy" className="h-[60px] w-auto" />
                    </Link>


                    <nav className="hidden lg:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={cn(linkBaseClass, location.pathname === link.path && linkActiveClass)}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>


                    <div className="flex items-center gap-4">

                        {/* Pedidos em andamento — apenas para clientes */}
                        {isCliente && (
                            <Link
                                to="/pedidos"
                                className="relative group p-2 text-[#fef3c7] hover:text-white rounded-lg hover:bg-[rgba(254,243,199,0.1)] transition-all duration-200 flex flex-col items-center justify-center gap-0.5"
                                aria-label="Meus pedidos"
                                title="Pedidos em andamento"
                            >
                                <Truck className="w-5 h-5" />
                                <span className="text-[10px] font-bold uppercase tracking-wider opacity-90 group-hover:opacity-100">Pedidos</span>
                                {/* Ponto pulsante — apenas quando houver pedido ativo */}
                                {activeOrders > 0 && (
                                    <span className="absolute top-1 right-2 flex h-2.5 w-2.5">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-mellow-yellow-300 opacity-75" />
                                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-mellow-yellow-400" />
                                    </span>
                                )}
                            </Link>
                        )}

                        {/* Carrinho */}
                        {canBuy && (
                            <button
                                onClick={toggleCart}
                                className="group text-[#fef3c7] p-2 bg-transparent border-none cursor-pointer rounded-lg transition-all duration-200 relative hover:text-white hover:bg-[rgba(254,243,199,0.1)] focus:outline-none flex flex-col items-center justify-center gap-0.5"
                                aria-label="Carrinho"
                            >
                                <ShoppingBag className="w-5 h-5 focus:outline-none" />
                                <span className="text-[10px] font-bold uppercase tracking-wider opacity-90 group-hover:opacity-100">Carrinho</span>
                                {totalItems > 0 && (
                                    <span className="absolute top-0 right-0 text-white text-[0.65rem] bg-sweet-pink rounded-full min-w-4 h-4 px-1 flex items-center justify-center font-bold animate-in zoom-in duration-300" id="cartCount">
                                        {totalItems}
                                    </span>
                                )}
                            </button>
                        )}


                        <div className="relative">
                            <button
                                onClick={toggleProfileMenu}
                                className="group p-2 text-[#fef3c7] hover:text-white rounded-lg hover:bg-[rgba(254,243,199,0.1)] transition-all duration-200 flex flex-col items-center justify-center gap-0.5 focus:outline-none"
                                aria-label="Opções de usuário"
                            >
                                {isLoggedIn && user?.pfp ? (
                                    <img
                                        src={user.pfp as string}
                                        alt={user.nome as string || 'Perfil'}
                                        className="w-5 h-5 rounded-full object-cover border border-mellow-yellow-300 transition-transform duration-200 group-hover:scale-105"
                                    />
                                ) : (
                                    <User className="w-5 h-5" />
                                )}
                                <span className="text-[10px] font-bold uppercase tracking-wider opacity-90 group-hover:opacity-100">
                                    {isLoggedIn ? 'Perfil' : 'Entrar'}
                                </span>
                            </button>


                            {isProfileMenuOpen && (
                                <>
                                    <div
                                        className="fixed inset-0 z-40"
                                        onClick={() => setIsProfileMenuOpen(false)}
                                    />
                                    <div className="absolute right-0 mt-3 w-56 bg-white rounded-2xl shadow-xl border border-cosy-brown-100 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200 origin-top-right">
                                        <div className="px-4 py-3 border-b border-mellow-yellow-50 mb-2 truncate">
                                            <p className="text-sm font-bold text-cosy-brown-800 font-delius truncate">
                                                Olá, {user?.nome?.split(' ')[0] || 'Usuário'}!
                                            </p>
                                            <p className="text-xs text-cosy-brown-400 capitalize truncate">
                                                Perfil: {user?.role || 'Cliente'}
                                            </p>
                                        </div>

                                        <Link
                                            to={profileLink}
                                            className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-cosy-brown-600 hover:text-cosy-brown-800 hover:bg-mellow-yellow-50 transition-colors duration-200"
                                            onClick={() => setIsProfileMenuOpen(false)}
                                        >
                                            <Settings className="w-4 h-4 text-mellow-yellow-500" />
                                            Meu perfil
                                        </Link>

                                        <button
                                            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-red-500 hover:text-red-700 hover:bg-red-50/50 transition-colors duration-200 text-left mt-1 border-t border-mellow-yellow-50/50"
                                            onClick={() => {
                                                setIsProfileMenuOpen(false);
                                                setIsLogoutModalOpen(true);
                                            }}
                                        >
                                            <LogOut className="w-4 h-4 text-red-400" />
                                            Sair da conta
                                        </button>
                                    </div>
                                </>
                            )}


                            {isProfileMenuOpen && !isLoggedIn && (
                                <>
                                    <div
                                        className="fixed inset-0 z-40"
                                        onClick={() => setIsProfileMenuOpen(false)}
                                    />
                                    <div className="absolute right-0 mt-3 w-56 bg-white rounded-2xl shadow-xl border border-cosy-brown-100 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200 origin-top-right">
                                        <div className="px-4 py-3 border-b border-mellow-yellow-50 mb-2 truncate">
                                            <p className="text-sm font-bold text-cosy-brown-800 font-delius truncate">
                                                Bem-vindo(a)!
                                            </p>
                                            <p className="text-xs text-cosy-brown-400 truncate">
                                                Faça login para continuar
                                            </p>
                                        </div>

                                        <Link
                                            to="/login"
                                            className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-cosy-brown-600 hover:text-cosy-brown-800 hover:bg-mellow-yellow-50 transition-colors duration-200"
                                            onClick={() => setIsProfileMenuOpen(false)}
                                        >
                                            <User className="w-4 h-4 text-mellow-yellow-500" />
                                            Entrar na conta
                                        </Link>

                                        <Link
                                            to="/cadastro"
                                            className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-cosy-brown-600 hover:text-cosy-brown-800 hover:bg-mellow-yellow-50 transition-colors duration-200"
                                            onClick={() => setIsProfileMenuOpen(false)}
                                        >
                                            <Settings className="w-4 h-4 text-mellow-yellow-500" />
                                            Criar conta
                                        </Link>
                                    </div>
                                </>
                            )}
                        </div>



                        <button
                            className="block lg:hidden bg-none border-none text-[#fef3c7] p-2 cursor-pointer transition-colors duration-200 hover:text-white focus:outline-none"
                            onClick={toggleMenu}
                            aria-label="Toggle menu"
                        >
                            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>


                <div className={cn(
                    "hidden border-t border-[#92400e] pt-4 overflow-hidden transition-all duration-300",
                    isMenuOpen && "block"
                )}>
                    <nav className="flex flex-col gap-2 pb-4">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={cn(
                                    "text-[#fef3c7] no-underline px-4 py-3 rounded-lg font-medium transition-all duration-200 border-b border-[rgba(146,64,14,0.5)] last:border-none hover:text-white hover:bg-[#92400e]",
                                    location.pathname === link.path && "text-white bg-[#92400e]"
                                )}
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>
                </div>
            </div>

            {/* Modal de Confirmação de Logout */}
            <ConfirmModal
                open={isLogoutModalOpen}
                onClose={() => setIsLogoutModalOpen(false)}
                onConfirm={handleLogoutConfirm}
                title="Sair da conta"
                message="Tem certeza de que deseja sair da sua conta? Você precisará fazer login novamente para acessar seus pedidos e dados."
                confirmLabel="Sim, sair"
                cancelLabel="Cancelar"
                variant="warning"
            />
        </header>
    );
};

export default Header;
