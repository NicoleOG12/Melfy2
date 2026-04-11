import React, { useState } from 'react';
import { Route as RouteIcon, MapPin, Navigation, AlertTriangle, CheckCircle } from 'lucide-react';
import { Button, LiveMap } from '../../components/ui';
import { triggerConfetti } from '../../lib/confetti';

const MOCK_ACTIVE_RIDE = {
    id: 'RIDE-101',
    status: 'going_to_store', // 'going_to_store', 'picked_up', 'delivering', 'delivered'
    confeitaria: {
        nome: 'Melfy Doçuras',
        endereco: 'Rua das Flores, 123 - Centro',
        telefone: '(11) 99999-9999',
        instrucoes: 'Procurar por Joana no balcão 2'
    },
    cliente: {
        nome: 'Marina Silva',
        endereco: 'Av. Paulista, 1000 - Apto 45',
        telefone: '(11) 98888-8888',
        instrucoes: 'Deixar na portaria com o seu Zé'
    },
    valor: 12.50,
    itens: [
        { nome: 'Bolo de Morango 1kg', qtd: 1 },
        { nome: 'Caixa de Brigadeiro', qtd: 2 }
    ],
    distanciaRestante: '1.2 km',
    tempoEstimado: '5 min',
};

const STATUS_MAP = {
    'going_to_store': { label: 'Indo para a Confeitaria', color: 'bg-mellow-yellow-500 text-white', icon: Store },
    'picked_up': { label: 'Pedido Coletado', color: 'bg-blue-500 text-white', icon: CheckCircle },
    'delivering': { label: 'A Caminho do Cliente', color: 'bg-purple-500 text-white', icon: Navigation },
    'delivered': { label: 'Entrega Concluída', color: 'bg-green-500 text-white', icon: CheckCircle },
};

import { Store } from 'lucide-react';

const EntregasAtivas: React.FC = () => {
    const [ride, setRide] = useState(MOCK_ACTIVE_RIDE);
    const [actionLoading, setActionLoading] = useState(false);

    const handleNextStep = () => {
        setActionLoading(true);
        setTimeout(() => {
            setRide(prev => {
                const nextStatusMap: Record<string, string> = {
                    'going_to_store': 'picked_up',
                    'picked_up': 'delivering',
                    'delivering': 'delivered',
                };
                const nextStatus = nextStatusMap[prev.status] || prev.status;
                if (nextStatus === 'delivered') {
                    triggerConfetti();
                }
                return { ...prev, status: nextStatus };
            });
            setActionLoading(false);
        }, 1000);
    };

    const isDelivered = ride.status === 'delivered';
    const currentStatusConfig = STATUS_MAP[ride.status as keyof typeof STATUS_MAP];
    const StatusIcon = currentStatusConfig?.icon || RouteIcon;

    if (isDelivered) {
        return (
            <div className="p-6 md:p-10 max-w-3xl mx-auto flex flex-col items-center justify-center text-center space-y-6 mt-20">
                <div className="w-24 h-24 bg-green-100 text-green-500 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle className="w-12 h-12" />
                </div>
                <h1 className="text-4xl font-black text-cosy-brown-800 font-delius">Entrega Concluída!</h1>
                <p className="text-lg text-cosy-brown-600 font-medium">Você ganhou <span className="text-green-600 font-black">R$ 12,50</span> por esta corrida.</p>
                <div className="pt-8">
                    <Button onClick={() => window.location.href = '/entregador'} className="bg-mellow-yellow-400 text-cosy-brown-800 hover:bg-mellow-yellow-500 px-8 py-4 text-lg font-black shadow-md">
                        Voltar para Entregas Disponíveis
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div className="p-6 md:p-10 max-w-4xl mx-auto space-y-8">
            {/* Header / Status Banner */}
            <div className={`p-6 md:p-8 rounded-[2rem] shadow-sm flex flex-col md:flex-row items-center justify-between gap-6 transition-colors duration-500 ${currentStatusConfig.color}`}>
                <div className="flex items-center gap-4 text-center md:text-left">
                    <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shrink-0">
                        <StatusIcon className="w-7 h-7 text-white" />
                    </div>
                    <div>
                        <span className="text-xs uppercase tracking-widest font-black opacity-80 block mb-1">Status Atual</span>
                        <h1 className="text-2xl md:text-3xl font-black">{currentStatusConfig.label}</h1>
                    </div>
                </div>
                <div className="bg-black/10 backdrop-blur-sm px-6 py-4 rounded-[1.5rem] flex flex-col items-center flex-shrink-0 min-w-[140px]">
                    <span className="text-xs font-bold uppercase tracking-wide opacity-80">Restam</span>
                    <span className="text-3xl font-black">{ride.tempoEstimado}</span>
                    <span className="text-sm font-medium opacity-90">{ride.distanciaRestante}</span>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Info Column */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Live Map */}
                    <div className="bg-white rounded-[2rem] p-1.5 border border-cosy-brown-100/50 shadow-sm h-64 md:h-80 w-full relative z-0">
                        <LiveMap
                            origin={[-23.5505, -46.6333]}
                            destination={[-23.5615, -46.6550]}
                            currentPosition={
                                ride.status === 'going_to_store' ? [-23.5580, -46.6450] :
                                    ride.status === 'picked_up' ? [-23.5505, -46.6333] :
                                        ride.status === 'delivering' ? [-23.5550, -46.6400] : undefined
                            }
                        />
                    </div>

                    {/* Confeitaria Card */}
                    <div className={`bg-white rounded-[2rem] p-6 border-2 transition-colors ${['going_to_store', 'picked_up'].includes(ride.status) ? 'border-mellow-yellow-400' : 'border-cosy-brown-100/50 opacity-60'}`}>
                        <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-mellow-yellow-50 rounded-xl flex items-center justify-center text-mellow-yellow-600">
                                    <Store className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="font-black text-lg text-cosy-brown-800">{ride.confeitaria.nome}</h3>
                                    <span className="text-[10px] font-black uppercase tracking-widest text-cosy-brown-400">Ponto de Coleta</span>
                                </div>
                            </div>
                        </div>
                        <p className="text-cosy-brown-600 font-medium mb-3">{ride.confeitaria.endereco}</p>
                        {ride.confeitaria.instrucoes && (
                            <div className="bg-mellow-yellow-50 p-3 rounded-xl flex items-start gap-2 border border-mellow-yellow-100/50">
                                <AlertTriangle className="w-4 h-4 text-mellow-yellow-600 shrink-0 mt-0.5" />
                                <span className="text-sm text-cosy-brown-700 font-medium">{ride.confeitaria.instrucoes}</span>
                            </div>
                        )}
                    </div>

                    {/* Cliente Card */}
                    <div className={`bg-white rounded-[2rem] p-6 border-2 transition-colors ${ride.status === 'delivering' ? 'border-purple-400' : 'border-cosy-brown-100/50 opacity-80'}`}>
                        <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center text-green-600">
                                    <MapPin className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="font-black text-lg text-cosy-brown-800">{ride.cliente.nome}</h3>
                                    <span className="text-[10px] font-black uppercase tracking-widest text-cosy-brown-400">Ponto de Entrega</span>
                                </div>
                            </div>
                        </div>
                        <p className="text-cosy-brown-600 font-medium mb-3">{ride.cliente.endereco}</p>
                        {ride.cliente.instrucoes && (
                            <div className="bg-mellow-yellow-50 p-3 rounded-xl flex items-start gap-2 border border-mellow-yellow-100/50">
                                <AlertTriangle className="w-4 h-4 text-mellow-yellow-600 shrink-0 mt-0.5" />
                                <span className="text-sm text-cosy-brown-700 font-medium">{ride.cliente.instrucoes}</span>
                            </div>
                        )}
                    </div>
                </div>

                {/* Tracking & Actions Column */}
                <div className="space-y-6">
                    {/* Itens do Pedido */}
                    <div className="bg-white rounded-[2rem] p-6 border border-cosy-brown-100/50 shadow-sm">
                        <h4 className="font-black text-cosy-brown-800 mb-4 font-delius text-lg">Itens do Pedido</h4>
                        <ul className="space-y-3">
                            {ride.itens.map((item, idx) => (
                                <li key={idx} className="flex items-center justify-between border-b border-cosy-brown-50 pb-2 last:border-0 last:pb-0">
                                    <span className="text-cosy-brown-600 text-sm font-medium">{item.nome}</span>
                                    <span className="font-bold text-cosy-brown-800 bg-cosy-brown-50 px-2.5 py-1 rounded-lg text-xs">x{item.qtd}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Action Card */}
                    <div className="bg-mellow-yellow-50 rounded-[2rem] p-6 border border-mellow-yellow-100/50 text-center shadow-sm">
                        <h4 className="font-black text-cosy-brown-800 mb-2">Próxima Ação</h4>
                        <p className="text-sm text-cosy-brown-500 mb-6 font-medium">
                            {ride.status === 'going_to_store' && "Desloque-se até a confeitaria e, ao chegar, confirme a coleta do pedido."}
                            {ride.status === 'picked_up' && "Inicie a rota até o cliente quando estiver com os itens seguros no veículo."}
                            {ride.status === 'delivering' && "Entregue o pedido ao cliente no endereço e finalize a corrida."}
                        </p>

                        <Button
                            className="w-full text-base py-4 font-black shadow-md"
                            variant={ride.status === 'delivering' ? 'primary' : 'secondary'}
                            onClick={handleNextStep}
                            loading={actionLoading}
                        >
                            {ride.status === 'going_to_store' && "Confirmar Chegada na Loja"}
                            {ride.status === 'picked_up' && "Iniciar Rota para Entrega"}
                            {ride.status === 'delivering' && "Confirmar Entrega ao Cliente"}
                        </Button>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default EntregasAtivas;
