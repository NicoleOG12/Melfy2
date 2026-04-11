import React from 'react';
import { useParams, Link } from 'react-router-dom';
import {
    ChevronLeft,
    Clock,
    MapPin,
    Store,
    CheckCircle,
    Truck
} from 'lucide-react';
import { LiveMap } from '../../components/ui';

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

const AcompanharPedido: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const order = MOCK_ORDER;

    // Configuração visual baseada no status do pedido
    const STATUS_CONFIG = {
        'Preparando': {
            icon: Clock,
            label: 'Preparando seu pedido com carinho...',
            color: 'bg-mellow-yellow-100 text-cosy-brown-600',
            barColor: 'bg-mellow-yellow-400'
        },
        'Saiu para entrega': {
            icon: Truck,
            label: 'Seu doce está a caminho!',
            color: 'bg-sweet-pink/10 text-sweet-pink',
            barColor: 'bg-sweet-pink'
        },
        'Entregue': {
            icon: CheckCircle,
            label: 'Pedido entregue! Aproveite ✨',
            color: 'bg-green-50 text-green-600',
            barColor: 'bg-green-500'
        }
    };

    const config = STATUS_CONFIG[order.status as keyof typeof STATUS_CONFIG] || STATUS_CONFIG['Preparando'];
    const StatusIcon = config.icon;

    return (
        <div className="animate-in fade-in duration-700 pb-20">

            <div className="flex items-center gap-4 mb-6">
                <Link to="/pedidos" className="w-10 h-10 bg-white rounded-full flex items-center justify-center border border-cosy-brown-100 shadow-sm text-cosy-brown-600 hover:bg-mellow-yellow-50 transition-colors">
                    <ChevronLeft className="w-5 h-5" />
                </Link>
                <div>
                    <h1 className="text-2xl font-black text-cosy-brown-800 font-delius">Acompanhar Pedido</h1>
                    <p className="text-sm text-cosy-brown-400 font-medium">#{id || order.id}</p>
                </div>
            </div>


            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">


                <div className="lg:col-span-8 space-y-6">


                    <div className={`p-6 md:p-8 rounded-[2.5rem] shadow-sm flex flex-col md:flex-row items-center justify-between gap-6 transition-all duration-500 border ${config.color}`}>
                        <div className="flex items-center gap-4">
                            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                                <StatusIcon className="w-7 h-7" />
                            </div>
                            <div>
                                <h1 className="text-2xl font-black">{config.label}</h1>
                                <div className="flex items-center gap-2 mt-1">
                                    <Clock className="w-4 h-4 opacity-70" />
                                    <span className="text-sm font-bold opacity-80">Previsão: {order.tempoEstimado}</span>
                                </div>
                            </div>
                        </div>
                    </div>


                    <div className="bg-white rounded-[3rem] p-1.5 border border-cosy-brown-100/50 shadow-sm h-96 relative overflow-hidden">
                        <LiveMap
                            origin={[-23.5505, -46.6333]}
                            destination={[-23.5615, -46.6550]}
                            currentPosition={[-23.5550, -46.6400]}
                        />
                    </div>


                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-white p-6 rounded-[2rem] border border-cosy-brown-50 shadow-sm">
                            <div className="flex items-center gap-3 mb-3">
                                <Store className="w-5 h-5 text-mellow-yellow-500" />
                                <span className="text-xs font-black uppercase tracking-widest text-cosy-brown-300">Origem</span>
                            </div>
                            <p className="font-black text-cosy-brown-700">{order.loja.nome}</p>
                            <p className="text-sm text-cosy-brown-500">{order.loja.endereco}</p>
                        </div>
                        <div className="bg-white p-6 rounded-[2rem] border border-cosy-brown-50 shadow-sm">
                            <div className="flex items-center gap-3 mb-3">
                                <MapPin className="w-5 h-5 text-sweet-pink" />
                                <span className="text-xs font-black uppercase tracking-widest text-cosy-brown-300">Destino</span>
                            </div>
                            <p className="font-black text-cosy-brown-700">Seu Endereço</p>
                            <p className="text-sm text-cosy-brown-500">{order.destino}</p>
                        </div>
                    </div>
                </div>


                <div className="lg:col-span-4 space-y-6">


                    <div className="bg-white rounded-[2.5rem] p-6 border border-cosy-brown-100/50 shadow-sm">
                        <h3 className="font-black text-cosy-brown-800 font-delius text-lg mb-4">Seu Entregador</h3>
                        <div className="flex items-center gap-4 mb-6">
                            <img src={order.entregador.imagem} className="w-16 h-16 rounded-2xl object-cover border-2 border-cosy-brown-50" />
                            <div>
                                <p className="font-black text-cosy-brown-700">{order.entregador.nome}</p>
                                <p className="text-xs text-cosy-brown-400 font-medium">{order.entregador.veiculo}</p>
                            </div>
                        </div>
                        <div className="bg-cosy-brown-50/50 rounded-2xl p-4 text-center">
                            <p className="text-xs font-bold text-cosy-brown-400 italic">
                                Contato direto desabilitado no momento.
                            </p>
                        </div>
                    </div>


                    <div className="bg-cosy-brown-50/50 rounded-[2.5rem] p-6 border border-cosy-brown-100/30">
                        <h3 className="font-black text-cosy-brown-800 font-delius text-lg mb-4">Resumo do Pedido</h3>
                        <div className="space-y-3 mb-6">
                            {order.itens.map((item: { nome: string; qtd: number }, idx: number) => (
                                <div key={idx} className="flex justify-between items-center text-sm">
                                    <span className="font-bold text-cosy-brown-600">
                                        <span className="text-sweet-pink">{item.qtd}x</span> {item.nome}
                                    </span>
                                </div>
                            ))}
                        </div>
                        <div className="border-t border-cosy-brown-100 pt-4 flex justify-between items-center">
                            <span className="font-bold text-cosy-brown-400">Total Pago</span>
                            <span className="font-black text-xl text-[#4A2014]">{order.total}</span>
                        </div>
                    </div>


                    <button className="w-full py-4 text-center text-xs font-black text-cosy-brown-400 hover:text-cosy-brown-600 transition-colors">
                        Precisa de ajuda com o pedido?
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AcompanharPedido;
