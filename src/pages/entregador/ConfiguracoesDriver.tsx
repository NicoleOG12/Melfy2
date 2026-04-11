import React, { useState } from 'react';
import { Settings, Car, CreditCard, ShieldCheck } from 'lucide-react';
import { Input } from '../../components/ui';
import { useAuth } from '../../context/AuthContext';

const ConfiguracoesDriver: React.FC = () => {
    const { user } = useAuth();
    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        veiculo: user?.veiculo as string || '',
        placa: user?.placa as string || '',
        banco: 'Nubank',
        agencia: '0001',
        conta: '123456-7',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setTimeout(() => {
            alert('Configurações salvas com sucesso! ✅');
            setLoading(false);
        }, 800);
    };

    return (
        <div className="p-6 md:p-10 max-w-full mx-auto space-y-8">
            <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black font-delius text-cosy-brown-800 flex items-center gap-3">
                        <Settings className="w-8 h-8 text-mellow-yellow-500" />
                        Configurações da Conta
                    </h1>
                    <p className="text-cosy-brown-500 font-medium mt-1">Gerencie os dados do seu veículo e recebimentos.</p>
                </div>

                <button
                    type="button"
                    onClick={() => {
                        if (isEditing) {
                            setLoading(true);
                            setTimeout(() => {
                                setLoading(false);
                                setIsEditing(false);
                                alert('Configurações salvas com sucesso! ✨');
                            }, 800);
                        } else {
                            setIsEditing(true);
                        }
                    }}
                    disabled={loading}
                    className={`flex items-center justify-center gap-2 px-8 py-3 rounded-2xl font-black transition-all active:scale-95 shadow-sm whitespace-nowrap ${isEditing
                        ? 'bg-mellow-yellow-400 hover:bg-mellow-yellow-500 text-cosy-brown-800'
                        : 'bg-[#4A2014] hover:bg-[#5c2a1a] text-mellow-yellow-400'
                        } ${loading ? 'opacity-70 cursor-wait' : ''}`}
                >
                    {loading ? (
                        <Settings className="w-5 h-5 animate-spin" />
                    ) : isEditing ? (
                        <ShieldCheck className="w-5 h-5" />
                    ) : (
                        <Settings className="w-5 h-5" />
                    )}
                    {loading ? 'Salvando...' : isEditing ? 'Salvar Alterações' : 'Editar Informações'}
                </button>
            </header>

            <form onSubmit={handleSubmit} className="space-y-6">

                {/* Main Grid: Data & Vehicle */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
                    {/* Personal Data Section */}
                    <section className="bg-white rounded-[2.5rem] p-6 lg:p-8 border border-cosy-brown-100/50 shadow-sm relative overflow-hidden group flex flex-col h-full">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-sweet-pink/5 rounded-full -mr-12 -mt-12 blur-2xl" />
                        <div className="flex items-center gap-3 mb-6 border-b border-cosy-brown-50 pb-4">
                            <div className="w-9 h-9 rounded-xl bg-sweet-pink/10 flex items-center justify-center">
                                <CreditCard className="w-5 h-5 text-sweet-pink" />
                            </div>
                            <h2 className="text-lg font-black font-delius text-cosy-brown-800">Dados Pessoais</h2>
                        </div>

                        <div className="space-y-4 flex-1">
                            <div className="group/field">
                                <label className="block text-[10px] font-black uppercase tracking-widest text-cosy-brown-400 mb-1 ml-1 group-hover/field:text-sweet-pink transition-colors">Nome Completo</label>
                                <div className="w-full px-5 py-2.5 rounded-xl border-2 border-pink-50 bg-pink-50/20 text-cosy-brown-800 font-bold font-delius text-sm truncate">{user?.nome || 'Entregador Parceiro'}</div>
                            </div>
                            <div className="group/field">
                                <label className="block text-[10px] font-black uppercase tracking-widest text-cosy-brown-400 mb-1 ml-1">Email</label>
                                <div className="w-full px-5 py-2.5 rounded-xl border-2 border-pink-50 bg-pink-50/20 text-cosy-brown-800 font-bold lowercase truncate text-sm">{user?.email || 'contato@melfy.com'}</div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="group/field">
                                    <label className="block text-[10px] font-black uppercase tracking-widest text-cosy-brown-400 mb-1 ml-1">CPF</label>
                                    <div className="w-full px-5 py-2.5 rounded-xl border-2 border-pink-50 bg-pink-50/20 text-cosy-brown-800 font-bold text-xs truncate">000.000.000-00</div>
                                </div>
                                <div className="group/field">
                                    <label className="block text-[10px] font-black uppercase tracking-widest text-cosy-brown-400 mb-1 ml-1">Telefone</label>
                                    <div className="w-full px-5 py-2.5 rounded-xl border-2 border-pink-50 bg-pink-50/20 text-cosy-brown-800 font-bold text-xs truncate">(00) 90000-0000</div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Veículo Section */}
                    <section className="bg-white rounded-[2.5rem] p-6 lg:p-8 border border-cosy-brown-100/50 shadow-sm flex flex-col h-full">
                        <div className="flex items-center gap-3 mb-6 border-b border-cosy-brown-50 pb-4">
                            <div className="w-9 h-9 rounded-xl bg-mellow-yellow-100 flex items-center justify-center">
                                <Car className="w-5 h-5 text-mellow-yellow-600" />
                            </div>
                            <h2 className="text-lg font-black font-delius text-cosy-brown-800">Seu Transporte</h2>
                        </div>

                        <div className="space-y-4 flex-1">
                            <div>
                                <label className="block text-[10px] font-black uppercase tracking-widest text-cosy-brown-400 mb-1 ml-1 group-hover/field:text-sweet-pink transition-colors">Tipo de Veículo</label>
                                <select
                                    name="veiculo"
                                    value={formData.veiculo}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                    className="w-full bg-white border-2 border-mellow-yellow-100 focus:border-mellow-yellow-400 rounded-xl p-3 text-sm font-bold h-[2.75rem] transition-all outline-none disabled:opacity-70 disabled:cursor-not-allowed"
                                >
                                    <option value="">Selecione...</option>
                                    <option value="moto">🛵 Moto</option>
                                    <option value="bicicleta">🚲 Bicicleta</option>
                                    <option value="carro">🚗 Carro</option>
                                </select>
                            </div>

                            {(formData.veiculo === 'moto' || formData.veiculo === 'carro') && (
                                <Input
                                    label="Placa"
                                    name="placa"
                                    value={formData.placa}
                                    onChange={handleChange}
                                    placeholder="ABC-1234"
                                    disabled={!isEditing}
                                    className="font-bold font-delius text-base border-2 border-mellow-yellow-100 focus:border-mellow-yellow-400 rounded-xl p-3 h-[2.75rem] disabled:opacity-70 disabled:cursor-not-allowed"
                                />
                            )}

                            <div className="mt-auto bg-[#4A2014]/5 p-3 rounded-xl flex items-start gap-3 border border-[#4A2014]/10">
                                <ShieldCheck className="w-4 h-4 text-[#4A2014]/40 shrink-0 mt-0.5" />
                                <p className="text-[10px] text-cosy-brown-600 font-medium leading-tight">Mantenha seus dados de transporte sempre atualizados para facilitar a identificação.</p>
                            </div>
                        </div>
                    </section>
                </div>

                {/* Bancária Section - Full Width but matching weight */}
                <section className="bg-[#4A2014] rounded-[2.5rem] p-6 lg:p-8 shadow-xl border border-[#5c2a1a] relative overflow-hidden group">
                    <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-mellow-yellow-400/5 rounded-full blur-3xl" />
                    <div className="flex items-center gap-3 mb-6 border-b border-[#5c2a1a] pb-4">
                        <div className="w-9 h-9 rounded-xl bg-mellow-yellow-400/20 flex items-center justify-center">
                            <CreditCard className="w-5 h-5 text-mellow-yellow-400" />
                        </div>
                        <h2 className="text-lg font-black font-delius text-mellow-yellow-400">Dados para Repasse</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="group/field">
                            <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-mellow-yellow-300/40 mb-1.5 ml-1">Instituição</label>
                            <Input
                                name="banco"
                                value={formData.banco}
                                onChange={handleChange}
                                placeholder="Nome do Banco"
                                disabled={!isEditing}
                                className="bg-[#3a1a10]/50 border-2 border-[#5c2a1a] focus:border-mellow-yellow-400 text-white font-bold rounded-xl p-2.5 text-sm h-[2.5rem] disabled:opacity-50 disabled:cursor-not-allowed"
                            />
                        </div>
                        <div className="group/field">
                            <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-mellow-yellow-300/40 mb-1.5 ml-1">Agência</label>
                            <Input
                                name="agencia"
                                value={formData.agencia}
                                onChange={handleChange}
                                placeholder="0001"
                                disabled={!isEditing}
                                className="bg-[#3a1a10]/50 border-2 border-[#5c2a1a] focus:border-mellow-yellow-400 text-white font-bold text-center rounded-xl p-2.5 text-sm h-[2.5rem] disabled:opacity-50 disabled:cursor-not-allowed"
                            />
                        </div>
                        <div className="group/field">
                            <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-mellow-yellow-300/40 mb-1.5 ml-1">Conta + Dígito</label>
                            <Input
                                name="conta"
                                value={formData.conta}
                                onChange={handleChange}
                                placeholder="123456-7"
                                disabled={!isEditing}
                                className="bg-[#3a1a10]/50 border-2 border-[#5c2a1a] focus:border-mellow-yellow-400 text-white font-bold rounded-xl p-2.5 text-sm h-[2.5rem] disabled:opacity-50 disabled:cursor-not-allowed"
                            />
                        </div>
                    </div>
                </section>

            </form>
        </div>
    );
};

export default ConfiguracoesDriver;
