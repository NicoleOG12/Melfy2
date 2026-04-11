import React, { useState } from 'react';
import {
    Clock,
    ChefHat,
    Truck,
    Search,
    MessageSquare,
    Loader2
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import type { Order } from '../../controllers/useOrders';
import { useOrdersController } from '../../controllers/useOrders';


const PedidosRecebidos: React.FC = () => {
    const { user } = useAuth();
    const lojaId = user?.id_loja ? Number(user.id_loja) : 1;
    const { orders, loading, updateOrderStatus } = useOrdersController(lojaId);
    const [searchTerm, setSearchTerm] = useState('');


    const moveOrder = async (id: number | string, newStatus: string) => {
        const success = await updateOrderStatus(id, newStatus);
        if (success) {
            alert(`Pedido movido para ${newStatus}! ✨`);
        } else {
            alert('Erro ao atualizar status do pedido.');
        }
    };

    const OrderCard = ({ order }: { order: Order }) => (
        <div className="bg-white p-5 rounded-[2rem] border-2 border-mellow-yellow-100/50 shadow-sm hover:shadow-xl hover:border-mellow-yellow-400/30 transition-all flex flex-col gap-4 group relative overflow-hidden">

            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full animate-pulse ${order.status === 'aberto' ? 'bg-blue-500' :
                        order.status === 'preparo' ? 'bg-orange-500' :
                            'bg-purple-500'
                        }`} />
                    <span className="font-black text-cosy-brown-800 text-lg font-delius">#{order.id_pedido}</span>
                </div>
                <div className="flex flex-col items-end">
                    <span className="text-[10px] font-black text-cosy-brown-300 uppercase tracking-widest">Recebido às</span>
                    <span className="text-xs font-bold text-cosy-brown-500">
                        {new Date(order.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                </div>
            </div>


            <div className="space-y-1">
                <p className="text-[10px] font-black text-mellow-yellow-500 uppercase tracking-widest">Cliente</p>
                <p className="font-black text-cosy-brown-700 text-lg leading-tight">{order.nome_cliente}</p>
            </div>


            <div className="bg-mellow-yellow-50/50 rounded-2xl p-3 border border-mellow-yellow-100/50">
                <p className="text-[9px] font-black text-cosy-brown-300 uppercase tracking-widest mb-2">Itens do Pedido</p>
                <div className="space-y-1.5">
                    {typeof order.itens === 'string' ? (
                        <p className="text-sm font-bold text-cosy-brown-600">{order.itens}</p>
                    ) : (
                        order.itens.map((i, idx) => (
                            <div key={idx} className="flex justify-between items-center text-sm">
                                <span className="font-bold text-cosy-brown-600">
                                    <span className="text-mellow-yellow-600">{i.quantidade}x</span> {i.nome}
                                </span>
                            </div>
                        ))
                    )}
                </div>
            </div>


            {order.observacao && (
                <div className="flex gap-2 items-start bg-orange-50/50 text-orange-700 p-3 rounded-2xl border border-orange-100">
                    <MessageSquare className="w-4 h-4 mt-0.5 shrink-0" />
                    <p className="text-xs font-bold leading-relaxed">{order.observacao}</p>
                </div>
            )}


            <div className="flex items-center justify-between mt-2">
                <div className="flex flex-col">
                    <span className="text-[10px] font-black text-cosy-brown-300 uppercase tracking-widest">Total</span>
                    <span className="font-black text-xl text-[#4A2014]">
                        R$ {Number(order.valor_total).toFixed(2).replace('.', ',')}
                    </span>
                </div>

                <div className="flex gap-2">
                    {order.status === 'aberto' && (
                        <button
                            onClick={() => moveOrder(order.id_pedido, 'preparo')}
                            className="bg-mellow-yellow-400 hover:bg-mellow-yellow-500 text-cosy-brown-800 px-5 py-2.5 rounded-xl font-black text-sm transition-all shadow-lg shadow-mellow-yellow-200 active:scale-95"
                        >
                            Aceitar Pedido
                        </button>
                    )}
                    {order.status === 'preparo' && (
                        <button
                            onClick={() => moveOrder(order.id_pedido, 'entrega')}
                            className="bg-orange-400 hover:bg-orange-500 text-white px-5 py-2.5 rounded-xl font-black text-sm transition-all shadow-lg shadow-orange-200 active:scale-95"
                        >
                            Pronto p/ Entrega
                        </button>
                    )}
                    {order.status === 'entrega' && (
                        <button
                            onClick={() => moveOrder(order.id_pedido, 'concluido')}
                            className="bg-green-500 hover:bg-green-600 text-white px-5 py-2.5 rounded-xl font-black text-sm transition-all shadow-lg shadow-green-200 active:scale-95"
                        >
                            Concluir
                        </button>
                    )}
                </div>
            </div>


            <div className={`absolute top-0 right-0 w-24 h-24 -mr-8 -mt-8 rounded-full opacity-10 blur-2xl ${order.status === 'aberto' ? 'bg-blue-500' :
                order.status === 'preparo' ? 'bg-orange-500' :
                    'bg-purple-500'
                }`} />
        </div>
    );

    const filteredOrders = orders.filter(o => {
        const query = searchTerm.toLowerCase();
        const clientName = o.nome_cliente.toLowerCase();
        const items = typeof o.itens === 'string' ? o.itens.toLowerCase() : '';
        return o.id_pedido.toString().includes(query) || clientName.includes(query) || items.includes(query);
    });

    return (
        <div className="h-full flex flex-col animate-in fade-in duration-500">

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 shrink-0">
                <div>
                    <h1 className="text-3xl font-black text-[#5C3A21] font-delius mb-2">Pedidos</h1>
                    <p className="text-cosy-brown-500 font-medium">Gerencie sua fila de preparo de doces.</p>
                </div>

                <div className="relative">
                    <input
                        type="text"
                        placeholder="Buscar por cliente, pedido..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full md:w-80 pl-10 pr-4 py-3 rounded-2xl border-2 border-mellow-yellow-100 bg-white focus:outline-none focus:border-mellow-yellow-400 focus:ring-4 focus:ring-mellow-yellow-400/20 transition-all font-medium text-cosy-brown-800 placeholder:text-cosy-brown-300"
                    />
                    <Search className="w-5 h-5 text-cosy-brown-300 absolute left-3.5 top-1/2 -translate-y-1/2" />
                </div>
            </div>

            {loading && (
                <div className="flex items-center justify-center p-8">
                    <Loader2 className="w-8 h-8 text-mellow-yellow-500 animate-spin" />
                </div>
            )}


            <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-6 overflow-hidden">


                <div className="flex flex-col bg-white/40 rounded-[2.5rem] border-2 border-mellow-yellow-100/50 p-5 h-full shadow-inner">
                    <div className="flex items-center gap-3 mb-6 shrink-0 px-2">
                        <div className="w-10 h-10 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-500 shadow-sm">
                            <Clock className="w-6 h-6" />
                        </div>
                        <div>
                            <h2 className="font-black text-cosy-brown-800 text-lg">Abertos</h2>
                            <p className="text-[10px] font-black text-cosy-brown-300 uppercase tracking-widest">Aguardando Aceite</p>
                        </div>
                        <span className="ml-auto bg-blue-500 text-white text-[10px] font-black min-w-6 h-6 rounded-full flex items-center justify-center shadow-lg shadow-blue-100">
                            {filteredOrders.filter(o => o.status === 'aberto').length}
                        </span>
                    </div>
                    <div className="flex-1 overflow-y-auto pr-2 space-y-5 custom-scrollbar pb-4">
                        {filteredOrders.filter(o => o.status === 'aberto').map(order => (
                            <OrderCard key={order.id_pedido} order={order} />
                        ))}
                    </div>
                </div>


                <div className="flex flex-col bg-white/40 rounded-[2.5rem] border-2 border-mellow-yellow-100/50 p-5 h-full shadow-inner">
                    <div className="flex items-center gap-3 mb-6 shrink-0 px-2">
                        <div className="w-10 h-10 rounded-2xl bg-orange-50 flex items-center justify-center text-orange-500 shadow-sm">
                            <ChefHat className="w-6 h-6" />
                        </div>
                        <div>
                            <h2 className="font-black text-cosy-brown-800 text-lg">Em Preparo</h2>
                            <p className="text-[10px] font-black text-cosy-brown-300 uppercase tracking-widest">Cozinhando com Amor</p>
                        </div>
                        <span className="ml-auto bg-orange-500 text-white text-[10px] font-black min-w-6 h-6 rounded-full flex items-center justify-center shadow-lg shadow-orange-100">
                            {filteredOrders.filter(o => o.status === 'preparo').length}
                        </span>
                    </div>
                    <div className="flex-1 overflow-y-auto pr-2 space-y-5 custom-scrollbar pb-4">
                        {filteredOrders.filter(o => o.status === 'preparo').map(order => (
                            <OrderCard key={order.id_pedido} order={order} />
                        ))}
                    </div>
                </div>


                <div className="flex flex-col bg-white/40 rounded-[2.5rem] border-2 border-mellow-yellow-100/50 p-5 h-full shadow-inner">
                    <div className="flex items-center gap-3 mb-6 shrink-0 px-2">
                        <div className="w-10 h-10 rounded-2xl bg-purple-50 flex items-center justify-center text-purple-500 shadow-sm">
                            <Truck className="w-6 h-6" />
                        </div>
                        <div>
                            <h2 className="font-black text-cosy-brown-800 text-lg">Em Entrega</h2>
                            <p className="text-[10px] font-black text-cosy-brown-300 uppercase tracking-widest">A Caminho do Cliente</p>
                        </div>
                        <span className="ml-auto bg-purple-500 text-white text-[10px] font-black min-w-6 h-6 rounded-full flex items-center justify-center shadow-lg shadow-purple-100">
                            {filteredOrders.filter(o => o.status === 'entrega').length}
                        </span>
                    </div>
                    <div className="flex-1 overflow-y-auto pr-2 space-y-5 custom-scrollbar pb-4">
                        {filteredOrders.filter(o => o.status === 'entrega').map(order => (
                            <OrderCard key={order.id_pedido} order={order} />
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default PedidosRecebidos;
