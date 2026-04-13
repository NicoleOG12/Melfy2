import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { User, MapPin, CreditCard, LogOut } from 'lucide-react';
import { cn } from '../../../lib/utils';
import { useAuth } from '../../../context/AuthContext';

interface ProfileSidebarProps {
    onItemClick?: () => void;
}

const ProfileSidebar: React.FC<ProfileSidebarProps> = ({ onItemClick }) => {
    const { user, logout } = useAuth();
    const location = useLocation();

    const initials = user?.nome ? user.nome.split(' ').map((n: string) => n[0]).join('').slice(0, 2).toUpperCase() : 'U';

    const menuItems = [
        { to: '/perfil/dados', icon: User, label: 'Meus Dados' },
        { to: '/perfil/enderecos', icon: MapPin, label: 'Endereços' },
        { to: '/perfil/pagamentos', icon: CreditCard, label: 'Pagamentos' },
    ];

    return (
        <div className="flex flex-col h-full">
            {/* User Info */}
            <div className="p-8 border-b border-mellow-yellow-100/50">
                <div className="flex items-center gap-4">
                    {user?.pfp ? (
                        <img 
                            src={user.pfp as string} 
                            alt="" 
                            className="w-12 h-12 rounded-2xl object-cover border-2 border-mellow-yellow-300 shadow-sm" 
                        />
                    ) : (
                        <div className="w-12 h-12 rounded-2xl bg-mellow-yellow-400 flex items-center justify-center text-white font-black text-lg shadow-sm">
                            {initials}
                        </div>
                    )}
                    <div className="min-w-0">
                        <p className="font-black text-cosy-brown-700 truncate">
                            {user?.nome as string || 'Meu Perfil'}
                        </p>
                        <p className="text-[10px] font-black uppercase tracking-widest text-mellow-yellow-600 truncate">
                            Cliente Melfy
                        </p>
                    </div>
                </div>
            </div>

            {/* Links */}
            <nav className="flex-1 p-4 space-y-1">
                {menuItems.map((link) => {
                    const active = location.pathname.startsWith(link.to);
                    
                    return (
                        <Link
                            key={link.to}
                            to={link.to}
                            className={cn(
                                "flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold transition-all duration-200",
                                active
                                    ? "bg-mellow-yellow-400 text-cosy-brown-800 shadow-sm"
                                    : "text-cosy-brown-500 hover:bg-mellow-yellow-50 hover:text-cosy-brown-700"
                            )}
                            onClick={onItemClick}
                        >
                            <link.icon className={cn("w-5 h-5", active ? "text-cosy-brown-800" : "text-cosy-brown-300")} />
                            {link.label}
                        </Link>
                    );
                })}
            </nav>

            {/* Logout */}
            <div className="p-4 mt-auto">
                <button
                    onClick={logout}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold text-sweet-pink hover:bg-pink-50 transition-all duration-200"
                >
                    <LogOut className="w-4 h-4" />
                    Sair da conta
                </button>
            </div>
        </div>
    );
};

export default ProfileSidebar;
