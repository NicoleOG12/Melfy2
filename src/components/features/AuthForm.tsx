import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { CEPService, AuthService } from '../../api/api.service';
import { Input, Select, Button } from '../index';
import { useAuth } from '../../context/AuthContext';
import { useGeolocation } from '../../hooks/useGeolocation';
import * as masks from '../../lib/masks';
import * as validation from '../../lib/validation';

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
    entregador: ['Dados Pessoais', 'Veículo'],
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
    hint?: React.ReactNode;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onCEP: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const Field: React.FC<FieldProps> = ({
    label, name, type = 'text', placeholder, half = false,
    readOnly = false, rightSlot,
    formData, errors, cepLoading, hint, onChange, onCEP,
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
            hint={hint}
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
    const [hints, setHints] = useState<Partial<Record<keyof FormData, React.ReactNode>>>({});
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
        // Não resetamos mais o formData para garantir a persistência pedida
        // setFormData(EMPTY_FORM);
    }, [isLogin, role]);

    const set = (name: keyof FormData, value: string) => {
        let formattedValue = value;
        let hint: React.ReactNode = null;
        
        // Aplicar máscaras em tempo real
        if (name === 'cpf_cnpj') {
            formattedValue = masks.maskCPFCNPJ(value);
            if (/[a-zA-Z]/.test(value)) hint = 'Digite somente números';
        }
        if (name === 'telefone') formattedValue = masks.maskTelefone(value);
        if (name === 'cep') formattedValue = masks.maskCEP(value);
        if (name === 'placa') formattedValue = masks.maskPlaca(value);

        if (name === 'agencia') hint = 'Ex: 0001';
        if (name === 'conta') hint = 'Ex: 12345-6';
        if (name === 'banco') {
            if (value.toLowerCase().includes('nubank') || value.includes('260')) hint = 'Nubank selecionado';
            else if (value.toLowerCase().includes('itau') || value.includes('341')) hint = 'Itaú selecionado';
            else hint = 'Digite o nome ou código do banco';
        }

        if (name === 'senha' && !isLogin) {
            const hasUpper = /[A-Z]/.test(value);
            const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(value);
            const minLength = value.length >= 6;
            
            hint = (
                <div className="flex flex-col gap-1 mt-1.5 p-2 bg-mellow-yellow-50/50 rounded-lg border border-mellow-yellow-100">
                    <span className="text-[9px] font-black text-cosy-brown-400 uppercase tracking-tighter mb-0.5">Requisitos da Senha:</span>
                    <div className="flex items-center gap-1.5">
                        <div className={`w-1.5 h-1.5 rounded-full ${minLength ? 'bg-green-400' : 'bg-cosy-brown-200'}`} />
                        <span className={`text-[10px] ${minLength ? 'text-green-600 font-bold' : 'text-cosy-brown-400'}`}>Mínimo 6 caracteres</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <div className={`w-1.5 h-1.5 rounded-full ${hasUpper ? 'bg-green-400' : 'bg-cosy-brown-200'}`} />
                        <span className={`text-[10px] ${hasUpper ? 'text-green-600 font-bold' : 'text-cosy-brown-400'}`}>1 letra maiúscula</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <div className={`w-1.5 h-1.5 rounded-full ${hasSpecial ? 'bg-green-400' : 'bg-cosy-brown-200'}`} />
                        <span className={`text-[10px] ${hasSpecial ? 'text-green-600 font-bold' : 'text-cosy-brown-400'}`}>1 símbolo (!@#...)</span>
                    </div>
                </div>
            );
        }

        setFormData(prev => ({ ...prev, [name]: formattedValue }));
        setHints(prev => ({ ...prev, [name]: hint }));
        if (errors[name]) setErrors(prev => { const e = { ...prev }; delete e[name]; return e; });
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
        set(e.target.name as keyof FormData, e.target.value);

    const handleCEP = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const formatted = masks.maskCEP(e.target.value);
        set('cep', formatted);
        const raw = formatted.replace(/\D/g, '');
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

    const validate = (full = false) => {
        const e: Partial<Record<keyof FormData, string>> = {};
        
        // Validação de Login
        if (isLogin) {
            if (!formData.email) e.email = 'Email obrigatório';
            if (!formData.senha) e.senha = 'Senha obrigatória';
            setErrors(e);
            return Object.keys(e).length === 0;
        }

        // Validação de Cadastro - Passo 1
        if (step === 1 || full) {
            if (!formData.nome) e.nome = 'Nome obrigatório';
            
            if (!formData.cpf_cnpj) e.cpf_cnpj = 'Documento obrigatório';
            else {
                const clean = formData.cpf_cnpj.replace(/\D/g, '');
                if (clean.length <= 11) {
                    if (!validation.validateCPF(formData.cpf_cnpj)) e.cpf_cnpj = 'CPF inválido';
                } else {
                    if (!validation.validateCNPJ(formData.cpf_cnpj)) e.cpf_cnpj = 'CNPJ inválido';
                }
            }

            if (!formData.email) e.email = 'Email obrigatório';
            else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) e.email = 'Email inválido';

            if (!formData.telefone) e.telefone = 'Telefone obrigatório';
            else if (!validation.validateTelefone(formData.telefone)) e.telefone = 'Telefone inválido';

            if (!formData.senha) e.senha = 'Senha obrigatória';
            else if (!validation.validatePassword(formData.senha)) {
                e.senha = 'Senha não atende aos requisitos';
            }

            if (formData.senha && formData.confirmarSenha && formData.senha !== formData.confirmarSenha)
                e.confirmarSenha = 'As senhas não coincidem';
        }

        // Validação de Cadastro - Passo 2
        if (step === 2 || full) {
            if (role === 'entregador') {
                // Para entregador, o passo 2 é Veículo
                if (!formData.veiculo) e.veiculo = 'Veículo obrigatório';
                if ((formData.veiculo === 'moto' || formData.veiculo === 'carro') && !formData.placa) {
                    e.placa = 'Placa obrigatória';
                } else if (formData.placa && !validation.validatePlaca(formData.placa)) {
                    e.placa = 'Placa inválida';
                }
            } else {
                // Para outros, o passo 2 é Endereço
                if (!formData.cep) e.cep = 'CEP obrigatório';
                else if (!validation.validateCEP(formData.cep)) e.cep = 'CEP inválido';
                
                if (!formData.rua) e.rua = 'Rua obrigatória';
                if (!formData.cidade) e.cidade = 'Cidade obrigatória';
                if (!formData.numero) e.numero = 'Número obrigatório';
            }
        }

        // Validação de Cadastro - Passo 3
        if (step === 3 || full) {
            if (role === 'confeiteira') {
                if (!formData.banco) e.banco = 'Banco obrigatório';
                if (!formData.conta) e.conta = 'Conta obrigatória';
                else if (!validation.validateDadosBancarios(formData.banco, formData.agencia, formData.conta)) {
                    e.conta = 'Conta/DV inválido para este banco';
                }
            }
        }

        setErrors(e);
        const hasErrors = Object.keys(e).length > 0;

        // Se falhar na validação completa, volta para o primeiro step com erro
        if (full && hasErrors) {
            if (e.nome || e.email || e.senha || e.cpf_cnpj || e.dt_nasc) setStep(1);
            else if (e.cep || e.rua || e.numero) setStep(2);
            else setStep(3);
        }

        return !hasErrors;
    };

    const handleNext = () => setStep(s => s + 1);
    const handleBack = () => setStep(s => s - 1);

    const handleStepClick = (targetStep: number) => {
        setStep(targetStep);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        // No envio final, validamos TUDO (full = true)
        if (!validate(true)) return;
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

    const fieldProps = { 
        formData, 
        errors, 
        cepLoading, 
        onChange: handleChange, 
        onCEP: handleCEP,
        get hint() { return (name: keyof FormData) => hints[name]; }
    };

    const renderStep = () => {
        if (isLogin) return (
            <div className="space-y-4">
                <Field {...fieldProps} hint={hints.email} label="Email" name="email" type="email" placeholder="nome@exemplo.com" />
                <Field
                    {...fieldProps}
                    hint={hints.senha}
                    label="Senha" name="senha"
                    type={showSenha ? 'text' : 'password'}
                    placeholder="Sua senha secreta"
                    rightSlot={
                        <button
                            type="button"
                            onClick={() => setShowSenha(v => !v)}
                            className="text-cosy-brown-300 hover:text-cosy-brown-500 transition-colors"
                        >
                            {showSenha ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                    }
                />
            </div>
        );

        if (step === 1) return (
            <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                    <Field {...fieldProps} hint={hints.nome} label="Nome Completo" name="nome" placeholder="Como quer ser chamado(a)?" />
                </div>
                <Field {...fieldProps} hint={hints.email} label="Email" name="email" type="email" placeholder="seu@email.com" half />
                <Field {...fieldProps} hint={hints.cpf_cnpj} label="CPF / CNPJ" name="cpf_cnpj" placeholder="000.000.000-00" half />
                <div className="col-span-2 grid grid-cols-2 gap-4">
                    <Field {...fieldProps} hint={hints.telefone} label="WhatsApp" name="telefone" placeholder="(00) 00000-0000" half />
                    <Field {...fieldProps} hint={hints.dt_nasc} label="Nascimento" name="dt_nasc" type="date" half />
                </div>
                <Field
                    {...fieldProps}
                    hint={hints.senha}
                    label="Senha" name="senha"
                    type={showSenha ? 'text' : 'password'}
                    placeholder="Mínimo 6 caracteres"
                    half
                    rightSlot={
                        <button
                            type="button"
                            onClick={() => setShowSenha(v => !v)}
                            className="text-cosy-brown-300 hover:text-cosy-brown-500 transition-colors"
                        >
                            {showSenha ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                    }
                />
                <Field {...fieldProps} hint={hints.confirmarSenha} label="Confirmar Senha" name="confirmarSenha" type="password" placeholder="Repita sua senha" half />
            </div>
        );

        if (step === 2 && role === 'entregador') return (
            <div>
                <p className="text-cosy-brown-400 text-sm mb-5 leading-relaxed">
                    Nos conte sobre seu meio de transporte para as entregas! 🚀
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
                            <option value="moto">🏍️ Moto</option>
                            <option value="bicicleta">🚲 Bicicleta</option>
                            <option value="carro">🚗 Carro</option>
                        </Select>
                    </div>
                    {(formData.veiculo === 'moto' || formData.veiculo === 'carro') && (
                        <div className="col-span-2">
                            <Field {...fieldProps} hint={hints.placa} label="Placa" name="placa" placeholder="ABC-1234" />
                        </div>
                    )}
                </div>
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
                        hint={hints.cep}
                        loading={cepLoading}
                        rightSlot={
                            !cepLoading && formData.rua
                                ? <span className="text-green-400 text-sm">✓</span>
                                : undefined
                        }
                    />
                </div>
                <div className="col-span-2">
                    <Field {...fieldProps} hint={hints.rua} label="Logradouro" name="rua" placeholder="Rua, Avenida..." readOnly={!!formData.rua && !errors.rua} />
                </div>
                <Field {...fieldProps} hint={hints.bairro} label="Bairro" name="bairro" placeholder="Seu bairro" readOnly={!!formData.bairro} half />
                <Field {...fieldProps} hint={hints.cidade} label="Cidade" name="cidade" placeholder="Sua cidade" readOnly={!!formData.cidade} half />
                <Field {...fieldProps} hint={hints.numero} label="Número" name="numero" placeholder="123" half />
                <Field {...fieldProps} hint={hints.uf} label="UF" name="uf" placeholder="SP" readOnly={!!formData.uf} half />
                <div className="col-span-2">
                    <Field {...fieldProps} hint={hints.complemento} label="Complemento (opcional)" name="complemento" placeholder="Apt, bloco..." />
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
                        <Field {...fieldProps} hint={hints.banco} label="Banco" name="banco" placeholder="Ex: Nubank, Itaú..." />
                    </div>
                    <Field {...fieldProps} hint={hints.agencia} label="Agência" name="agencia" placeholder="0001" half />
                    <Field {...fieldProps} hint={hints.conta} label="Conta" name="conta" placeholder="12345-6" half />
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
                            <Field {...fieldProps} hint={hints.placa} label="Placa" name="placa" placeholder="ABC-1234" />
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
                                <button 
                                    type="button"
                                    onClick={() => handleStepClick(i + 1)}
                                    className="flex items-center gap-2 group outline-none"
                                >
                                    <div className={[
                                        'w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 group-hover:scale-110 group-active:scale-95',
                                        i + 1 < step
                                            ? 'bg-green-400 text-white'
                                            : i + 1 === step
                                                ? 'bg-sweet-pink text-white shadow-md shadow-sweet-pink/30'
                                                : 'bg-mellow-yellow-100 text-cosy-brown-400',
                                    ].join(' ')}>
                                        {i + 1 < step ? '✓' : i + 1}
                                    </div>
                                    <span className={`text-xs font-medium hidden sm:block transition-colors group-hover:text-sweet-pink ${i + 1 === step ? 'text-cosy-brown-700' : 'text-cosy-brown-300'}`}>
                                        {label}
                                    </span>
                                </button>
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
