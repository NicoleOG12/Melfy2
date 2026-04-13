import React, { useState } from 'react';
import { MapPin, Plus, Trash2, Edit3, Briefcase, Home, Check } from 'lucide-react';
import { Button, Input, Modal } from '../../components';
import { CEPService } from '../../api/api.service';

interface Endereco {
    id: number;
    tipo: 'Residencial' | 'Comercial' | 'Outro';
    cep: string;
    rua: string;
    numero: string;
    complemento: string;
    bairro: string;
    cidade: string;
    uf: string;
    principal?: boolean;
}

const MOCK_ENDERECOS: Endereco[] = [
    {
        id: 1,
        tipo: 'Residencial',
        cep: '01310-100',
        rua: 'Avenida Paulista',
        numero: '1000',
        complemento: 'Apto 45',
        bairro: 'Bela Vista',
        cidade: 'São Paulo',
        uf: 'SP',
        principal: true
    }
];

const TIPO_ICON = {
    Residencial: <Home className="w-4 h-4" />,
    Comercial: <Briefcase className="w-4 h-4" />,
    Outro: <MapPin className="w-4 h-4" />,
};

const EMPTY_FORM = {
    tipo: 'Residencial' as const,
    cep: '', 
    rua: '', 
    numero: '', 
    complemento: '', 
    bairro: '', 
    cidade: '', 
    uf: '',
};

const Enderecos: React.FC = () => {
    const [enderecos, setEnderecos] = useState<Endereco[]>(MOCK_ENDERECOS);
    const [showModal, setShowModal] = useState(false);
    const [editId, setEditId] = useState<number | null>(null);
    const [form, setForm] = useState<Omit<Endereco, 'id' | 'principal'>>(EMPTY_FORM);
    const [cepLoading, setCepLoading] = useState(false);

    const setField = (field: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
        setForm(prev => ({ ...prev, [field]: e.target.value }));

    const handleCEP = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const raw = e.target.value.replace(/\D/g, '');
        const fmt = raw.length > 5 ? `${raw.slice(0, 5)}-${raw.slice(5, 8)}` : raw;
        setForm(prev => ({ ...prev, cep: fmt }));
        
        if (raw.length === 8) {
            setCepLoading(true);
            try {
                const addr = await CEPService.fetchAddress(raw);
                if (addr) {
                    setForm(prev => ({ 
                        ...prev, 
                        rua: addr.logradouro || '', 
                        bairro: addr.bairro || '', 
                        cidade: addr.localidade || '', 
                        uf: addr.uf || '' 
                    }));
                }
            } finally {
                setCepLoading(false);
            }
        }
    };

    const openAdd = () => { setForm(EMPTY_FORM); setEditId(null); setShowModal(true); };
    
    const openEdit = (e: Endereco) => {
        setForm({ 
            tipo: e.tipo, 
            cep: e.cep, 
            rua: e.rua, 
            numero: e.numero, 
            complemento: e.complemento, 
            bairro: e.bairro, 
            cidade: e.cidade, 
            uf: e.uf 
        });
        setEditId(e.id);
        setShowModal(true);
    };

    const handleSave = () => {
        if (editId !== null) {
            setEnderecos(prev => prev.map(e => e.id === editId ? { ...e, ...form } : e));
        } else {
            setEnderecos(prev => [...prev, { ...form, id: Date.now(), principal: prev.length === 0 }]);
        }
        setShowModal(false);
    };

    const handleDelete = (id: number) => setEnderecos(prev => prev.filter(e => e.id !== id));

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Header */}
            <div className="bg-white rounded-[2.5rem] border border-cosy-brown-100/50 shadow-sm p-8 mb-6">
                <div className="flex items-start justify-between flex-wrap gap-4">
                    <div>
                        <h1 className="text-2xl font-black text-cosy-brown-700 font-delius mb-1">Meus Endereços</h1>
                        <p className="text-sm text-cosy-brown-400 font-medium">Gerencie seus locais de entrega favoritos.</p>
                    </div>
                    <Button variant="pink" size="sm" onClick={openAdd} className="rounded-2xl">
                        <Plus className="w-4 h-4 mr-2" /> Novo endereço
                    </Button>
                </div>
            </div>

            {/* List */}
            <div className="flex flex-col gap-4">
                {enderecos.length === 0 && (
                    <div className="bg-white rounded-[2.5rem] border border-cosy-brown-100/50 shadow-sm p-12 text-center">
                        <MapPin className="w-12 h-12 text-cosy-brown-200 mx-auto mb-4" />
                        <p className="text-cosy-brown-400 font-bold">Nenhum endereço cadastrado ainda.</p>
                    </div>
                )}

                {enderecos.map(e => (
                    <div key={e.id} className="bg-white rounded-[2rem] border border-cosy-brown-100/50 shadow-sm p-6 flex items-start gap-4 hover:border-mellow-yellow-300 transition-colors group">
                        <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 transition-colors ${e.principal ? 'bg-mellow-yellow-400 text-cosy-brown-800' : 'bg-mellow-yellow-50 text-cosy-brown-500 group-hover:bg-mellow-yellow-100'}`}>
                            {TIPO_ICON[e.tipo]}
                        </div>
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                                <span className="font-black text-cosy-brown-700 text-sm">{e.tipo}</span>
                                {e.principal && (
                                    <span className="text-[10px] font-black uppercase tracking-widest bg-mellow-yellow-100 text-mellow-yellow-700 px-2 py-0.5 rounded-full">
                                        Principal
                                    </span>
                                )}
                            </div>
                            <p className="text-sm text-cosy-brown-500 leading-relaxed font-medium">
                                {e.rua}, {e.numero}{e.complemento ? `, ${e.complemento}` : ''}<br />
                                {e.bairro} — {e.cidade}/{e.uf} · CEP {e.cep}
                            </p>
                        </div>
                        <div className="flex gap-2 shrink-0">
                            <button 
                                onClick={() => openEdit(e)} 
                                className="p-2 rounded-xl hover:bg-mellow-yellow-100 text-cosy-brown-400 hover:text-cosy-brown-700 transition-all active:scale-90"
                            >
                                <Edit3 className="w-4 h-4" />
                            </button>
                            <button 
                                onClick={() => handleDelete(e.id)} 
                                className="p-2 rounded-xl hover:bg-red-50 text-cosy-brown-400 hover:text-red-500 transition-all active:scale-90"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Modal */}
            <Modal
                open={showModal}
                onClose={() => setShowModal(false)}
                title={editId ? 'Editar Endereço' : 'Novo Endereço'}
                size="md"
            >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="md:col-span-2">
                        <label className="block text-[10px] font-black uppercase tracking-widest text-cosy-brown-300 mb-1.5 ml-1">
                            Tipo de Endereço
                        </label>
                        <div className="flex gap-2">
                            {(['Residencial', 'Comercial', 'Outro'] as const).map(t => (
                                <button
                                    key={t}
                                    type="button"
                                    onClick={() => setForm(p => ({ ...p, tipo: t }))}
                                    className={`flex-1 py-3 rounded-2xl text-xs font-black border-2 transition-all ${
                                        form.tipo === t 
                                            ? 'border-mellow-yellow-400 bg-mellow-yellow-50 text-cosy-brown-700 shadow-sm' 
                                            : 'border-cosy-brown-100/50 text-cosy-brown-400 hover:border-mellow-yellow-200'
                                    }`}
                                >
                                    {t}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className="md:col-span-2">
                        <Input 
                            label="CEP" 
                            value={form.cep} 
                            onChange={handleCEP} 
                            placeholder="00000-000" 
                            maxLength={9} 
                            loading={cepLoading} 
                        />
                    </div>
                    <div className="md:col-span-2">
                        <Input 
                            label="Logradouro" 
                            value={form.rua} 
                            onChange={setField('rua')} 
                            placeholder="Rua, Avenida..." 
                            readOnly={!!form.rua && !cepLoading} 
                        />
                    </div>
                    <Input 
                        label="Número" 
                        value={form.numero} 
                        onChange={setField('numero')} 
                        placeholder="Ex: 123" 
                    />
                    <Input 
                        label="Complemento" 
                        value={form.complemento} 
                        onChange={setField('complemento')} 
                        placeholder="Apto, Bloco, etc." 
                    />
                    <Input 
                        label="Bairro" 
                        value={form.bairro} 
                        onChange={setField('bairro')} 
                        placeholder="Bairro" 
                        readOnly={!!form.bairro} 
                    />
                    <div className="grid grid-cols-3 gap-2">
                        <div className="col-span-2">
                            <Input 
                                label="Cidade" 
                                value={form.cidade} 
                                onChange={setField('cidade')} 
                                placeholder="Cidade" 
                                readOnly={!!form.cidade} 
                            />
                        </div>
                        <Input 
                            label="UF" 
                            value={form.uf} 
                            onChange={setField('uf')} 
                            placeholder="SP" 
                            readOnly={!!form.uf} 
                        />
                    </div>
                </div>

                <div className="flex gap-3 mt-8">
                    <Button variant="ghost" className="flex-1 rounded-2xl" onClick={() => setShowModal(false)}>
                        Cancelar
                    </Button>
                    <Button variant="pink" className="flex-1 rounded-2xl" onClick={handleSave}>
                        <Check className="w-4 h-4 mr-2" /> {editId ? 'Salvar Alterações' : 'Salvar Endereço'}
                    </Button>
                </div>
            </Modal>
        </div>
    );
};

export default Enderecos;
