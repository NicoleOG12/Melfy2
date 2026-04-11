import React from 'react';
import { History, TrendingUp, Calendar, ArrowUpRight, CheckCircle2 } from 'lucide-react';

const MOCK_HISTORY = [
    { id: 'RIDE-099', data: '2023-10-26T14:30:00Z', valor: 15.50, distancia: '4.2 km', tempo: '18 min', status: 'completed' },
    { id: 'RIDE-098', data: '2023-10-26T11:15:00Z', valor: 8.00, distancia: '1.5 km', tempo: '8 min', status: 'completed' },
    { id: 'RIDE-097', data: '2023-10-25T16:45:00Z', valor: 22.00, distancia: '6.8 km', tempo: '30 min', status: 'completed' },
    { id: 'RIDE-096', data: '2023-10-25T10:20:00Z', valor: 12.50, distancia: '3.1 km', tempo: '15 min', status: 'completed' },
];

const HistoricoEntregas: React.FC = () => {
    const formatMoney = (val: number) =>
        new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }).format(date);
    };

    const totalGanhos = MOCK_HISTORY.reduce((acc, curr) => acc + curr.valor, 0);

    return (
        <div className="p-6 md:p-10 max-w-5xl mx-auto space-y-8">
            <header>
                <h1 className="text-3xl font-black font-delius text-cosy-brown-800 flex items-center gap-3">
                    <History className="w-8 h-8 text-mellow-yellow-500" />
                    Histórico de Ganhos
                </h1>
                <p className="text-cosy-brown-500 font-medium mt-1">Acompanhe seu desempenho e as entregas realizadas.</p>
            </header>

            {/* Resumo Financeiro */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white rounded-[2rem] p-6 border border-cosy-brown-100/50 shadow-sm relative overflow-hidden">
                    <div className="absolute -right-4 -top-4 w-24 h-24 bg-green-500/10 rounded-full blur-xl" />
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 bg-green-50 text-green-600 rounded-xl flex items-center justify-center">
                            <TrendingUp className="w-6 h-6" />
                        </div>
                        <span className="font-bold text-cosy-brown-600">Ganhos (Semana)</span>
                    </div>
                    <span className="text-4xl font-black text-green-600 block mb-1">{formatMoney(totalGanhos)}</span>
                    <span className="text-sm font-bold text-cosy-brown-400 flex items-center gap-1">
                        <ArrowUpRight className="w-3 h-3 text-green-500" /> +12% que a semana anterior
                    </span>
                </div>

                <div className="bg-white rounded-[2rem] p-6 border border-cosy-brown-100/50 shadow-sm">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 bg-mellow-yellow-50 text-mellow-yellow-600 rounded-xl flex items-center justify-center">
                            <CheckCircle2 className="w-6 h-6" />
                        </div>
                        <span className="font-bold text-cosy-brown-600">Entregas Concluídas</span>
                    </div>
                    <span className="text-4xl font-black text-cosy-brown-800 block mb-1">{MOCK_HISTORY.length}</span>
                    <span className="text-sm font-bold text-cosy-brown-400">Nesta semana</span>
                </div>

                <div className="bg-white rounded-[2rem] p-6 border border-cosy-brown-100/50 shadow-sm">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center">
                            <Calendar className="w-6 h-6" />
                        </div>
                        <span className="font-bold text-cosy-brown-600">Tempo Online</span>
                    </div>
                    <span className="text-4xl font-black text-cosy-brown-800 block mb-1">12h</span>
                    <span className="text-sm font-bold text-cosy-brown-400">Nesta semana</span>
                </div>
            </div>

            {/* Tabela de Histórico */}
            <div className="bg-white rounded-[2rem] border border-cosy-brown-100/50 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-cosy-brown-50">
                    <h3 className="font-black text-lg text-cosy-brown-800 font-delius">Últimas Corridas</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-mellow-yellow-50">
                                <th className="py-4 px-6 font-bold text-cosy-brown-600 text-sm">Data</th>
                                <th className="py-4 px-6 font-bold text-cosy-brown-600 text-sm">ID Pedido</th>
                                <th className="py-4 px-6 font-bold text-cosy-brown-600 text-sm">Distância/Tempo</th>
                                <th className="py-4 px-6 font-bold text-cosy-brown-600 text-sm text-right">Valor</th>
                            </tr>
                        </thead>
                        <tbody>
                            {MOCK_HISTORY.map((ride) => (
                                <tr key={ride.id} className="border-b border-cosy-brown-50 hover:bg-mellow-yellow-50/50 transition-colors">
                                    <td className="py-4 px-6 text-cosy-brown-800 font-medium">
                                        {formatDate(ride.data)}
                                    </td>
                                    <td className="py-4 px-6">
                                        <span className="bg-cosy-brown-100 text-cosy-brown-700 font-bold px-2 py-1 rounded text-xs">{ride.id}</span>
                                    </td>
                                    <td className="py-4 px-6 text-cosy-brown-500 font-medium">
                                        {ride.distancia} • {ride.tempo}
                                    </td>
                                    <td className="py-4 px-6 font-black text-green-600 text-right">
                                        {formatMoney(ride.valor)}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default HistoricoEntregas;
