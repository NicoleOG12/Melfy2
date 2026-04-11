import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { PackagePlus, MapPin, Store, Navigation, Clock, CheckCircle2 } from 'lucide-react';
import { Button } from '../../components/ui';

// Mock data for available rides
const MOCK_RIDES = [
    {
        id: 'RIDE-101',
        confeitaria: { nome: 'Melfy Doçuras', endereco: 'Rua das Flores, 123 - Centro' },
        cliente: { endereco: 'Av. Paulista, 1000 - Apto 45', distancia: '3.2 km' },
        valor: 12.50,
        itens: 3,
        tempoEstimado: '15 min',
    },
    {
        id: 'RIDE-102',
        confeitaria: { nome: 'Bolos e Cia', endereco: 'Rua Augusta, 500 - Consolação' },
        cliente: { endereco: 'Rua Oscar Freire, 200', distancia: '1.8 km' },
        valor: 8.00,
        itens: 1,
        tempoEstimado: '8 min',
    },
    {
        id: 'RIDE-103',
        confeitaria: { nome: 'Doces Sonhos', endereco: 'Alameda Santos, 300' },
        cliente: { endereco: 'Av. Brigadeiro Faria Lima, 2000', distancia: '5.5 km' },
        valor: 18.00,
        itens: 5,
        tempoEstimado: '25 min',
    }
];

const EntregasDisponiveis: React.FC = () => {
    const { user } = useAuth();
    const [rides, setRides] = useState(MOCK_RIDES);
    const [acceptingId, setAcceptingId] = useState<string | null>(null);

    const formatMoney = (val: number) =>
        new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);

    const handleAcceptRide = (id: string) => {
        setAcceptingId(id);
        // Simulate API call
        setTimeout(() => {
            setRides(prev => prev.filter(r => r.id !== id));
            setAcceptingId(null);
            // In a real app, this would route to /entregador/ativas
            alert(`Entrega ${id} aceita! Vá até a aba "Entregas Ativas".`);
        }, 1000);
    };

    return (
        <div className="p-6 md:p-10 max-w-5xl mx-auto space-y-8">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black font-delius text-cosy-brown-800 flex items-center gap-3">
                        <PackagePlus className="w-8 h-8 text-mellow-yellow-500" />
                        Aguardando Coleta
                    </h1>
                    <p className="text-cosy-brown-500 font-medium mt-1">
                        Olá, {user?.nome?.split(' ')[0] || 'Entregador'}! Aqui estão os pedidos prontos na sua região.
                    </p>
                </div>
                <div className="bg-white px-5 py-3 rounded-[1.5rem] border border-cosy-brown-100/50 shadow-sm flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                    <span className="font-bold text-cosy-brown-600 text-sm tracking-wide">Buscando chamados...</span>
                </div>
            </header>

            {rides.length === 0 ? (
                <div className="bg-white p-12 rounded-[2rem] border border-cosy-brown-100/50 flex flex-col items-center justify-center text-center space-y-4 shadow-sm">
                    <div className="w-20 h-20 bg-mellow-yellow-50 text-mellow-yellow-400 rounded-full flex items-center justify-center mb-2">
                        <Clock className="w-10 h-10" />
                    </div>
                    <h2 className="text-2xl font-black text-cosy-brown-700">Tudo limpo por aqui!</h2>
                    <p className="text-cosy-brown-500 max-w-md mx-auto">
                        Nenhum pedido aguardando coleta no momento. Fique online, nós avisaremos quando uma nova corrida aparecer.
                    </p>
                </div>
            ) : (
                <div className="grid gap-6">
                    {rides.map(ride => (
                        <div key={ride.id} className="bg-white rounded-[2rem] p-6 md:p-8 border border-cosy-brown-100/50 shadow-sm hover:shadow-md hover:border-mellow-yellow-200 transition-all duration-300 flex flex-col lg:flex-row gap-8 lg:items-center relative overflow-hidden group">

                            {/* Decorative accent */}
                            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-mellow-yellow-400 scale-y-0 group-hover:scale-y-100 transition-transform origin-bottom duration-300" />

                            <div className="flex-1 space-y-6">
                                {/* Route endpoints */}
                                <div className="space-y-4 relative">
                                    {/* Connection Line */}
                                    <div className="absolute left-4 top-6 bottom-4 w-0.5 bg-mellow-yellow-100 -z-0" />

                                    {/* Origem (Confeitaria) */}
                                    <div className="flex items-start gap-4 relative z-10">
                                        <div className="w-8 h-8 rounded-full bg-mellow-yellow-50 flex items-center justify-center shrink-0 border-2 border-white shadow-sm">
                                            <Store className="w-4 h-4 text-mellow-yellow-600" />
                                        </div>
                                        <div>
                                            <span className="text-[10px] font-black uppercase tracking-widest text-cosy-brown-400">Coleta</span>
                                            <p className="font-bold text-cosy-brown-800 line-clamp-1">{ride.confeitaria.nome}</p>
                                            <p className="text-sm text-cosy-brown-500 line-clamp-1">{ride.confeitaria.endereco}</p>
                                        </div>
                                    </div>

                                    {/* Destino (Cliente) */}
                                    <div className="flex items-start gap-4 relative z-10">
                                        <div className="w-8 h-8 rounded-full bg-green-50 flex items-center justify-center shrink-0 border-2 border-white shadow-sm">
                                            <MapPin className="w-4 h-4 text-green-600" />
                                        </div>
                                        <div>
                                            <span className="text-[10px] font-black uppercase tracking-widest text-cosy-brown-400">Entrega</span>
                                            <p className="font-bold text-cosy-brown-800 line-clamp-1">Cliente</p>
                                            <p className="text-sm text-cosy-brown-500 line-clamp-1">{ride.cliente.endereco}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Ride Meta Info & Action */}
                            <div className="flex flex-col sm:flex-row lg:flex-col items-center justify-between lg:items-end gap-6 lg:border-l border-cosy-brown-100/50 lg:pl-8 shrink-0">
                                <div className="flex gap-4 lg:w-full lg:justify-between w-full sm:w-auto">
                                    <div className="flex flex-col">
                                        <span className="text-[10px] font-black uppercase tracking-widest text-cosy-brown-400 text-left lg:text-right">Ganhos</span>
                                        <span className="text-3xl font-black text-green-600">{formatMoney(ride.valor)}</span>
                                    </div>

                                    <div className="flex flex-col lg:items-end justify-center border-l border-cosy-brown-100/50 pl-4">
                                        <div className="flex items-center gap-1.5 text-cosy-brown-600 font-bold text-sm">
                                            <Navigation className="w-4 h-4" />
                                            {ride.cliente.distancia}
                                        </div>
                                        <span className="text-[10px] font-bold text-cosy-brown-400">~ {ride.tempoEstimado}</span>
                                    </div>
                                </div>

                                <Button
                                    className="w-full lg:w-48 shadow-lg shadow-green-500/20 bg-green-500 hover:bg-green-600 text-white font-black text-sm h-12 flex items-center justify-center gap-2"
                                    onClick={() => handleAcceptRide(ride.id)}
                                    disabled={acceptingId === ride.id}
                                    loading={acceptingId === ride.id}
                                >
                                    {acceptingId === ride.id ? 'Aceitando...' : (
                                        <>
                                            <CheckCircle2 className="w-5 h-5" />
                                            Aceitar Corrida
                                        </>
                                    )}
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default EntregasDisponiveis;
