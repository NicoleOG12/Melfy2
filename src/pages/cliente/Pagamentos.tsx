import React, { useState } from 'react';
import { CreditCard, Plus, Trash2, Check, ShieldCheck } from 'lucide-react';
import { Input, Button, Modal } from '../../components/ui';

interface Cartao {
    id: number;
    bandeira: 'Visa' | 'Mastercard' | 'Elo' | 'Pix';
    final: string;
    titular: string;
    validade: string;
    principal?: boolean;
}

const MOCK_CARTOES: Cartao[] = [
    { id: 1, bandeira: 'Visa', final: '4242', titular: 'Ana Cliente', validade: '12/27', principal: true },
];

const BANDEIRA_COLOR: Record<string, string> = {
    Visa: 'from-blue-500 to-blue-700',
    Mastercard: 'from-orange-500 to-red-600',
    Elo: 'from-yellow-500 to-yellow-700',
    Pix: 'from-teal-400 to-teal-600',
};

const EMPTY_FORM: { bandeira: Cartao['bandeira']; numero: string; titular: string; validade: string; cvv: string } = { bandeira: 'Visa', numero: '', titular: '', validade: '', cvv: '' };

const Pagamentos: React.FC = () => {
    const [cartoes, setCartoes] = useState<Cartao[]>(MOCK_CARTOES);
    const [showModal, setShowModal] = useState(false);
    const [form, setForm] = useState(EMPTY_FORM);

    const set = (field: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
        setForm(prev => ({ ...prev, [field]: e.target.value }));

    const handleSave = () => {
        const final = form.numero.replace(/\s/g, '').slice(-4) || '****';
        setCartoes(prev => [...prev, {
            id: Date.now(),
            bandeira: form.bandeira,
            final,
            titular: form.titular,
            validade: form.validade,
        }]);
        setShowModal(false);
        setForm(EMPTY_FORM);
    };

    const handleDelete = (id: number) => setCartoes(prev => prev.filter(c => c.id !== id));

    const formatCard = (v: string) => v.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim().slice(0, 19);

    return (
        <div>
            <div className="bg-white rounded-[2.5rem] border border-cosy-brown-100/50 shadow-sm p-8 mb-6">
                <div className="flex items-start justify-between flex-wrap gap-4">
                    <div>
                        <h1 className="text-2xl font-black text-cosy-brown-700 font-delius mb-1">Formas de Pagamento</h1>
                        <p className="text-sm text-cosy-brown-400">Seus cartões e métodos de pagamento salvos.</p>
                    </div>
                    <Button variant="pink" size="sm" onClick={() => setShowModal(true)}>
                        <Plus className="w-4 h-4 mr-2" /> Adicionar cartão
                    </Button>
                </div>
            </div>

            {/* PIX */}
            <div className="bg-white rounded-[2rem] border border-cosy-brown-100/50 shadow-sm p-6 mb-4">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center text-white font-black text-sm shrink-0">
                        PIX
                    </div>
                    <div className="flex-1">
                        <p className="font-black text-cosy-brown-700 text-sm">Pix</p>
                        <p className="text-xs text-cosy-brown-400">Instantâneo, sem taxas</p>
                    </div>
                    <ShieldCheck className="w-4 h-4 text-teal-500" />
                </div>
            </div>

            {/* Cards */}
            <div className="flex flex-col gap-4">
                {cartoes.map(c => (
                    <div key={c.id} className="bg-white rounded-[2rem] border border-cosy-brown-100/50 shadow-sm p-6">
                        <div className="flex items-center gap-4">
                            {/* Mini card visual */}
                            <div className={`w-12 h-8 rounded-xl bg-gradient-to-br ${BANDEIRA_COLOR[c.bandeira]} flex items-center justify-center shrink-0`}>
                                <CreditCard className="w-4 h-4 text-white" />
                            </div>
                            <div className="flex-1">
                                <div className="flex items-center gap-2 mb-0.5">
                                    <span className="font-black text-cosy-brown-700 text-sm">{c.bandeira} •••• {c.final}</span>
                                    {c.principal && <span className="text-[10px] font-black uppercase tracking-widest bg-mellow-yellow-100 text-mellow-yellow-700 px-2 py-0.5 rounded-full">Principal</span>}
                                </div>
                                <p className="text-xs text-cosy-brown-400">{c.titular} · Vence {c.validade}</p>
                            </div>
                            <button onClick={() => handleDelete(c.id)} className="p-2 rounded-xl hover:bg-pink-50 text-cosy-brown-400 hover:text-sweet-pink transition-colors">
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
                title="Novo Cartão"
                size="sm"
            >
                {/* Bandeira */}
                <div className="mb-4">
                    <label className="block text-xs font-black uppercase tracking-widest text-cosy-brown-400 mb-1.5">Bandeira</label>
                    <div className="flex gap-2">
                        {(['Visa', 'Mastercard', 'Elo'] as const).map(b => (
                            <button
                                key={b}
                                type="button"
                                onClick={() => setForm(p => ({ ...p, bandeira: b as Cartao['bandeira'] }))}
                                className={`flex-1 py-2.5 rounded-2xl text-xs font-black border-2 transition-all ${form.bandeira === b ? 'border-mellow-yellow-400 bg-mellow-yellow-50 text-cosy-brown-700' : 'border-cosy-brown-100 text-cosy-brown-400'}`}
                            >
                                {b}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="flex flex-col gap-4">
                    <Input
                        label="Número do cartão"
                        value={form.numero}
                        onChange={e => setForm(p => ({ ...p, numero: formatCard(e.target.value) }))}
                        placeholder="0000 0000 0000 0000"
                        maxLength={19}
                    />
                    <Input label="Nome do titular" value={form.titular} onChange={set('titular')} placeholder="NOME SOBRENOME" />
                    <div className="grid grid-cols-2 gap-4">
                        <Input label="Validade" value={form.validade} onChange={set('validade')} placeholder="MM/AA" maxLength={5} />
                        <Input label="CVV" value={form.cvv} onChange={set('cvv')} placeholder="•••" maxLength={4} type="password" />
                    </div>
                </div>

                <div className="flex items-center gap-2 mt-4 text-xs text-cosy-brown-400 bg-mellow-yellow-50 rounded-2xl p-3">
                    <ShieldCheck className="w-4 h-4 text-teal-500 shrink-0" />
                    Seus dados são criptografados com segurança PCI-DSS.
                </div>

                <div className="flex gap-3 mt-6">
                    <Button variant="secondary" className="flex-1" onClick={() => setShowModal(false)}>Cancelar</Button>
                    <Button variant="pink" className="flex-1" onClick={handleSave}>
                        <Check className="w-4 h-4 mr-2" /> Salvar cartão
                    </Button>
                </div>
            </Modal>
        </div>
    );
};

export default Pagamentos;
