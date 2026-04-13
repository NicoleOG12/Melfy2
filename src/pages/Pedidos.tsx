import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Clock, CheckCircle, Package, RotateCcw, Navigation } from 'lucide-react';
import { Button, LiveMap } from '../components/index';

// Dados fictícios para demonstração
const PEDIDOS_ATIVOS = [
    {
        id: 'MFY-2025-001',
        status: 'Em preparo',
        statusColor: 'bg-[#FFD166]/20 text-[#4A2014]',
        loja: 'Da Bê',
        lojaImg: 'https://ui-avatars.com/api/?name=Da+Be&background=FFD166&color=4A2014',
        produto: 'Brigadeiros',
        descricao: 'Caixa com 6 brigadeiros artesanais',
        tempo: '~25 minutos',
        total: 'R$ 36,00',
        imgProduto: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=120&h=120&fit=crop',
    },
    {
        id: 'MFY-2025-002',
        status: 'Saiu para entrega',
        statusColor: 'bg-[#FFB6C1]/20 text-[#FFB6C1]',
        loja: 'Caseirinho',
        lojaImg: 'https://ui-avatars.com/api/?name=Caseirinho&background=FFB6C1&color=4A2014',
        produto: 'Cookies Recheados',
        descricao: 'Pack 6 unidades – chocolate',
        tempo: '~8 minutos',
        total: 'R$ 28,00',
        imgProduto: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=120&h=120&fit=crop',
    },
];

const HISTORICO = [
    { id: 'MFY-2024-098', loja: 'Caseirinho', produto: 'Cookies de Chocolate', data: '07/06/2025', total: 'R$ 6,00', qtd: 1 },
    { id: 'MFY-2024-075', loja: 'Barcelle', produto: 'Pudim', data: '05/06/2025', total: 'R$ 70,00', qtd: 1 },
    { id: 'MFY-2024-062', loja: 'Dama', produto: 'Mini Sonhos', data: '20/05/2025', total: 'R$ 2,50', qtd: 3 },
    { id: 'MFY-2024-041', loja: 'Da Bê', produto: 'Cheesecake de Morango', data: '13/05/2025', total: 'R$ 163,00', qtd: 1 },
    { id: 'MFY-2024-029', loja: 'Dama', produto: 'Pavê de Chocolates', data: '04/04/2025', total: 'R$ 16,00', qtd: 1 },
];

const STEPS = ['Pedido recebido', 'Em preparo', 'Saiu para entrega', 'Entregue'];

const Pedidos: React.FC = () => {
    const [tab, setTab] = useState<'ativos' | 'historico'>('ativos');

    return (
        <div className="animate-in fade-in duration-700 pt-10 pb-20 max-w-[1200px] mx-auto px-5 font-sans min-h-screen">
            <div className="container mx-auto px-5 max-w-2xl">
                <h1 className="text-3xl font-black text-[#4A2014] font-delius mb-8">Meus Pedidos</h1>

                {/* Tabs */}
                <div className="flex bg-[#FFF3E0] p-1 rounded-2xl mb-8">
                    <button
                        onClick={() => setTab('ativos')}
                        className={`flex-1 py-2.5 text-sm font-black rounded-xl transition-all ${tab === 'ativos' ? 'bg-white text-[#6B3F2A] shadow-sm' : 'text-[#BA8540]'}`}
                    >
                        Em andamento
                    </button>
                    <button
                        onClick={() => setTab('historico')}
                        className={`flex-1 py-2.5 text-sm font-black rounded-xl transition-all ${tab === 'historico' ? 'bg-white text-[#6B3F2A] shadow-sm' : 'text-[#BA8540]'}`}
                    >
                        Histórico
                    </button>
                </div>

                {/* Ativos */}
                {tab === 'ativos' && (
                    <div className="flex flex-col gap-6">
                        {PEDIDOS_ATIVOS.map(p => (
                            <div key={p.id} className="bg-white rounded-[2.5rem] border border-[#ebd9c1]/50 shadow-sm overflow-hidden">
                                {/* Product header */}
                                <div className="flex items-center gap-4 p-6 border-b border-[#FFF3E0]">
                                    <img src={p.imgProduto} alt={p.produto} className="w-16 h-16 rounded-2xl object-cover border border-[#ebd9c1]" />
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2 mb-1">
                                            <img src={p.lojaImg} alt={p.loja} className="w-5 h-5 rounded-full object-cover" />
                                            <span className="text-xs font-black text-[#BA8540]">{p.loja}</span>
                                        </div>
                                        <p className="font-black text-[#4A2014] font-delius leading-tight">{p.produto}</p>
                                        <p className="text-xs text-[#6B3F2A] font-medium">{p.descricao}</p>
                                    </div>
                                    <div className="text-right shrink-0">
                                        <p className="font-black text-[#4A2014]">{p.total}</p>
                                        <p className="text-[10px] text-[#BA8540] font-bold">{p.id}</p>
                                    </div>
                                </div>

                                {/* Progress bar */}
                                <div className="p-6">
                                    <div className="flex items-center justify-between mb-3">
                                        <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider ${p.statusColor}`}>{p.status}</span>
                                        <div className="flex items-center gap-1.5 text-[#BA8540] text-xs font-bold">
                                            <Clock className="w-3.5 h-3.5" />
                                            {p.tempo}
                                        </div>
                                    </div>

                                    {/* Steps */}
                                    <div className="flex items-center gap-0">
                                        {STEPS.map((step, i) => {
                                            const idx = STEPS.indexOf(p.status);
                                            const done = i <= idx;
                                            const active = i === idx;
                                            return (
                                                <React.Fragment key={step}>
                                                    <div className="flex flex-col items-center gap-1.5 shrink-0">
                                                        <div className={`w-7 h-7 rounded-full flex items-center justify-center transition-all ${done ? (active ? 'bg-[#FFB6C1] text-white shadow-md shadow-[#FFB6C1]/30' : 'bg-green-400 text-white') : 'bg-[#FFF3E0] text-[#BA8540]'}`}>
                                                            {done && !active ? <CheckCircle className="w-4 h-4" /> : <Package className="w-3.5 h-3.5" />}
                                                        </div>
                                                        <span className={`text-[9px] font-bold text-center leading-tight max-w-[52px] ${done ? 'text-[#6B3F2A]' : 'text-[#BA8540]'}`}>{step}</span>
                                                    </div>
                                                    {i < STEPS.length - 1 && (
                                                        <div className={`flex-1 h-0.5 mb-4 transition-all ${i < idx ? 'bg-green-300' : 'bg-[#FFF3E0]'}`} />
                                                    )}
                                                </React.Fragment>
                                            );
                                        })}
                                    </div>

                                    {/* Map rendering for active deliveries */}
                                    {(p.status === 'Saiu para entrega' || p.status === 'Em preparo') && (
                                        <div className="mt-6 flex flex-col gap-4">
                                            <div className="h-44 w-full rounded-3xl p-1 bg-white border border-[#ebd9c1]/50 shadow-sm relative z-0 overflow-hidden">
                                                <LiveMap
                                                    origin={[-23.5505, -46.6333]}
                                                    destination={[-23.5615, -46.6550]}
                                                    currentPosition={[-23.5550, -46.6400]}
                                                />
                                            </div>
                                            <Link to={`/pedidos`} className="w-full">
                                                <Button variant="secondary" className="w-full py-4 rounded-2xl font-black text-sm flex items-center justify-center gap-2">
                                                    <Navigation className="w-4 h-4" />
                                                    Acompanhar em Tempo Real
                                                </Button>
                                            </Link>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}

                        {PEDIDOS_ATIVOS.length === 0 && (
                            <div className="bg-white rounded-[2.5rem] border border-[#ebd9c1]/50 shadow-sm p-12 text-center">
                                <ShoppingBag className="w-12 h-12 text-[#BA8540]/30 mx-auto mb-4" />
                                <p className="font-black text-[#6B3F2A] mb-2 font-delius text-lg">Nenhum pedido ativo</p>
                                <p className="text-sm text-[#BA8540] mb-6 font-medium">Que tal pedir um docinho agora? 🍰</p>
                                <Link to="/doces"><Button variant="pink" className="font-bold">Explorar doces</Button></Link>
                            </div>
                        )}
                    </div>
                )}

                {/* Histórico */}
                {tab === 'historico' && (
                    <div className="flex flex-col gap-4">
                        {HISTORICO.map(h => (
                            <div key={h.id} className="bg-white rounded-[2rem] border border-[#ebd9c1]/50 shadow-sm p-5 flex items-center gap-4">
                                <div className="w-10 h-10 rounded-2xl bg-[#FFF3E0] flex items-center justify-center shrink-0">
                                    <CheckCircle className="w-5 h-5 text-green-400" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-0.5">
                                        <span className="text-xs font-black text-[#BA8540]">{h.loja}</span>
                                        <span className="text-[#ebd9c1]">·</span>
                                        <span className="text-[10px] text-[#BA8540] font-bold">{h.data}</span>
                                    </div>
                                    <p className="font-black text-[#4A2014] font-delius text-sm leading-tight">{h.produto}</p>
                                    <p className="text-xs text-[#6B3F2A] font-medium">{h.qtd}x · {h.total}</p>
                                </div>
                                <button className="flex items-center gap-1.5 text-xs font-black text-[#FFB6C1] hover:text-[#FFB6C1]/80 transition-colors shrink-0 bg-transparent border-none cursor-pointer">
                                    <RotateCcw className="w-3.5 h-3.5" /> Repetir
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Pedidos;
