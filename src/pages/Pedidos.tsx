import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Clock, CheckCircle, Package, RotateCcw, Navigation } from 'lucide-react';
import { Button, LiveMap } from '../components/ui';


// Dados fictícios para demonstração
const PEDIDOS_ATIVOS = [
    {
        id: 'MFY-2025-001',
        status: 'Em preparo',
        statusColor: 'bg-mellow-yellow-400 text-cosy-brown-800',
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
        statusColor: 'bg-sweet-pink/20 text-sweet-pink',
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

// Passos do progresso do pedido
const STEPS = ['Pedido recebido', 'Em preparo', 'Saiu para entrega', 'Entregue'];

const Pedidos: React.FC = () => {
    const [tab, setTab] = useState<'ativos' | 'historico'>('ativos');

    return (
        <main className="min-h-screen bg-mellow-yellow-50 pb-20">
            <div className="container mx-auto px-5 mt-6 max-w-3xl">

                {/* Header */}
                <div className="bg-white rounded-[2.5rem] border border-cosy-brown-100/50 shadow-sm p-8 mb-6">
                    <h1 className="text-3xl font-black text-cosy-brown-700 font-delius mb-1">Meus Pedidos</h1>
                    <p className="text-sm text-cosy-brown-400">Acompanhe seus pedidos ativos e veja seu histórico.</p>

                    {/* Tabs */}
                    <div className="relative flex bg-mellow-yellow-100 rounded-2xl p-1 mt-6">
                        <div
                            className="absolute top-1 bottom-1 rounded-xl bg-white shadow-sm transition-all duration-300"
                            style={{ width: 'calc(50% - 4px)', left: tab === 'ativos' ? '4px' : 'calc(50%)' }}
                        />
                        {[['ativos', 'Em andamento'], ['historico', 'Histórico']].map(([key, label]) => (
                            <button
                                key={key}
                                onClick={() => setTab(key as 'ativos' | 'historico')}
                                className={`relative z-10 flex-1 py-2.5 text-sm font-bold rounded-xl transition-colors duration-300 ${tab === key ? 'text-cosy-brown-700' : 'text-cosy-brown-400'}`}
                            >
                                {label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Ativos */}
                {tab === 'ativos' && (
                    <div className="flex flex-col gap-6">
                        {PEDIDOS_ATIVOS.map(p => (
                            <div key={p.id} className="bg-white rounded-[2.5rem] border border-cosy-brown-100/50 shadow-sm overflow-hidden">
                                {/* Product header */}
                                <div className="flex items-center gap-4 p-6 border-b border-mellow-yellow-50">
                                    <img src={p.imgProduto} alt={p.produto} className="w-16 h-16 rounded-2xl object-cover border border-cosy-brown-100" />
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2 mb-1">
                                            <img src={p.lojaImg} alt={p.loja} className="w-5 h-5 rounded-full object-cover" />
                                            <span className="text-xs font-black text-cosy-brown-500">{p.loja}</span>
                                        </div>
                                        <p className="font-black text-cosy-brown-700 leading-tight">{p.produto}</p>
                                        <p className="text-xs text-cosy-brown-400">{p.descricao}</p>
                                    </div>
                                    <div className="text-right shrink-0">
                                        <p className="font-black text-cosy-brown-700">{p.total}</p>
                                        <p className="text-xs text-cosy-brown-400">{p.id}</p>
                                    </div>
                                </div>

                                {/* Progress bar */}
                                <div className="p-6">
                                    <div className="flex items-center justify-between mb-3">
                                        <span className={`text-xs font-black px-3 py-1 rounded-full ${p.statusColor}`}>{p.status}</span>
                                        <div className="flex items-center gap-1.5 text-cosy-brown-400 text-xs">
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
                                                        <div className={`w-7 h-7 rounded-full flex items-center justify-center transition-all ${done ? (active ? 'bg-sweet-pink text-white shadow-md shadow-sweet-pink/30' : 'bg-green-400 text-white') : 'bg-mellow-yellow-100 text-cosy-brown-300'}`}>
                                                            {done && !active ? <CheckCircle className="w-4 h-4" /> : <Package className="w-3.5 h-3.5" />}
                                                        </div>
                                                        <span className={`text-[9px] font-bold text-center leading-tight max-w-[52px] ${done ? 'text-cosy-brown-600' : 'text-cosy-brown-300'}`}>{step}</span>
                                                    </div>
                                                    {i < STEPS.length - 1 && (
                                                        <div className={`flex-1 h-0.5 mb-4 transition-all ${i < idx ? 'bg-green-300' : 'bg-mellow-yellow-100'}`} />
                                                    )}
                                                </React.Fragment>
                                            );
                                        })}
                                    </div>

                                    {/* Map rendering for active deliveries */}
                                    {(p.status === 'Saiu para entrega' || p.status === 'Em preparo') && (
                                        <div className="mt-6 flex flex-col gap-4">
                                            <div className="h-40 w-full rounded-3xl p-1 bg-white border border-mellow-yellow-100/50 shadow-sm relative z-0 overflow-hidden">
                                                <LiveMap
                                                    origin={[-23.5505, -46.6333]}
                                                    destination={[-23.5615, -46.6550]}
                                                    currentPosition={[-23.5550, -46.6400]}
                                                />
                                            </div>
                                            <Link to={`/perfil/pedido/${p.id}`} className="w-full">
                                                <Button variant="secondary" className="w-full py-3 font-black text-sm flex items-center justify-center gap-2">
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
                            <div className="bg-white rounded-[2.5rem] border border-cosy-brown-100/50 shadow-sm p-12 text-center">
                                <ShoppingBag className="w-12 h-12 text-cosy-brown-200 mx-auto mb-4" />
                                <p className="font-black text-cosy-brown-500 mb-2">Nenhum pedido ativo</p>
                                <p className="text-sm text-cosy-brown-400 mb-6">Que tal pedir um docinho agora? 🍰</p>
                                <Link to="/doces"><Button variant="pink">Explorar doces</Button></Link>
                            </div>
                        )}
                    </div>
                )}

                {/* Histórico */}
                {tab === 'historico' && (
                    <div className="flex flex-col gap-4">
                        {HISTORICO.map(h => (
                            <div key={h.id} className="bg-white rounded-[2rem] border border-cosy-brown-100/50 shadow-sm p-5 flex items-center gap-4">
                                <div className="w-10 h-10 rounded-2xl bg-mellow-yellow-50 flex items-center justify-center shrink-0">
                                    <CheckCircle className="w-5 h-5 text-green-400" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-0.5">
                                        <span className="text-xs font-black text-cosy-brown-500">{h.loja}</span>
                                        <span className="text-cosy-brown-200">·</span>
                                        <span className="text-[10px] text-cosy-brown-400">{h.data}</span>
                                    </div>
                                    <p className="font-black text-cosy-brown-700 text-sm leading-tight">{h.produto}</p>
                                    <p className="text-xs text-cosy-brown-400">{h.qtd}x · {h.total}</p>
                                </div>
                                <button className="flex items-center gap-1.5 text-xs font-black text-sweet-pink hover:text-pink-600 transition-colors shrink-0">
                                    <RotateCcw className="w-3.5 h-3.5" /> Repetir
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </main>
    );
};

export default Pedidos;
