import React from 'react';
import {
    Package,
    CircleDollarSign,
    ArchiveRestore,
    AlertTriangle,
    TrendingUp
} from 'lucide-react';

const StatCard = ({ title, value, icon: Icon, color = "mellow-yellow" }: { title: string, value: string, icon: any, color?: string }) => {
    return (
        <div className="bg-white p-6 rounded-[2rem] border border-mellow-yellow-100 shadow-sm flex items-center gap-5 hover:border-mellow-yellow-300 transition-colors">
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${color === 'mellow-yellow' ? 'bg-mellow-yellow-100 text-mellow-yellow-600' : 'bg-sweet-pink/10 text-sweet-pink'}`}>
                <Icon className="w-7 h-7" />
            </div>
            <div>
                <p className="text-cosy-brown-400 font-bold text-sm mb-1">{title}</p>
                <h3 className="text-3xl font-black text-cosy-brown-800 leading-none">{value}</h3>
            </div>
        </div>
    );
};

const VisaoGeral: React.FC = () => {
    return (
        <div className="space-y-8 animate-in fade-in duration-500">

            <div>
                <h1 className="text-3xl font-black text-[#5C3A21] font-delius mb-2">Visão Geral</h1>
                <p className="text-cosy-brown-500 font-medium">Acompanhe o desempenho da sua confeitaria em tempo real.</p>
            </div>


            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard title="Pedidos Hoje" value="12" icon={Package} />
                <StatCard title="Vendas do Dia" value="R$ 480" icon={CircleDollarSign} />
                <StatCard title="Produtos Ativos" value="24" icon={ArchiveRestore} />
                <StatCard title="Alertas de Estoque" value="2" icon={AlertTriangle} color="pink" />
            </div>


            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">


                <div className="lg:col-span-2 bg-white rounded-[2rem] border border-mellow-yellow-100 shadow-sm p-6 md:p-8">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h2 className="text-xl font-bold text-cosy-brown-800">Faturamento Semanal</h2>
                            <p className="text-sm text-cosy-brown-400">Últimos 7 dias</p>
                        </div>
                        <button className="p-2 bg-mellow-yellow-50 text-cosy-brown-600 rounded-xl hover:bg-mellow-yellow-100 transition-colors">
                            <TrendingUp className="w-5 h-5" />
                        </button>
                    </div>


                    <div className="h-64 flex items-end justify-between gap-2 md:gap-4 mt-8">

                        {[40, 70, 45, 90, 65, 80, 100].map((height, i) => (
                            <div key={i} className="w-full flex flex-col items-center gap-2 group">
                                <div className="w-full bg-mellow-yellow-50 rounded-t-xl relative h-full flex items-end">
                                    <div
                                        className="w-full bg-mellow-yellow-400 rounded-t-xl transition-all duration-500 group-hover:bg-mellow-yellow-500"
                                        style={{ height: `${height}%` }}
                                    ></div>
                                </div>
                                <span className="text-xs font-bold text-cosy-brown-300">
                                    {['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'][i]}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>


                <div className="bg-white rounded-[2rem] border border-mellow-yellow-100 shadow-sm p-6 md:p-8">
                    <h2 className="text-xl font-bold text-cosy-brown-800 mb-6">Pedidos Recentes</h2>

                    <div className="space-y-4">
                        {[
                            { id: '#1042', status: 'preparando', items: '2 Brigadeiros, 1 Bolo', time: '10 min atrás' },
                            { id: '#1041', status: 'entregue', items: 'Caixa de Trufas', time: '1h atrás' },
                            { id: '#1040', status: 'entregue', items: 'Bolo de Cenoura', time: '2h atrás' },
                            { id: '#1039', status: 'cancelado', items: 'Torta de Limão', time: 'Ontem' },
                        ].map((order, i) => (
                            <div key={i} className="flex items-start justify-between p-4 rounded-2xl bg-mellow-yellow-50/50 hover:bg-mellow-yellow-50 transition-colors">
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="font-black text-cosy-brown-800">{order.id}</span>
                                        <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${order.status === 'preparando' ? 'bg-mellow-yellow-200 text-cosy-brown-800' :
                                            order.status === 'entregue' ? 'bg-green-100 text-green-700' :
                                                'bg-red-100 text-red-700'
                                            }`}>
                                            {order.status}
                                        </span>
                                    </div>
                                    <p className="text-xs font-medium text-cosy-brown-500 line-clamp-1">{order.items}</p>
                                </div>
                                <span className="text-[10px] font-bold text-cosy-brown-300 whitespace-nowrap">{order.time}</span>
                            </div>
                        ))}
                    </div>

                    <button className="w-full mt-6 py-3 border-2 border-mellow-yellow-100 rounded-xl text-sm font-bold text-cosy-brown-600 hover:border-mellow-yellow-300 hover:bg-mellow-yellow-50 transition-all">
                        Ver todos os pedidos
                    </button>
                </div>

            </div>
        </div>
    );
};

export default VisaoGeral;
