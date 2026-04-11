import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CEPService, AuthService } from '../../api/api.service';
import { Input, Select, Button } from '../index';
import { useAuth } from '../../context/AuthContext';
import { useGeolocation } from '../../hooks/useGeolocation';

interface AuthFormProps {
    isLogin: boolean;
    role: 'cliente' | 'confeiteira' | 'entregador';
}

export interface FormData {
    nome: string; email: string; senha: string; confirmarSenha: string;
    telefone: string; cpf_cnpj: string; dt_nasc: string;
    cep: string; rua: string; bairro: string; cidade: string; uf: string;
    numero: string; complemento: string;
    banco: string; agencia: string; conta: string;
    veiculo: string; placa: string;
}

const EMPTY_FORM: FormData = {
    nome: '', email: '', senha: '', confirmarSenha: '',
    telefone: '', cpf_cnpj: '', dt_nasc: '',
    cep: '', rua: '', bairro: '', cidade: '', uf: '',
    numero: '', complemento: '',
    banco: '', agencia: '', conta: '',
    veiculo: '', placa: '',
};

const STEP_LABELS: Record<string, string[]> = {
    cliente: ['Dados Pessoais', 'Endereço'],
    confeiteira: ['Dados Pessoais', 'Endereço', 'Dados Bancários'],
    entregador: ['Dados Pessoais', 'Endereço', 'Veículo'],
};

interface FieldProps {
    label: string;
    name: keyof FormData;
    type?: string;
    placeholder?: string;
    /** Ocupa metade da grid (col-span-1) */
    half?: boolean;
    readOnly?: boolean;
    rightSlot?: React.ReactNode;
    formData: FormData;
    errors: Partial<Record<keyof FormData, string>>;
    cepLoading: boolean;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onCEP: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const Field: React.FC<FieldProps> = ({
    label, name, type = 'text', placeholder, half = false,
    readOnly = false, rightSlot,
    formData, errors, cepLoading, onChange, onCEP,
}) => (
    <div className={half ? 'col-span-1' : 'col-span-2'}>
        <Input
            label={label}
            name={name}
            type={type}
            value={formData[name]}
            onChange={name === 'cep' ? onCEP : onChange}
            placeholder={placeholder}
            readOnly={readOnly}
            error={errors[name]}
            loading={name === 'cep' && cepLoading}
            rightSlot={rightSlot}
        />
    </div>
);

const AuthForm: React.FC<AuthFormProps> = ({ isLogin, role }) => {
    const navigate = useNavigate();
    const { login } = useAuth();
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [cepLoading, setCepLoading] = useState(false);
    const [formData, setFormData] = useState<FormData>(EMPTY_FORM);
    const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
    const [showSenha, setShowSenha] = useState(false);
    const { getLocation, loading: geoLoading, coordinates } = useGeolocation();

    const steps = isLogin ? ['Acesso'] : (STEP_LABELS[role] ?? []);
    const totalSteps = steps.length;

    useEffect(() => {
        if (coordinates) {
            setFormData(prev => ({
                ...prev,
                cep: '01001-000',
                rua: 'Praça da Sé, Lado Sul',
                bairro: 'Sé',
                cidade: 'São Paulo',
                uf: 'SP',
            }));
            const fieldsToClear: (keyof FormData)[] = ['cep', 'rua', 'cidade', 'uf', 'bairro'];
            setErrors(e => {
                const newE = { ...e };
                fieldsToClear.forEach(f => delete newE[f]);
                return newE;
            });
        }
    }, [coordinates]);

    useEffect(() => {
        setStep(1);
        setErrors({});
        setFormData(EMPTY_FORM);
    }, [isLogin, role]);

    const set = (name: keyof FormData, value: string) => {
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) setErrors(prev => { const e = { ...prev }; delete e[name]; return e; });
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
        set(e.target.name as keyof FormData, e.target.value);

    const handleCEP = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const raw = e.target.value.replace(/\D/g, '');
        const formatted = raw.length > 5 ? `${raw.slice(0, 5)}-${raw.slice(5, 8)}` : raw;
        set('cep', formatted);
        if (raw.length === 8) {
            setCepLoading(true);
            const addr = await CEPService.fetchAddress(raw);
            if (addr) {
                setFormData(prev => ({
                    ...prev,
                    rua: addr.logradouro,
                    bairro: addr.bairro,
                    cidade: addr.localidade,
                    uf: addr.uf,
                    cep: formatted,
                }));
            }
            setCepLoading(false);
        }
    };

    const validate = () => {
        const e: Partial<Record<keyof FormData, string>> = {};
        if (isLogin) {
            if (!formData.email) e.email = 'Email obrigatório';
            if (!formData.senha) e.senha = 'Senha obrigatória';
        } else if (step === 1) {
            if (!formData.nome) e.nome = 'Nome obrigatório';
            if (!formData.cpf_cnpj) e.cpf_cnpj = 'CPF/CNPJ obrigatório';
            if (!formData.email) e.email = 'Email obrigatório';
            if (!formData.senha) e.senha = 'Senha obrigatória';
            if (formData.senha && formData.confirmarSenha && formData.senha !== formData.confirmarSenha)
                e.confirmarSenha = 'As senhas não coincidem';
        } else if (step === 2) {
            if (!formData.cep) e.cep = 'CEP obrigatório';
            if (!formData.rua) e.rua = 'Rua obrigatória';
            if (!formData.cidade) e.cidade = 'Cidade obrigatória';
            if (!formData.numero) e.numero = 'Número obrigatório';
        } else if (step === 3) {
            if (role === 'confeiteira') {
                if (!formData.banco) e.banco = 'Banco obrigatório';
                if (!formData.conta) e.conta = 'Conta obrigatória';
            } else if (role === 'entregador') {
                if (!formData.veiculo) e.veiculo = 'Veículo obrigatório';
            }
        }
        setErrors(e);
        return Object.keys(e).length === 0;
    };

    const handleNext = () => { if (validate()) setStep(s => s + 1); };
    const handleBack = () => setStep(s => s - 1);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validate()) return;
        setLoading(true);
        try {
            if (isLogin) {
                const res = await AuthService.login({ email: formData.email, senha: formData.senha });
                login(res.token, res.user ?? {});
                if (res.user?.role === 'confeiteira') {
                    navigate('/vendedor');
                } else if (res.user?.role === 'entregador') {
                    navigate('/entregador');
                } else {
                    navigate('/doces');
                }
            } else {
                if (role === 'cliente') await AuthService.registerCliente(formData);
                else if (role === 'confeiteira') await AuthService.registerConfeiteira(formData);
                else await AuthService.registerEntregador(formData);
                alert('Cadastro realizado! ✨ Faça login para continuar.');
                setStep(1);
                setFormData(EMPTY_FORM);
                navigate('/login');
            }
        } catch (err: any) {
            const msg = err.response?.data?.message || 'Erro na autenticação. Tente novamente.';
            alert(msg);
        } finally {
            setLoading(false);
        }
    };

    const fieldProps = { formData, errors, cepLoading, onChange: handleChange, onCEP: handleCEP };

    const renderStep = () => {
        if (isLogin) return (
            <div className="space-y-4">
                <Field {...fieldProps} label="Email" name="email" type="email" placeholder="nome@exemplo.com" />
                <Field
                    {...fieldProps}
                    label="Senha" name="senha"
                    type={showSenha ? 'text' : 'password'}
                    placeholder="Sua senha secreta"
                    rightSlot={
                        <button
                            type="button"
                            onClick={() => setShowSenha(v => !v)}
                            className="text-cosy-brown-300 hover:text-cosy-brown-500 text-xs font-bold"
                        >
                            {showSenha ? 'ocultar' : 'ver'}
                        </button>
                    }
                />
            </div>
        );

        if (step === 1) return (
            <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                    <Field {...fieldProps} label="Nome Completo" name="nome" placeholder="Como quer ser chamado(a)?" />
                </div>
                <Field {...fieldProps} label="Email" name="email" type="email" placeholder="seu@email.com" half />
                <Field {...fieldProps} label="CPF / CNPJ" name="cpf_cnpj" placeholder="000.000.000-00" half />
                <div className="col-span-2 grid grid-cols-2 gap-4">
                    <Field {...fieldProps} label="WhatsApp" name="telefone" placeholder="(00) 00000-0000" half />
                    <Field {...fieldProps} label="Nascimento" name="dt_nasc" type="date" half />
                </div>
                <Field
                    {...fieldProps}
                    label="Senha" name="senha"
                    type={showSenha ? 'text' : 'password'}
                    placeholder="Mínimo 6 caracteres"
                    half
                    rightSlot={
                        <button
                            type="button"
                            onClick={() => setShowSenha(v => !v)}
                            className="text-cosy-brown-300 hover:text-cosy-brown-500 text-xs font-bold"
                        >
                            {showSenha ? 'ocultar' : 'ver'}
                        </button>
                    }
                />
                <Field {...fieldProps} label="Confirmar Senha" name="confirmarSenha" type="password" placeholder="Repita sua senha" half />
            </div>
        );

        if (step === 2) return (
            <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2 flex justify-end -mb-2">
                    <button
                        type="button"
                        onClick={getLocation}
                        className="text-xs font-bold text-mellow-yellow-600 hover:text-mellow-yellow-700 flex items-center gap-1 bg-mellow-yellow-50 hover:bg-mellow-yellow-100 px-3 py-1.5 rounded-full transition-colors"
                    >
                        {geoLoading ? 'Obtendo...' : '📍 Usar minha localização atual'}
                    </button>
                </div>
                <div className="col-span-2">
                    <Input
                        label="CEP"
                        name="cep"
                        value={formData.cep}
                        onChange={handleCEP}
                        placeholder="00000-000"
                        maxLength={9}
                        error={errors.cep}
                        loading={cepLoading}
                        rightSlot={
                            !cepLoading && formData.rua
                                ? <span className="text-green-400 text-sm">✓</span>
                                : undefined
                        }
                    />
                </div>
                <div className="col-span-2">
                    <Field {...fieldProps} label="Logradouro" name="rua" placeholder="Rua, Avenida..." readOnly={!!formData.rua && !errors.rua} />
                </div>
                <Field {...fieldProps} label="Bairro" name="bairro" placeholder="Seu bairro" readOnly={!!formData.bairro} half />
                <Field {...fieldProps} label="Cidade" name="cidade" placeholder="Sua cidade" readOnly={!!formData.cidade} half />
                <Field {...fieldProps} label="Número" name="numero" placeholder="123" half />
                <Field {...fieldProps} label="UF" name="uf" placeholder="SP" readOnly={!!formData.uf} half />
                <div className="col-span-2">
                    <Field {...fieldProps} label="Complemento (opcional)" name="complemento" placeholder="Apt, bloco..." />
                </div>
            </div>
        );

        if (step === 3 && role === 'confeiteira') return (
            <div>
                <p className="text-cosy-brown-400 text-sm mb-5 leading-relaxed">
                    Seus dados bancários são necessários para receber os pagamentos com segurança. 🔒
                </p>
                <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2">
                        <Field {...fieldProps} label="Banco" name="banco" placeholder="Ex: Nubank, Itaú..." />
                    </div>
                    <Field {...fieldProps} label="Agência" name="agencia" placeholder="0001" half />
                    <Field {...fieldProps} label="Conta" name="conta" placeholder="12345-6" half />
                </div>
            </div>
        );

        if (step === 3 && role === 'entregador') return (
            <div>
                <p className="text-cosy-brown-400 text-sm mb-5 leading-relaxed">
                    Nos conte sobre seu meio de transporte para as entregas! 🛵
                </p>
                <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2">
                        <Select
                            label="Tipo de Veículo"
                            name="veiculo"
                            value={formData.veiculo}
                            onChange={handleChange}
                            error={errors.veiculo}
                        >
                            <option value="">Selecione...</option>
                            <option value="moto">🛵 Moto</option>
                            <option value="bicicleta">🚲 Bicicleta</option>
                            <option value="carro">🚗 Carro</option>
                            <option value="a_pe">🚶 A pé</option>
                        </Select>
                    </div>
                    {(formData.veiculo === 'moto' || formData.veiculo === 'carro') && (
                        <div className="col-span-2">
                            <Field {...fieldProps} label="Placa" name="placa" placeholder="ABC-1234" />
                        </div>
                    )}
                </div>
            </div>
        );

        return null;
    };

    return (
        <form onSubmit={handleSubmit} noValidate>
            {/* Step progress */}
            {!isLogin && (
                <div className="mb-8">
                    <div className="flex items-center gap-2">
                        {steps.map((label, i) => (
                            <React.Fragment key={i}>
                                <div className="flex items-center gap-2">
                                    <div className={[
                                        'w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300',
                                        i + 1 < step
                                            ? 'bg-green-400 text-white'
                                            : i + 1 === step
                                                ? 'bg-sweet-pink text-white shadow-md shadow-sweet-pink/30'
                                                : 'bg-mellow-yellow-100 text-cosy-brown-400',
                                    ].join(' ')}>
                                        {i + 1 < step ? '✓' : i + 1}
                                    </div>
                                    <span className={`text-xs font-medium hidden sm:block ${i + 1 === step ? 'text-cosy-brown-700' : 'text-cosy-brown-300'}`}>
                                        {label}
                                    </span>
                                </div>
                                {i < steps.length - 1 && (
                                    <div className={`flex-1 h-0.5 transition-all duration-500 ${i + 1 < step ? 'bg-green-300' : 'bg-mellow-yellow-200'}`} />
                                )}
                            </React.Fragment>
                        ))}
                    </div>
                </div>
            )}

            {/* Step content */}
            <div className="min-h-[260px]">
                {renderStep()}
            </div>

            {/* Actions */}
            <div className="flex gap-3 mt-6">
                {step > 1 && (
                    <Button type="button" variant="secondary" onClick={handleBack} className="flex-[0.6]">
                        ← Voltar
                    </Button>
                )}
                {step < totalSteps ? (
                    <Button type="button" variant="pink" onClick={handleNext} className="flex-1">
                        Próximo →
                    </Button>
                ) : (
                    <Button type="submit" variant="pink" loading={loading} className="flex-1">
                        {isLogin ? '🍰 Entrar' : '✨ Finalizar Cadastro'}
                    </Button>
                )}
            </div>
        </form>
    );
};

export default AuthForm;
