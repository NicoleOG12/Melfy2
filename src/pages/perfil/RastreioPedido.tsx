import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Clock, Truck, CheckCircle, ChevronLeft, MapPin, Store } from 'lucide-react';
import { LiveMap } from '../../components';

const MOCK_ORDER = {
    id: 'MFY-2025-001',
    status: 'Saiu para entrega',
    tempoEstimado: '12 min',
    loja: {
        nome: 'Melfy Doçuras',
        endereco: 'Rua das Flores, 123 - Centro',
        imagem: 'https://ui-avatars.com/api/?name=Melfy+Docuras&background=FFD166&color=4A2014',
    },
    entregador: {
        nome: 'Ricardo Oliveira',
        veiculo: 'Honda Biz Branca (ABC-1234)',
        telefone: '(11) 97777-7777',
        imagem: 'https://ui-avatars.com/api/?name=Ricardo+Oliveira&background=4A2014&color=FFD166',
    },
    itens: [
        { nome: 'Bolo de Pote Ninho', qtd: 2 },
        { nome: 'Caixa de Brigadeiros 12un', qtd: 1 },
    ],
    total: 'R$ 78,50',
    destino: 'Av. Paulista, 1000 - Apto 45',
};

const RastreioPedido: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const order = MOCK_ORDER;

    // Configuração visual baseada no status do pedido
    const STATUS_CONFIG = {
        'Preparando': {
            icon: Clock,
            label: 'Preparando seu pedido com carinho...',
            color: 'bg-mellow-yellow-100/50 text-cosy-brown-600 border-mellow-yellow-200',
            barColor: 'bg-mellow-yellow-400'
        },
        'Saiu para entrega': {
            icon: Truck,
            label: 'Seu doce está a caminho!',
            color: 'bg-sweet-pink/10 text-sweet-pink border-sweet-pink/20',
            barColor: 'bg-sweet-pink'
        },
        'Entregue': {
            icon: CheckCircle,
            label: 'Pedido entregue! Aproveite ✨',
            color: 'bg-green-50 text-green-600 border-green-100',
            barColor: 'bg-green-500'
        }
    };

    const config = STATUS_CONFIG[order.status as keyof typeof STATUS_CONFIG] || STATUS_CONFIG['Preparando'];
    const StatusIcon = config.icon;

    return (
        <div className="animate-in fade-in duration-700 pt-20 pb-20 max-w-[1200px] mx-auto px-5">
            {/* Header */}
            <div className="flex items-center gap-4 mb-8">
                <Link 
                    to="/pedidos" 
                    className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-cosy-brown-100/50 flex items-center justify-center text-cosy-brown-600 hover:bg-mellow-yellow-50 transition-all active:scale-95"
                >
                    <ChevronLeft className="w-6 h-6" />
                </Link>
                <div>
                    <h1 className="text-3xl font-black text-cosy-brown-800 font-delius">Acompanhar Pedido</h1>
                    <p className="text-sm text-cosy-brown-400 font-bold uppercase tracking-widest">
                        Pedido #{id || order.id}
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Lateral Esquerda - Mapa e Status */}
                <div className="lg:col-span-8 space-y-6">
                    {/* Status Card */}
                    <div className={`p-8 rounded-[2.5rem] shadow-sm flex flex-col md:flex-row items-center justify-between gap-6 transition-all duration-500 border-2 ${config.color}`}>
                        <div className="flex items-center gap-5">
                            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                                <StatusIcon className="w-8 h-8" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-black leading-tight">{config.label}</h2>
                                <div className="flex items-center gap-2 mt-1.5 opacity-80">
                                    <Clock className="w-4 h-4" />
                                    <span className="text-sm font-black">Previsão: {order.tempoEstimado}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Live Map */}
                    <div className="bg-white rounded-[3rem] p-2 border border-cosy-brown-100/50 shadow-sm h-[450px] relative overflow-hidden">
                        <LiveMap
                            origin={[-23.5505, -46.6333]}
                            destination={[-23.5615, -46.6550]}
                            currentPosition={[-23.5550, -46.6400]}
                        />
                    </div>

                    {/* Information Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-white p-6 rounded-[2.5rem] border border-cosy-brown-50 shadow-sm">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="p-2 rounded-xl bg-mellow-yellow-50">
                                    <Store className="w-5 h-5 text-mellow-yellow-500" />
                                </div>
                                <span className="text-[10px] font-black uppercase tracking-widest text-cosy-brown-300">Retirada em</span>
                            </div>
                            <p className="font-black text-cosy-brown-700 text-lg mb-1">{order.loja.nome}</p>
                            <p className="text-sm text-cosy-brown-500 font-medium leading-relaxed">{order.loja.endereco}</p>
                        </div>
                        <div className="bg-white p-6 rounded-[2.5rem] border border-cosy-brown-50 shadow-sm">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="p-2 rounded-xl bg-sweet-pink/10">
                                    <MapPin className="w-5 h-5 text-sweet-pink" />
                                </div>
                                <span className="text-[10px] font-black uppercase tracking-widest text-cosy-brown-300">Entrega em</span>
                            </div>
                            <p className="font-black text-cosy-brown-700 text-lg mb-1">Seu Endereço</p>
                            <p className="text-sm text-cosy-brown-500 font-medium leading-relaxed">{order.destino}</p>
                        </div>
                    </div>
                </div>

                {/* Lateral Direita - Entregador e Resumo */}
                <div className="lg:col-span-4 space-y-6">
                    {/* Delivery Person */}
                    <div className="bg-white rounded-[2.5rem] p-8 border border-cosy-brown-100/50 shadow-sm">
                        <h3 className="font-black text-cosy-brown-800 font-delius text-xl mb-6">Seu Entregador</h3>
                        <div className="flex items-center gap-5 mb-8">
                            <div className="relative">
                                <img 
                                    src={order.entregador.imagem} 
                                    className="w-20 h-20 rounded-3xl object-cover border-4 border-mellow-yellow-100 shadow-sm" 
                                    alt={order.entregador.nome}
                                />
                                <div className="absolute -bottom-1 -right-1 bg-green-500 w-5 h-5 rounded-full border-4 border-white" />
                            </div>
                            <div>
                                <p className="font-black text-cosy-brown-800 text-lg">{order.entregador.nome}</p>
                                <p className="text-xs text-cosy-brown-400 font-black uppercase tracking-widest mt-0.5">
                                    {order.entregador.veiculo}
                                </p>
                            </div>
                        </div>
                        <div className="bg-mellow-yellow-50/50 rounded-2xl p-4 text-center border border-mellow-yellow-100/50">
                            <p className="text-[11px] font-bold text-cosy-brown-400 italic leading-relaxed">
                                Chat direto desabilitado durante o trajeto para segurança do entregador.
                            </p>
                        </div>
                    </div>

                    {/* Order Summary */}
                    <div className="bg-cosy-brown-800 rounded-[2.5rem] p-8 text-white shadow-xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110" />
                        
                        <h3 className="font-black font-delius text-xl mb-6 relative z-10">Resumo do Pedido</h3>
                        <div className="space-y-4 mb-8 relative z-10">
                            {order.itens.map((item, idx) => (
                                <div key={idx} className="flex justify-between items-center text-sm font-bold">
                                    <span className="opacity-80">
                                        <span className="text-mellow-yellow-400">{item.qtd}x</span> {item.nome}
                                    </span>
                                </div>
                            ))}
                        </div>
                        <div className="border-t border-white/10 pt-6 flex justify-between items-end relative z-10">
                            <span className="font-bold opacity-60 text-xs uppercase tracking-widest">Total Pago</span>
                            <span className="font-black text-3xl text-mellow-yellow-400">{order.total}</span>
                        </div>
                    </div>

                    <button className="w-full py-4 text-center text-xs font-black text-cosy-brown-400 hover:text-cosy-brown-600 transition-colors uppercase tracking-widest">
                        Precisa de ajuda com o pedido?
                    </button>
                </div>
            </div>
        </div>
    );
};

export default RastreioPedido;
