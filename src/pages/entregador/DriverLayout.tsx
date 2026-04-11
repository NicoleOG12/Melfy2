import React, { useState, useEffect } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { PackageSearch, History, Settings, LogOut, Menu, X, Navigation, ChevronRight, Sparkles, MapPin, Heart } from 'lucide-react';
import { cn } from '../../lib/utils';


const NAV_ITEMS = [
    { label: 'Novas Entregas', path: '/entregador', icon: PackageSearch },
    { label: 'Entregas Ativas', path: '/entregador/ativas', icon: Navigation },
    { label: 'Histórico', path: '/entregador/historico', icon: History },
    { label: 'Configurações', path: '/entregador/configuracoes', icon: Settings },
];

const DriverLayout: React.FC = () => {
    const { user, logout, isLoggedIn } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);


    useEffect(() => {
        if (!isLoggedIn || user?.role !== 'entregador') {
            navigate('/');
        }
    }, [isLoggedIn, user, navigate]);

    if (!isLoggedIn || user?.role !== 'entregador') return null;

    const driverName = String(user?.nome || 'Entregador');
    const pfp = (user?.pfp as string) || `https://ui-avatars.com/api/?name=${encodeURIComponent(driverName)}&background=8B5A2B&color=fff`;

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const renderSidebarContent = () => (
        <div className="flex flex-col h-full bg-[#4A2014] text-[#fef3c7] rounded-r-[3.5rem] shadow-2xl border-r border-[#5c2a1a] overflow-hidden relative group/sidebar">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-mellow-yellow-400/30 to-transparent animate-pulse" />


            <div className="p-10 shrink-0 flex flex-col items-center gap-4 border-b border-[#5c2a1a] relative overflow-hidden group">
                <div className="absolute -top-6 -right-6 w-20 h-20 bg-mellow-yellow-400/5 rounded-full blur-3xl group-hover:bg-mellow-yellow-400/15 transition-all duration-1000" />
                <Link to="/entregador" className="relative flex flex-col items-center gap-2 group outline-none no-underline transition-all duration-500 hover:scale-110 active:scale-95">
                    <img src="/assets/img/Logo/logo-melfy-dark.svg" alt="Melfy" className="h-12 brightness-200 drop-shadow-2xl" />
                    <div className="flex items-center gap-2">
                        <Sparkles className="w-3 h-3 text-mellow-yellow-400 animate-bounce" />
                        <span className="font-delius font-black text-[10px] tracking-[0.4em] uppercase text-mellow-yellow-300 mt-1">Elite Driver</span>
                        <Sparkles className="w-3 h-3 text-mellow-yellow-400 animate-bounce delay-100" />
                    </div>
                </Link>
                {/* Mobile Close Button - repositioned for centering */}
                <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="md:hidden absolute top-4 right-4 p-2 text-mellow-yellow-200 hover:text-white hover:bg-white/5 rounded-xl transition-colors outline-none"
                    aria-label="Close menu"
                >
                    <X className="w-5 h-5" />
                </button>
            </div>


            <Link
                to="/entregador/configuracoes"
                className="mx-4 mt-8 bg-[#3a1a10]/40 p-5 rounded-[2.5rem] border border-[#5c2a1a]/50 flex items-center gap-4 transition-all duration-500 hover:bg-[#3a1a10]/60 hover:border-mellow-yellow-400/20 group/card no-underline block shrink-0"
            >
                <div className="relative">
                    <img
                        src={pfp}
                        alt={driverName}
                        className="w-14 h-14 rounded-full border-2 border-mellow-yellow-400/30 shadow-xl object-cover transition-all duration-500 group-hover/card:rotate-12 group-hover/card:scale-105"
                    />
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-mellow-yellow-400 border-2 border-[#4A2014] rounded-full shadow-md flex items-center justify-center">
                        <Heart className="w-2.5 h-2.5 text-[#4A2014] fill-[#4A2014]" />
                    </div>
                </div>
                <div className="flex flex-col overflow-hidden">
                    <span className="font-delius font-black text-white text-sm truncate group-hover/card:text-mellow-yellow-100 transition-colors uppercase tracking-tight">{driverName}</span>
                    <span className="text-[10px] font-black font-delius text-mellow-yellow-300/60 capitalize flex items-center gap-1.5 mt-1 group-hover/card:translate-x-1 transition-transform">
                        <MapPin className="w-3 h-3 text-mellow-yellow-400 animate-bounce" />
                        Ver Perfil
                    </span>
                </div>
            </Link>


            <nav className="flex-1 py-12 px-5 flex flex-col gap-3 overflow-y-auto custom-scrollbar">
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-mellow-yellow-400/20 ml-5 mb-4">Central de Rotas</span>

                {NAV_ITEMS.map((item) => {
                    const isActive = location.pathname === item.path;
                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className={cn(
                                "flex items-center gap-4 px-6 py-4 rounded-[2rem] text-[13px] font-black transition-all duration-500 group outline-none relative",
                                isActive
                                    ? "bg-mellow-yellow-400 text-[#4A2014] shadow-2xl shadow-black/40 translate-x-2"
                                    : "text-mellow-yellow-100/60 hover:text-white hover:bg-white/5 hover:translate-x-1 focus-visible:bg-white/5"
                            )}
                        >
                            <item.icon className={cn(
                                "w-5 h-5 transition-all duration-500",
                                isActive ? "scale-125 rotate-6" : "group-hover:scale-120 group-hover:-rotate-6 opacity-70 group-hover:opacity-100"
                            )} />
                            <span className="font-delius">{item.label}</span>
                            {isActive && (
                                <ChevronRight className="ml-auto w-4 h-4 opacity-50" />
                            )}
                        </Link>
                    );
                })}
            </nav>


            <div className="p-8 shrink-0 mt-auto">
                <button
                    onClick={handleLogout}
                    className="w-full flex items-center justify-between px-6 py-4 rounded-[2rem] text-[13px] font-black text-pink-300 hover:text-pink-100 hover:bg-pink-500/10 transition-all duration-500 group border border-pink-500/20 outline-none"
                >
                    <span className="flex items-center gap-3 font-delius">
                        <LogOut className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                        Deslogar
                    </span>
                    <ChevronRight className="w-4 h-4 opacity-30" />
                </button>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-mellow-yellow-50/30 overflow-x-hidden">

            <aside className="hidden md:block fixed left-0 top-0 h-screen w-64 z-40">
                {renderSidebarContent()}
            </aside>


            {isMobileMenuOpen && (
                <div className="md:hidden fixed inset-0 z-50 flex">
                    {/* Dark Backdrop */}
                    <div
                        className="absolute inset-0 bg-[#4A2014]/40 backdrop-blur-sm transition-opacity animate-in fade-in duration-500"
                        onClick={() => setIsMobileMenuOpen(false)}
                    />
                    {/* Sidebar sliding in */}
                    <aside className="relative w-72 h-full shadow-2xl animate-in slide-in-from-left duration-500 ease-out overflow-hidden rounded-r-[3.5rem]">
                        {renderSidebarContent()}
                    </aside>
                </div>
            )}


            <main className="flex-1 md:ml-64 h-full relative pt-16 md:pt-0 scroll-smooth min-h-screen">

                <header className="md:hidden fixed top-0 left-0 right-0 h-20 bg-[#4A2014] border-b border-[#5c2a1a] z-30 flex items-center justify-between px-6 shadow-xl rounded-b-[2.5rem]">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setIsMobileMenuOpen(true)}
                            className="p-2.5 -ml-2 text-mellow-yellow-200 hover:text-white hover:bg-white/10 rounded-2xl transition-colors outline-none"
                        >
                            <Menu className="w-6 h-6" />
                        </button>
                        <img src="/assets/img/Logo/logo-melfy-dark.svg" alt="Melfy" className="h-8 brightness-200 drop-shadow-md" />
                    </div>
                    {/* Small avatar top right on mobile */}
                    <div className="relative group active:scale-95 transition-transform">
                        <img src={pfp} alt="Avatar" className="w-10 h-10 rounded-2xl border-2 border-mellow-yellow-400/30 object-cover shadow-lg bg-white" />
                        <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-green-500 border-2 border-[#4A2014] rounded-full animate-pulse" />
                    </div>
                </header>


                <div className="min-h-full w-full p-6 md:p-8 lg:p-12 animate-in fade-in duration-700">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default DriverLayout;
