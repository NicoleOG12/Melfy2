import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate, Link } from 'react-router-dom';
import {
    PieChart,
    Package,
    Settings,
    LogOut,
    Menu,
    X,
    ChevronRight,
    UtensilsCrossed,
    Cookie,
    Sparkles,
    Heart
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const NAV_ITEMS = [
    { to: '/vendedor', icon: PieChart, label: 'Visão Geral', end: true },
    { to: '/vendedor/produtos', icon: UtensilsCrossed, label: 'Meus Produtos' },
    { to: '/vendedor/pedidos', icon: Package, label: 'Pedidos Recebidos' },
    { to: '/vendedor/configuracoes', icon: Settings, label: 'Configurações' },
];

const BakerLayout: React.FC = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/');
    };


    const storeName = String(user?.nomeLoja || user?.nome || 'Minha Loja');


    const initials = storeName
        .split(' ')
        .map((n: string) => n[0])
        .slice(0, 2)
        .join('')
        .toUpperCase();

    const renderSidebarContent = () => (
        <div className="flex flex-col h-full bg-[#4A2014] text-[#fef3c7] rounded-r-[3.5rem] shadow-2xl border-r border-[#5c2a1a] overflow-hidden">

            <div className="p-10 border-b border-[#5c2a1a] relative overflow-hidden group">
                <div className="absolute -top-4 -right-4 w-16 h-16 bg-mellow-yellow-400/10 rounded-full blur-2xl group-hover:bg-mellow-yellow-400/20 transition-colors duration-700" />
                <Link to="/vendedor" className="flex flex-col items-center gap-2 no-underline transition-all duration-500 hover:scale-105 active:scale-95">
                    <img src="/assets/img/Logo/logo-melfy-dark.svg" alt="Melfy" className="h-14 w-auto brightness-200 drop-shadow-xl" />
                    <div className="flex items-center gap-2">
                        <Sparkles className="w-3 h-3 text-mellow-yellow-400 animate-pulse" />
                        <span className="font-delius font-black text-[10px] tracking-[0.3em] uppercase text-mellow-yellow-300 mt-1">Portal Chef</span>
                        <Sparkles className="w-3 h-3 text-mellow-yellow-400 animate-pulse delay-75" />
                    </div>
                </Link>
            </div>


            <Link
                to="/vendedor/configuracoes"
                className="mx-4 my-6 p-5 rounded-[2.5rem] bg-[#3a1a10]/40 border border-[#5c2a1a]/50 hover:bg-[#3a1a10]/60 hover:border-mellow-yellow-400/30 transition-all duration-300 group/card no-underline block"
            >
                <div className="flex items-center gap-4">
                    <div className="relative">
                        {user?.pfp ? (
                            <img
                                src={user.pfp as unknown as string}
                                alt={storeName}
                                className="w-14 h-14 rounded-[1.2rem] object-cover border-2 border-mellow-yellow-400/50 shrink-0 shadow-lg group-hover/card:rotate-3 group-hover/card:scale-105 transition-all duration-300"
                            />
                        ) : (
                            <div className="w-14 h-14 rounded-[1.2rem] bg-gradient-to-br from-mellow-yellow-300 to-mellow-yellow-500 flex items-center justify-center text-cosy-brown-900 font-black text-xl shrink-0 shadow-lg group-hover/card:-rotate-3 group-hover/card:scale-105 transition-all duration-300">
                                {initials}
                            </div>
                        )}
                        <div className="absolute -bottom-1 -right-1 bg-mellow-yellow-400 p-1 rounded-full shadow-md">
                            <Heart className="w-2.5 h-2.5 text-[#4A2014] fill-[#4A2014]" />
                        </div>
                    </div>
                    <div className="min-w-0">
                        <p className="font-delius font-black text-white text-base truncate leading-tight group-hover/card:text-mellow-yellow-100 transition-colors uppercase tracking-tight">{storeName}</p>
                        <p className="text-[9px] font-black uppercase tracking-widest text-mellow-yellow-300/80 mt-1 flex items-center gap-1.5 group-hover/card:translate-x-1 transition-transform">
                            <Cookie className="w-3 h-3 text-mellow-yellow-400" />
                            Ver Perfil
                        </p>
                    </div>
                </div>
            </Link>


            <nav className="flex-1 p-4 flex flex-col gap-2 overflow-y-auto custom-scrollbar">
                <div className="text-[10px] font-black uppercase text-mellow-yellow-400/30 tracking-[0.25em] mb-4 px-5 mt-4">
                    Menu Mágico
                </div>
                {NAV_ITEMS.map(({ to, icon: Icon, label, end }) => (
                    <NavLink
                        key={to}
                        to={to}
                        end={end}
                        onClick={() => setSidebarOpen(false)}
                        className={({ isActive }) =>
                            `flex items-center gap-4 px-6 py-4 rounded-[2rem] text-[13px] font-black transition-all duration-500 group relative ${isActive
                                ? 'bg-mellow-yellow-400 text-[#4A2014] shadow-xl shadow-black/30 translate-x-2'
                                : 'text-mellow-yellow-100/60 hover:text-white hover:bg-white/5 hover:translate-x-1'
                            }`
                        }
                    >
                        <Icon className={`w-5 h-5 shrink-0 transition-all duration-500 group-hover:scale-125 group-hover:rotate-6`} />
                        <span className="flex-1 font-delius">{label}</span>
                        <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />


                        <div className="absolute -left-1 w-2 h-8 bg-mellow-yellow-300 rounded-full opacity-0 group-[.active]:opacity-100 transition-opacity" />
                    </NavLink>
                ))}
            </nav>


            <div className="p-6 mt-auto">
                <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-6 py-4 rounded-[2rem] text-[13px] font-black text-pink-300 hover:text-pink-100 hover:bg-pink-500/10 transition-all duration-500 group border border-pink-500/20"
                >
                    <LogOut className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                    <span className="font-delius">Sair do Portal</span>
                </button>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-mellow-yellow-50/30">

            <aside className="hidden lg:block fixed left-0 top-0 h-screen w-72 z-40">
                {renderSidebarContent()}
            </aside>


            {sidebarOpen && (
                <div className="fixed inset-0 z-[1100] lg:hidden flex">
                    <div
                        className="absolute inset-0 bg-[#4A2014]/40 backdrop-blur-sm transition-opacity animate-in fade-in duration-500"
                        onClick={() => setSidebarOpen(false)}
                    />
                    <div className="relative w-72 h-full bg-[#4A2014] animate-in slide-in-from-left duration-500 shadow-2xl overflow-hidden rounded-r-[3.5rem]">
                        <button
                            onClick={() => setSidebarOpen(false)}
                            className="absolute top-4 right-4 p-2 bg-white/10 text-mellow-yellow-200 rounded-xl z-50 hover:bg-white/20 transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>
                        {renderSidebarContent()}
                    </div>
                </div>
            )}


            <main className="flex-1 lg:ml-72 min-h-screen">
                <div className="p-4 md:p-8 lg:p-12 animate-in fade-in duration-700">

                    <div className="lg:hidden flex items-center justify-between bg-[#4A2014] p-5 rounded-[2.5rem] shadow-xl border border-[#5c2a1a] mb-8">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-mellow-yellow-400 flex items-center justify-center text-[#4A2014] font-black shadow-inner">
                                {initials}
                            </div>
                            <div>
                                <p className="font-delius font-black text-white leading-none tracking-wide">{storeName}</p>
                            </div>
                        </div>
                        <button
                            onClick={() => setSidebarOpen(true)}
                            className="p-2 bg-white/10 text-mellow-yellow-200 rounded-xl hover:bg-white/20 transition-colors"
                        >
                            <Menu className="w-5 h-5" />
                        </button>
                    </div>

                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default BakerLayout;
