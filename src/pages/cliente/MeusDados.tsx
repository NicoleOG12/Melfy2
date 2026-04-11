import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Input } from '../../components/ui';
import { Button } from '../../components/ui';
import { Edit3, Save, X } from 'lucide-react';

const MeusDados: React.FC = () => {
    const { user } = useAuth();
    const [editing, setEditing] = useState(false);
    const [form, setForm] = useState({
        nome: (user?.nome as string) || '',
        email: (user?.email as string) || '',
        telefone: '',
        cpf: '',
        nascimento: '',
    });
    const [saved, setSaved] = useState(false);

    const set = (field: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
        setForm(prev => ({ ...prev, [field]: e.target.value }));

    const handleSave = () => {
        setSaved(true);
        setEditing(false);
        setTimeout(() => setSaved(false), 3000);
    };

    return (
        <div>
            {/* Header */}
            <div className="bg-white rounded-[2.5rem] border border-cosy-brown-100/50 shadow-sm p-8 mb-6">
                <div className="flex items-start justify-between flex-wrap gap-4">
                    <div>
                        <h1 className="text-2xl font-black text-cosy-brown-700 font-delius mb-1">Dados Pessoais</h1>
                        <p className="text-sm text-cosy-brown-400">Gerencie suas informações de contato e documentos.</p>
                    </div>
                    {!editing ? (
                        <Button variant="secondary" size="sm" onClick={() => setEditing(true)}>
                            <Edit3 className="w-4 h-4 mr-2" /> Editar
                        </Button>
                    ) : (
                        <div className="flex gap-2">
                            <Button variant="ghost" size="sm" onClick={() => setEditing(false)}>
                                <X className="w-4 h-4 mr-1" /> Cancelar
                            </Button>
                            <Button variant="pink" size="sm" onClick={handleSave}>
                                <Save className="w-4 h-4 mr-2" /> Salvar
                            </Button>
                        </div>
                    )}
                </div>

                {saved && (
                    <div className="mt-4 flex items-center gap-2 text-green-600 text-sm font-bold bg-green-50 rounded-2xl px-4 py-3">
                        ✓ Dados salvos com sucesso!
                    </div>
                )}
            </div>

            {/* Form */}
            <div className="bg-white rounded-[2.5rem] border border-cosy-brown-100/50 shadow-sm p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="md:col-span-2">
                        <Input
                            label="Nome completo"
                            value={form.nome}
                            onChange={set('nome')}
                            readOnly={!editing}
                            placeholder="Seu nome"
                        />
                    </div>
                    <Input
                        label="E-mail"
                        type="email"
                        value={form.email}
                        onChange={set('email')}
                        readOnly={!editing}
                        placeholder="seu@email.com"
                    />
                    <Input
                        label="Telefone"
                        type="tel"
                        value={form.telefone}
                        onChange={set('telefone')}
                        readOnly={!editing}
                        placeholder="(00) 00000-0000"
                    />
                    <Input
                        label="CPF"
                        value={form.cpf}
                        onChange={set('cpf')}
                        readOnly={!editing}
                        placeholder="000.000.000-00"
                    />
                    <Input
                        label="Data de Nascimento"
                        type="date"
                        value={form.nascimento}
                        onChange={set('nascimento')}
                        readOnly={!editing}
                    />
                </div>

                {/* Password section */}
                <div className="mt-8 pt-6 border-t border-mellow-yellow-100">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="font-bold text-cosy-brown-700 text-sm">Senha</p>
                            <p className="text-xs text-cosy-brown-400 mt-0.5">Última alteração: nunca</p>
                        </div>
                        <Button variant="ghost" size="sm">Alterar senha</Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MeusDados;
