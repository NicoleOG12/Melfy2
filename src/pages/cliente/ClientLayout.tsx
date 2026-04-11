import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { User, MapPin, CreditCard, ShoppingBag, LogOut, Menu, X, ChevronRight, PieChart } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const NAV_ITEMS = [
    { to: '/perfil', icon: PieChart, label: 'Visão Geral', end: true },
    { to: '/perfil/dados', icon: User, label: 'Meus Dados' },
    { to: '/perfil/enderecos', icon: MapPin, label: 'Endereços' },
    { to: '/perfil/pagamentos', icon: CreditCard, label: 'Formas de Pagamento' },
    { to: '/pedidos', icon: ShoppingBag, label: 'Meus Pedidos' },
];

const ClientLayout: React.FC = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const initials = (user?.nome as string || 'U')
        .split(' ')
        .map((n: string) => n[0])
        .slice(0, 2)
        .join('')
        .toUpperCase();

    const Sidebar = () => (
        <div className="flex flex-col h-full">

            <div className="p-6 border-b border-mellow-yellow-100">
                <div className="flex items-center gap-4">
                    {user?.pfp ? (
                        <img
                            src={user.pfp as string}
                            alt={user.nome as string}
                            className="w-14 h-14 rounded-2xl object-cover border-2 border-mellow-yellow-300 shrink-0"
                        />
                    ) : (
                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-mellow-yellow-300 to-mellow-yellow-500 flex items-center justify-center text-white font-black text-xl shrink-0">
                            {initials}
                        </div>
                    )}
                    <div className="min-w-0">
                        <p className="font-black text-cosy-brown-700 truncate">{user?.nome as string || 'Cliente'}</p>
                        <p className="text-xs text-cosy-brown-400 truncate">{user?.email as string}</p>
                    </div>
                </div>
            </div>


            <nav className="flex-1 p-4 flex flex-col gap-1">
                {NAV_ITEMS.map(({ to, icon: Icon, label, end }) => (
                    <NavLink
                        key={to}
                        to={to}
                        end={end}
                        onClick={() => setSidebarOpen(false)}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold transition-all duration-200 group ${isActive
                                ? 'bg-mellow-yellow-400 text-cosy-brown-800 shadow-sm'
                                : 'text-cosy-brown-500 hover:bg-mellow-yellow-50 hover:text-cosy-brown-700'
                            }`
                        }
                    >
                        <Icon className="w-4 h-4 shrink-0" />
                        <span className="flex-1">{label}</span>
                        <ChevronRight className="w-3 h-3 opacity-40 group-hover:opacity-100 transition-opacity" />
                    </NavLink>
                ))}
            </nav>


            <div className="p-4 border-t border-mellow-yellow-100">
                <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold text-sweet-pink hover:bg-pink-50 transition-all duration-200"
                >
                    <LogOut className="w-4 h-4" />
                    Sair da conta
                </button>
            </div>
        </div>
    );

    return (
        <main className="min-h-screen bg-mellow-yellow-50 pb-20">
            <div className="container mx-auto px-5 mt-4">
                <div className="flex flex-col lg:flex-row gap-8">


                    <aside className="hidden lg:block w-72 shrink-0 self-start sticky top-24">
                        <div className="bg-white rounded-[2.5rem] border border-cosy-brown-100/50 shadow-sm overflow-hidden">
                            <Sidebar />
                        </div>
                    </aside>


                    <div className="lg:hidden flex items-center justify-between bg-white rounded-2xl px-5 py-4 border border-cosy-brown-100/50 shadow-sm">
                        <div className="flex items-center gap-3">
                            {user?.pfp ? (
                                <img src={user.pfp as string} alt="" className="w-9 h-9 rounded-xl object-cover border border-mellow-yellow-300" />
                            ) : (
                                <div className="w-9 h-9 rounded-xl bg-mellow-yellow-400 flex items-center justify-center text-white font-black text-sm">{initials}</div>
                            )}
                            <span className="font-black text-cosy-brown-700">{user?.nome as string || 'Meu Perfil'}</span>
                        </div>
                        <button
                            onClick={() => setSidebarOpen(true)}
                            className="p-2 rounded-xl hover:bg-mellow-yellow-50 text-cosy-brown-600 transition-colors"
                        >
                            <Menu className="w-5 h-5" />
                        </button>
                    </div>


                    {sidebarOpen && (
                        <div className="fixed inset-0 z-[200] lg:hidden">
                            <div className="absolute inset-0 bg-cosy-brown-900/40 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
                            <div className="absolute left-0 top-0 h-full w-[80%] max-w-xs bg-white shadow-2xl rounded-r-[3rem] flex flex-col overflow-hidden">
                                <div className="p-5 flex justify-end border-b border-mellow-yellow-100">
                                    <button onClick={() => setSidebarOpen(false)} className="p-2 rounded-full hover:bg-mellow-yellow-50 text-cosy-brown-500">
                                        <X className="w-5 h-5" />
                                    </button>
                                </div>
                                <Sidebar />
                            </div>
                        </div>
                    )}


                    <div className="flex-1 min-w-0">
                        <Outlet />
                    </div>
                </div>
            </div>
        </main>
    );
};

export default ClientLayout;
