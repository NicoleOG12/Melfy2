import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { ShoppingBag, MapPin, CreditCard, Star, ChevronRight, Package, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const VisaoGeralCliente: React.FC = () => {
    const { user, activeOrders } = useAuth();

    const stats = [
        { label: 'Pedidos Ativos', value: activeOrders, icon: Clock, color: 'text-blue-500', bg: 'bg-blue-50' },
        { label: 'Favoritos', value: 12, icon: Star, color: 'text-yellow-500', bg: 'bg-yellow-50' },
        { label: 'Cupons', value: 2, icon: Package, color: 'text-pink-500', bg: 'bg-pink-50' },
    ];

    const quickLinks = [
        { to: '/perfil/enderecos', label: 'Meus Endereços', description: 'Gerencie seus locais de entrega', icon: MapPin },
        { to: '/perfil/pagamentos', label: 'Formas de Pagamento', description: 'Cartões e opções de pagamento', icon: CreditCard },
        { to: '/pedidos', label: 'Histórico de Pedidos', description: 'Veja suas compras anteriores', icon: ShoppingBag },
    ];

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">

            <div className="bg-white rounded-[2.5rem] border border-cosy-brown-100/50 shadow-sm p-8 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-mellow-yellow-100/50 rounded-bl-[5rem] -mr-8 -mt-8 transition-transform group-hover:scale-110 duration-500" />
                <div className="relative z-10">
                    <h1 className="text-3xl font-black text-cosy-brown-800 font-delius mb-2">
                        Olá, {user?.nome?.split(' ')[0] || 'Docinho'}! 👋
                    </h1>
                    <p className="text-cosy-brown-500 max-w-md font-medium">
                        Bem-vindo ao seu cantinho Melfy. Aqui você acompanha seus pedidos e gerencia seus dados com facilidade.
                    </p>
                </div>
            </div>


            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {stats.map((stat, i) => (
                    <div key={i} className="bg-white p-6 rounded-[2rem] border border-cosy-brown-100/50 shadow-sm flex items-center gap-4 transition-all hover:shadow-md">
                        <div className={`p-3 rounded-2xl ${stat.bg}`}>
                            <stat.icon className={`w-6 h-6 ${stat.color}`} />
                        </div>
                        <div>
                            <p className="text-2xl font-black text-cosy-brown-800">{stat.value}</p>
                            <p className="text-sm font-bold text-cosy-brown-400">{stat.label}</p>
                        </div>
                    </div>
                ))}
            </div>


            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {quickLinks.map((link, i) => (
                    <Link
                        key={i}
                        to={link.to}
                        className="bg-white p-6 rounded-[2.5rem] border border-cosy-brown-100/50 shadow-sm flex items-center gap-4 transition-all hover:border-mellow-yellow-400 hover:shadow-md group"
                    >
                        <div className="p-4 rounded-2xl bg-mellow-yellow-50 group-hover:bg-mellow-yellow-100 transition-colors">
                            <link.icon className="w-6 h-6 text-mellow-yellow-600" />
                        </div>
                        <div className="flex-1">
                            <h3 className="font-black text-cosy-brown-800">{link.label}</h3>
                            <p className="text-sm text-cosy-brown-400 font-medium">{link.description}</p>
                        </div>
                        <ChevronRight className="w-5 h-5 text-cosy-brown-200 group-hover:text-mellow-yellow-500 transition-all group-hover:translate-x-1" />
                    </Link>
                ))}


                <Link
                    to="/perfil/dados"
                    className="bg-cosy-brown-800 p-6 rounded-[2.5rem] shadow-lg flex items-center gap-4 transition-all hover:bg-cosy-brown-900 group"
                >
                    <div className="p-4 rounded-2xl bg-white/10 text-white">
                        <Star className="w-6 h-6" />
                    </div>
                    <div className="flex-1 text-white">
                        <h3 className="font-black">Meus Dados</h3>
                        <p className="text-sm opacity-60 font-medium">Informações de perfil</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-white/40 group-hover:translate-x-1" />
                </Link>
            </div>
        </div>
    );
};

export default VisaoGeralCliente;
