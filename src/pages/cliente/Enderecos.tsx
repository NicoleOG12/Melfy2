import React, { useState } from 'react';
import { MapPin, Plus, Trash2, Edit3, Home, Briefcase, Check } from 'lucide-react';
import { Input, Button, Modal } from '../../components/ui';
import { CEPService } from '../../api/api.service';

interface Endereco {
    id: number;
    tipo: 'Residencial' | 'Comercial' | 'Outro';
    rua: string;
    numero: string;
    complemento: string;
    bairro: string;
    cidade: string;
    uf: string;
    cep: string;
    principal?: boolean;
}

const MOCK_ENDERECOS: Endereco[] = [
    {
        id: 1,
        tipo: 'Residencial',
        rua: 'Rua das Flores',
        numero: '123',
        complemento: 'Ap 45',
        bairro: 'Jardim Primavera',
        cidade: 'São Paulo',
        uf: 'SP',
        cep: '01234-567',
        principal: true,
    },
];

const TIPO_ICON: Record<string, React.ReactNode> = {
    Residencial: <Home className="w-4 h-4" />,
    Comercial: <Briefcase className="w-4 h-4" />,
    Outro: <MapPin className="w-4 h-4" />,
};

const EMPTY_FORM: { tipo: Endereco['tipo']; cep: string; rua: string; numero: string; complemento: string; bairro: string; cidade: string; uf: string } = {
    tipo: 'Residencial' as const,
    cep: '', rua: '', numero: '', complemento: '', bairro: '', cidade: '', uf: '',
};

const Enderecos: React.FC = () => {
    const [enderecos, setEnderecos] = useState<Endereco[]>(MOCK_ENDERECOS);
    const [showModal, setShowModal] = useState(false);
    const [editId, setEditId] = useState<number | null>(null);
    const [form, setForm] = useState(EMPTY_FORM);
    const [cepLoading, setCepLoading] = useState(false);

    const set = (field: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
        setForm(prev => ({ ...prev, [field]: e.target.value }));

    const handleCEP = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const raw = e.target.value.replace(/\D/g, '');
        const fmt = raw.length > 5 ? `${raw.slice(0, 5)}-${raw.slice(5, 8)}` : raw;
        setForm(prev => ({ ...prev, cep: fmt }));
        if (raw.length === 8) {
            setCepLoading(true);
            const addr = await CEPService.fetchAddress(raw);
            if (addr) setForm(prev => ({ ...prev, rua: addr.logradouro, bairro: addr.bairro, cidade: addr.localidade, uf: addr.uf }));
            setCepLoading(false);
        }
    };

    const openAdd = () => { setForm(EMPTY_FORM); setEditId(null); setShowModal(true); };
    const openEdit = (e: Endereco) => {
        setForm({ tipo: e.tipo, cep: e.cep, rua: e.rua, numero: e.numero, complemento: e.complemento, bairro: e.bairro, cidade: e.cidade, uf: e.uf });
        setEditId(e.id);
        setShowModal(true);
    };

    const handleSave = () => {
        if (editId !== null) {
            setEnderecos(prev => prev.map(e => e.id === editId ? { ...e, ...form } : e));
        } else {
            setEnderecos(prev => [...prev, { ...form, id: Date.now() }]);
        }
        setShowModal(false);
    };

    const handleDelete = (id: number) => setEnderecos(prev => prev.filter(e => e.id !== id));

    return (
        <div>
            <div className="bg-white rounded-[2.5rem] border border-cosy-brown-100/50 shadow-sm p-8 mb-6">
                <div className="flex items-start justify-between flex-wrap gap-4">
                    <div>
                        <h1 className="text-2xl font-black text-cosy-brown-700 font-delius mb-1">Endereços</h1>
                        <p className="text-sm text-cosy-brown-400">Gerencie seus endereços de entrega.</p>
                    </div>
                    <Button variant="pink" size="sm" onClick={openAdd}>
                        <Plus className="w-4 h-4 mr-2" /> Novo endereço
                    </Button>
                </div>
            </div>

            <div className="flex flex-col gap-4">
                {enderecos.length === 0 && (
                    <div className="bg-white rounded-[2.5rem] border border-cosy-brown-100/50 shadow-sm p-12 text-center">
                        <MapPin className="w-12 h-12 text-cosy-brown-200 mx-auto mb-4" />
                        <p className="text-cosy-brown-400 font-bold">Nenhum endereço cadastrado ainda.</p>
                    </div>
                )}

                {enderecos.map(e => (
                    <div key={e.id} className="bg-white rounded-[2rem] border border-cosy-brown-100/50 shadow-sm p-6 flex items-start gap-4">
                        <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${e.principal ? 'bg-mellow-yellow-400 text-cosy-brown-800' : 'bg-mellow-yellow-50 text-cosy-brown-500'}`}>
                            {TIPO_ICON[e.tipo]}
                        </div>
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                                <span className="font-black text-cosy-brown-700 text-sm">{e.tipo}</span>
                                {e.principal && <span className="text-[10px] font-black uppercase tracking-widest bg-mellow-yellow-100 text-mellow-yellow-700 px-2 py-0.5 rounded-full">Principal</span>}
                            </div>
                            <p className="text-sm text-cosy-brown-500 leading-relaxed">
                                {e.rua}, {e.numero}{e.complemento ? `, ${e.complemento}` : ''}<br />
                                {e.bairro} — {e.cidade}/{e.uf} · CEP {e.cep}
                            </p>
                        </div>
                        <div className="flex gap-2 shrink-0">
                            <button onClick={() => openEdit(e)} className="p-2 rounded-xl hover:bg-mellow-yellow-50 text-cosy-brown-400 hover:text-cosy-brown-700 transition-colors">
                                <Edit3 className="w-4 h-4" />
                            </button>
                            <button onClick={() => handleDelete(e.id)} className="p-2 rounded-xl hover:bg-pink-50 text-cosy-brown-400 hover:text-sweet-pink transition-colors">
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
                <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2">
                        <label className="block text-xs font-black uppercase tracking-widest text-cosy-brown-400 mb-1.5">Tipo</label>
                        <div className="flex gap-2">
                            {(['Residencial', 'Comercial', 'Outro'] as const).map(t => (
                                <button
                                    key={t}
                                    type="button"
                                    onClick={() => setForm(p => ({ ...p, tipo: t as Endereco['tipo'] }))}
                                    className={`flex-1 py-2.5 rounded-2xl text-xs font-black border-2 transition-all ${form.tipo === t ? 'border-mellow-yellow-400 bg-mellow-yellow-50 text-cosy-brown-700' : 'border-cosy-brown-100 text-cosy-brown-400 hover:border-mellow-yellow-200'}`}
                                >
                                    {t}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className="col-span-2">
                        <Input label="CEP" value={form.cep} onChange={handleCEP} placeholder="00000-000" maxLength={9} loading={cepLoading} />
                    </div>
                    <div className="col-span-2">
                        <Input label="Logradouro" value={form.rua} onChange={set('rua')} placeholder="Rua, Avenida..." readOnly={!!form.rua && !cepLoading} />
                    </div>
                    <Input label="Número" value={form.numero} onChange={set('numero')} placeholder="123" />
                    <Input label="Complemento" value={form.complemento} onChange={set('complemento')} placeholder="Apt, Bloco..." />
                    <Input label="Bairro" value={form.bairro} onChange={set('bairro')} placeholder="Bairro" readOnly={!!form.bairro} />
                    <Input label="Cidade" value={form.cidade} onChange={set('cidade')} placeholder="Cidade" readOnly={!!form.cidade} />
                </div>

                <div className="flex gap-3 mt-6">
                    <Button variant="secondary" className="flex-1" onClick={() => setShowModal(false)}>Cancelar</Button>
                    <Button variant="pink" className="flex-1" onClick={handleSave}>
                        <Check className="w-4 h-4 mr-2" /> {editId ? 'Salvar' : 'Adicionar'}
                    </Button>
                </div>
            </Modal>
        </div>
    );
};

export default Enderecos;
