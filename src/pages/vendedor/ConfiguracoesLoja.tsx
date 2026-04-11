import React, { useState } from 'react';
import { Camera, Save, Store, MapPin, Clock, Settings } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const ConfiguracoesLoja: React.FC = () => {
    const { user } = useAuth();

    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(false);

    const [storeInfo, setStoreInfo] = useState({
        nome: (user?.nomeLoja as string) || (user?.nome as string) || 'Minha Loja',
        descricao: 'A melhor confeitaria artesanal da cidade.',
    });

    const addressInfo = {
        cep: '12345-678',
        rua: 'Rua dos Doces',
        numero: '123',
        bairro: 'Centro',
        cidade: 'São Paulo',
        estado: 'SP'
    };

    const [deliveryInfo, setDeliveryInfo] = useState({
        tempoMin: '30',
        tempoMax: '50',
        taxaFixa: '5,00',
        gratisAcima: '100,00'
    });

    return (
        <div className="p-6 md:p-10 max-w-full mx-auto space-y-8 animate-in fade-in duration-700">
            {/* Header / Actions */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black text-[#5C3A21] font-delius mb-2">Configurações</h1>
                    <p className="text-cosy-brown-500 font-medium">Personalize a identidade e forma de trabalho da sua loja.</p>
                </div>

                <button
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
                        <Clock className="w-5 h-5 animate-spin" />
                    ) : isEditing ? (
                        <Save className="w-5 h-5" />
                    ) : (
                        <Settings className="w-5 h-5" />
                    )}
                    {loading ? 'Salvando...' : isEditing ? 'Salvar Alterações' : 'Editar Informações'}
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">

                {/* Left Column: Visuals & Payouts (Span 4 of 12) */}
                <div className="md:col-span-4 space-y-6 flex flex-col">
                    {/* Imagem de Capa */}
                    <div className="bg-white rounded-[2rem] border border-mellow-yellow-100 shadow-sm p-6 flex flex-col items-center text-center flex-1">
                        <h3 className="w-full text-left font-bold text-cosy-brown-800 mb-4 flex items-center gap-2">
                            <Store className="w-5 h-5 text-mellow-yellow-500" /> Identidade
                        </h3>

                        <div className="relative w-full aspect-video bg-mellow-yellow-100 rounded-2xl overflow-hidden mb-6 group cursor-pointer border-2 border-dashed border-mellow-yellow-300 hover:border-mellow-yellow-500 transition-colors">
                            <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/50 opacity-0 group-hover:opacity-100 backdrop-blur-sm transition-all text-cosy-brown-600">
                                <Camera className="w-8 h-8 mb-2" />
                                <span className="font-bold text-sm">Alterar Capa</span>
                            </div>
                        </div>

                        {/* Foto de Perfil */}
                        <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-mellow-yellow-200 to-mellow-yellow-400 border-4 border-white shadow-sm -mt-16 z-10 mx-auto flex items-center justify-center overflow-hidden group cursor-pointer">
                            {user?.pfp ? (
                                <img src={user.pfp as string} alt="Logo" className="w-full h-full object-cover" />
                            ) : (
                                <span className="text-3xl font-black text-cosy-brown-800 absolute">
                                    {(storeInfo.nome || 'L')[0].toUpperCase()}
                                </span>
                            )}
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                                <Camera className="w-6 h-6" />
                            </div>
                        </div>
                        <p className="text-xs text-cosy-brown-400 font-bold mt-4">Logo ideal: 400x400px</p>
                    </div>

                    {/* Payouts Section */}
                    <div className="bg-[#4A2014] rounded-[2rem] shadow-xl p-6 relative overflow-hidden group border border-[#5c2a1a] flex flex-col">
                        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-mellow-yellow-400/5 rounded-full blur-3xl" />
                        <h3 className="font-delius font-black text-mellow-yellow-400 mb-6 text-lg flex items-center gap-3">
                            <Clock className="w-5 h-5 text-mellow-yellow-400" />
                            Recebimentos
                        </h3>

                        <div className="space-y-4 flex-1">
                            <div className="group/field">
                                <label className="block text-[9px] font-black uppercase tracking-[0.2em] text-mellow-yellow-300/40 mb-1.5 ml-1">Banco</label>
                                <input
                                    type="text"
                                    defaultValue="Nubank"
                                    disabled={!isEditing}
                                    className="w-full px-4 py-2 rounded-xl border-2 border-[#5c2a1a] bg-[#3a1a10]/50 focus:outline-none focus:border-mellow-yellow-400 focus:bg-[#3a1a10] transition-all font-bold text-white text-sm shadow-inner disabled:opacity-50 disabled:cursor-not-allowed"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <div className="group/field">
                                    <label className="block text-[9px] font-black uppercase tracking-[0.2em] text-mellow-yellow-300/40 mb-1.5 ml-1">Agência</label>
                                    <input
                                        type="text"
                                        defaultValue="0001"
                                        disabled={!isEditing}
                                        className="w-full px-4 py-2 rounded-xl border-2 border-[#5c2a1a] bg-[#3a1a10]/50 focus:outline-none focus:border-mellow-yellow-400 focus:bg-[#3a1a10] transition-all font-bold text-white text-center text-sm shadow-inner disabled:opacity-50 disabled:cursor-not-allowed"
                                    />
                                </div>
                                <div className="group/field">
                                    <label className="block text-[9px] font-black uppercase tracking-[0.2em] text-mellow-yellow-300/40 mb-1.5 ml-1">Conta</label>
                                    <input
                                        type="text"
                                        defaultValue="1234567-8"
                                        disabled={!isEditing}
                                        className="w-full px-4 py-2 rounded-xl border-2 border-[#5c2a1a] bg-[#3a1a10]/50 focus:outline-none focus:border-mellow-yellow-400 focus:bg-[#3a1a10] transition-all font-bold text-white text-sm shadow-inner disabled:opacity-50 disabled:cursor-not-allowed"
                                    />
                                </div>
                            </div>
                        </div>

                        <p className="text-[9px] text-mellow-yellow-100/40 italic font-medium mt-4">
                            * Repasses automáticos para suas vendas.
                        </p>
                    </div>
                </div>

                {/* Right Column: Forms (Span 8 of 12) */}
                <div className="md:col-span-8 flex flex-col gap-6">

                    {/* Store Info */}
                    <div className="bg-white rounded-[2.5rem] border border-mellow-yellow-200/50 shadow-sm p-6 lg:p-8 relative overflow-hidden group flex flex-col">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-mellow-yellow-100/30 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-mellow-yellow-200/40 transition-colors duration-700" />
                        <h3 className="font-delius font-black text-cosy-brown-800 mb-6 text-xl flex items-center gap-3">
                            <Store className="w-6 h-6 text-mellow-yellow-500" />
                            Informações da Loja
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1">
                            <div className="group/field">
                                <label className="block text-[10px] font-black uppercase tracking-widest text-cosy-brown-400 mb-2 ml-1 group-hover/field:text-mellow-yellow-600 transition-colors">Nome da Loja</label>
                                <input
                                    type="text"
                                    value={storeInfo.nome}
                                    onChange={e => setStoreInfo({ ...storeInfo, nome: e.target.value })}
                                    disabled={!isEditing}
                                    className="w-full px-5 py-3 rounded-2xl border-2 border-mellow-yellow-100 bg-mellow-yellow-50/30 focus:outline-none focus:border-mellow-yellow-400 focus:bg-white transition-all font-delius font-bold text-cosy-brown-800 text-base shadow-inner disabled:opacity-70 disabled:cursor-not-allowed"
                                />
                            </div>
                            <div className="group/field">
                                <label className="block text-[10px] font-black uppercase tracking-widest text-cosy-brown-400 mb-2 ml-1 group-hover/field:text-mellow-yellow-600 transition-colors">Slogan/Vitrine</label>
                                <input
                                    type="text"
                                    value={storeInfo.descricao}
                                    onChange={e => setStoreInfo({ ...storeInfo, descricao: e.target.value })}
                                    disabled={!isEditing}
                                    className="w-full px-5 py-3 rounded-2xl border-2 border-mellow-yellow-100 bg-mellow-yellow-50/30 focus:outline-none focus:border-mellow-yellow-400 focus:bg-white transition-all font-medium text-cosy-brown-800 shadow-inner disabled:opacity-70 disabled:cursor-not-allowed"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1">
                        {/* Owner Info */}
                        <div className="bg-white rounded-[2.5rem] border border-sweet-pink/10 shadow-sm p-6 lg:p-8 relative overflow-hidden group flex flex-col h-full">
                            <div className="absolute top-0 right-0 w-24 h-24 bg-sweet-pink/5 rounded-full -mr-12 -mt-12 blur-2xl" />
                            <h3 className="font-delius font-black text-cosy-brown-800 mb-6 text-lg flex items-center gap-3">
                                <Camera className="w-5 h-5 text-sweet-pink" />
                                Proprietário
                            </h3>

                            <div className="space-y-4 flex-1">
                                <div className="group/field">
                                    <label className="block text-[10px] font-black uppercase tracking-widest text-cosy-brown-400 mb-1 ml-1 group-hover/field:text-sweet-pink transition-colors">Nome Completo</label>
                                    <div className="w-full px-5 py-3 rounded-2xl border-2 border-pink-50 bg-pink-50/20 text-cosy-brown-800 font-bold font-delius text-sm truncate">{user?.nome || 'Não informado'}</div>
                                </div>
                                <div className="group/field">
                                    <label className="block text-[10px] font-black uppercase tracking-widest text-cosy-brown-400 mb-1 ml-1">Contato/Email</label>
                                    <div className="w-full px-5 py-3 rounded-2xl border-2 border-pink-50 bg-pink-50/20 text-cosy-brown-800 font-bold lowercase truncate text-sm">{user?.email || 'contato@melfy.com'}</div>
                                </div>
                                <div className="group/field">
                                    <label className="block text-[10px] font-black uppercase tracking-widest text-cosy-brown-400 mb-1 ml-1">Documento (CPF/CNPJ)</label>
                                    <div className="w-full px-5 py-3 rounded-2xl border-2 border-pink-50 bg-pink-50/20 text-cosy-brown-800 font-bold text-sm">00.000.000/0001-00</div>
                                </div>
                            </div>
                        </div>

                        {/* Delivery & Address */}
                        <div className="bg-white rounded-[2.5rem] border border-mellow-yellow-100 shadow-sm p-6 lg:p-8 flex flex-col h-full">
                            <h3 className="font-delius font-black text-cosy-brown-800 mb-6 text-lg flex items-center gap-3">
                                <MapPin className="w-5 h-5 text-mellow-yellow-500" />
                                Logística
                            </h3>

                            <div className="space-y-4 flex-1">
                                <div className="group/field">
                                    <label className="block text-[10px] font-black uppercase tracking-widest text-cosy-brown-400 mb-1 ml-1">Tempo Médio Entrega</label>
                                    <div className="flex items-center gap-2">
                                        <input
                                            type="number"
                                            value={deliveryInfo.tempoMin}
                                            onChange={e => setDeliveryInfo({ ...deliveryInfo, tempoMin: e.target.value })}
                                            disabled={!isEditing}
                                            className="w-full px-4 py-2 rounded-xl border-2 border-mellow-yellow-100 bg-mellow-yellow-50/50 focus:outline-none focus:border-mellow-yellow-400 focus:bg-white transition-all font-bold text-cosy-brown-800 text-center text-sm disabled:opacity-70 disabled:cursor-not-allowed"
                                        />
                                        <span className="text-cosy-brown-300 font-bold">~</span>
                                        <input
                                            type="number"
                                            value={deliveryInfo.tempoMax}
                                            onChange={e => setDeliveryInfo({ ...deliveryInfo, tempoMax: e.target.value })}
                                            disabled={!isEditing}
                                            className="w-full px-4 py-2 rounded-xl border-2 border-mellow-yellow-100 bg-mellow-yellow-50/50 focus:outline-none focus:border-mellow-yellow-400 focus:bg-white transition-all font-bold text-cosy-brown-800 text-center text-sm disabled:opacity-70 disabled:cursor-not-allowed"
                                        />
                                        <span className="text-xs font-bold text-cosy-brown-400">min</span>
                                    </div>
                                </div>

                                <div className="bg-mellow-yellow-50/50 p-4 rounded-2xl border border-mellow-yellow-100 relative group/addr flex-1 flex flex-col justify-center">
                                    <p className="text-[10px] font-black uppercase tracking-widest text-mellow-yellow-600 mb-1">Endereço de Retirada</p>
                                    <p className="font-bold text-cosy-brown-800 text-sm truncate">{addressInfo.rua}, {addressInfo.numero}</p>
                                    <p className="text-[10px] text-cosy-brown-400">{addressInfo.bairro} — {addressInfo.cidade}/{addressInfo.estado}</p>
                                    <button className="absolute top-4 right-4 text-[9px] font-black uppercase tracking-widest text-[#4A2014] bg-mellow-yellow-400 px-2 py-1 rounded-lg shadow-sm hover:scale-105 active:scale-95 transition-transform opacity-0 group-hover/addr:opacity-100">Mudar</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default ConfiguracoesLoja;
