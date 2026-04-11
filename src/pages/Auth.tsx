import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import AuthForm from '../components/features/AuthForm';

const ROLE_INFO = {
    cliente: {
        emoji: '🛍️',
        label: 'Cliente',
        desc: 'Encontre doces artesanais perto de você e peça com facilidade.',
        color: 'from-mellow-yellow-300 to-mellow-yellow-400',
        border: 'border-mellow-yellow-300',
        bg: 'bg-mellow-yellow-50',
        active: 'border-mellow-yellow-500 bg-mellow-yellow-100 shadow-mellow-yellow-200',
    },
    confeiteira: {
        emoji: '👩‍🍳',
        label: 'Confeiteira',
        desc: 'Crie sua vitrine, venda suas criações e alcance mais clientes.',
        color: 'from-sweet-pink to-pink-400',
        border: 'border-pink-200',
        bg: 'bg-pink-50',
        active: 'border-sweet-pink bg-pink-50 shadow-sweet-pink/20',
    },
    entregador: {
        emoji: '🛵',
        label: 'Entregador',
        desc: 'Entregue com amor e ganhe dinheiro no seu ritmo.',
        color: 'from-cosy-brown-400 to-cosy-brown-600',
        border: 'border-cosy-brown-200',
        bg: 'bg-cosy-brown-50',
        active: 'border-cosy-brown-500 bg-cosy-brown-50 shadow-cosy-brown-200',
    },
} as const;

type Role = keyof typeof ROLE_INFO;

const Auth: React.FC = () => {
    const location = useLocation();
    const [isLogin, setIsLogin] = useState(location.pathname === '/login');
    // null = ainda não escolheu (mostra role picker); Role = já escolheu
    const [selectedRole, setSelectedRole] = useState<Role | null>(null);

    // Quando alterna para login, reseta a role
    const switchToLogin = (login: boolean) => {
        setIsLogin(login);
        if (login) setSelectedRole(null);
    };

    const handleRoleSelect = (role: Role) => {
        setSelectedRole(role);
    };

    const handleBack = () => setSelectedRole(null);

    // Qual tela mostrar no painel direito
    const showRolePicker = !isLogin && selectedRole === null;
    const showForm = isLogin || selectedRole !== null;

    return (
        <div className="h-screen flex flex-row-reverse overflow-hidden">
            <div className="flex-1 lg:flex-[0_0_48%] flex flex-col bg-[#FFF9F1] h-full overflow-y-auto">
                {/* Top bar mobile */}
                <div className="lg:hidden flex items-center justify-between px-6 py-4 border-b border-[#FFF3E0]">
                    <Link to="/" className="flex items-center gap-2 text-[#6B3F2A] text-sm font-bold hover:text-[#4A2014] transition-colors">
                        ← Voltar
                    </Link>
                    <img src="/assets/img/Logo/logo-melfy-dark.svg" alt="Melfy" className="h-9" />
                </div>

                <div className="flex-1 flex items-center justify-center px-6 py-10">
                    <div className="w-full max-w-md">
                        {/* Login / Cadastro pill toggle */}
                        <div className="relative flex bg-[#FFF3E0] rounded-2xl p-1 mb-8">
                            <div
                                className="absolute top-1 bottom-1 rounded-xl bg-white shadow-sm transition-all duration-300"
                                style={{ width: 'calc(50% - 4px)', left: isLogin ? '4px' : 'calc(50%)' }}
                            />
                            {(['Entrar', 'Criar conta'] as const).map((label, i) => {
                                const active = i === 0 ? isLogin : !isLogin;
                                return (
                                    <button
                                        key={label}
                                        onClick={() => switchToLogin(i === 0)}
                                        className={`relative z-10 flex-1 py-2.5 text-sm font-bold rounded-xl transition-colors duration-300 ${active ? 'text-[#6B3F2A]' : 'text-[#BA8540]'}`}
                                    >
                                        {label}
                                    </button>
                                );
                            })}
                        </div>

                        {showRolePicker && (
                            <div>
                                <div className="mb-8">
                                    <h1 className="text-3xl text-[#4A2014] mb-1.5 font-delius">Como você quer entrar? ✨</h1>
                                    <p className="text-[#6B3F2A] text-sm font-medium">Escolha seu perfil para criar a conta certa para você.</p>
                                </div>

                                <div className="flex flex-col gap-4">
                                    {(Object.entries(ROLE_INFO) as [Role, typeof ROLE_INFO[Role]][]).map(([key, info]) => (
                                        <button
                                            key={key}
                                            type="button"
                                            onClick={() => handleRoleSelect(key)}
                                            className={`group flex items-center gap-5 p-5 rounded-3xl border-2 bg-white text-left transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 ${info.active} ${info.border} border-opacity-30`}
                                        >
                                            {/* Emoji circle */}
                                            <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${info.color} flex items-center justify-center text-3xl shadow-md shrink-0 transition-transform duration-200 group-hover:scale-110`}>
                                                {info.emoji}
                                            </div>

                                            {/* Text */}
                                            <div className="flex-1 min-w-0">
                                                <span className="block text-lg font-black text-[#6B3F2A] mb-0.5 font-delius">
                                                    {info.label}
                                                </span>
                                                <span className="block text-sm text-[#BA8540] leading-snug font-medium">
                                                    {info.desc}
                                                </span>
                                            </div>

                                            {/* Arrow */}
                                            <span className="text-[#BA8540]/30 text-xl group-hover:text-[#6B3F2A] group-hover:translate-x-1 transition-all duration-200 shrink-0">
                                                →
                                            </span>
                                        </button>
                                    ))}
                                </div>

                                <p className="mt-8 text-center text-sm text-[#BA8540]">
                                    Já tem uma conta?{' '}
                                    <button onClick={() => switchToLogin(true)} className="text-[#FFB6C1] font-bold hover:underline bg-transparent border-none cursor-pointer">
                                        Faça login!
                                    </button>
                                </p>
                            </div>
                        )}

                        {showForm && (
                            <div>
                                {/* Back button (só no cadastro) */}
                                {!isLogin && selectedRole && (
                                    <button
                                        type="button"
                                        onClick={handleBack}
                                        className="flex items-center gap-1.5 text-[#BA8540] text-sm font-bold hover:text-[#4A2014] transition-colors mb-6 bg-transparent border-none cursor-pointer"
                                    >
                                        <span className="w-7 h-7 rounded-full border border-[#ebd9c1] flex items-center justify-center text-xs hover:bg-[#FFF3E0] transition-colors">
                                            ←
                                        </span>
                                        {ROLE_INFO[selectedRole].emoji} {ROLE_INFO[selectedRole].label}
                                    </button>
                                )}

                                {/* Heading */}
                                <div className="mb-8">
                                    <h1 className="text-3xl text-[#4A2014] mb-1.5 font-delius">
                                        {isLogin ? 'Bem-vindo(a) de volta! 🧁' : `Criar conta — ${ROLE_INFO[selectedRole!].label}`}
                                    </h1>
                                    <p className="text-[#6B3F2A] text-sm font-medium">
                                        {isLogin ? 'Sentimos sua falta por aqui.' : 'Preencha seus dados para começar.'}
                                    </p>
                                </div>

                                {/* Main form */}
                                <AuthForm isLogin={isLogin} role={selectedRole ?? 'cliente'} />

                                {/* Switch link */}
                                <p className="mt-8 text-center text-sm text-[#BA8540]">
                                    {isLogin ? 'Ainda não tem conta?' : 'Já tem uma conta?'}
                                    <button
                                        onClick={() => switchToLogin(!isLogin)}
                                        className="ml-1.5 text-[#FFB6C1] font-bold hover:underline bg-transparent border-none cursor-pointer"
                                    >
                                        {isLogin ? 'Cadastre-se!' : 'Faça login!'}
                                    </button>
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="hidden lg:flex relative flex-[0_0_52%] flex-col overflow-hidden bg-[#4A2014]">
                {/* Background image overlay */}
                <div
                    className="absolute inset-0 bg-cover bg-center mix-blend-overlay opacity-30"
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&q=80')" }}
                />
                
                {/* Gradient overlay */}
                <div
                    className="absolute inset-0"
                    style={{
                        background: 'linear-gradient(145deg, rgba(74,32,20,0.95) 0%, rgba(122,53,32,0.8) 55%, rgba(201,123,91,0.6) 100%)',
                    }}
                />

                {/* Back arrow */}
                <div className="relative z-10 p-10">
                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 text-[#FFF9F1]/80 text-sm font-medium hover:text-white transition-colors group"
                    >
                        <span className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center group-hover:border-white group-hover:bg-white/10 transition-all">
                            ←
                        </span>
                        Voltar ao site
                    </Link>
                </div>

                {/* Center content */}
                <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-14 text-center gap-6">
                    <img src="/assets/img/Logo/logo-melfy-dark.svg" alt="Melfy" className="h-20 mb-2 brightness-0 invert" />
                    <h2 className="text-white text-4xl font-bold leading-snug font-delius">
                        {isLogin ? 'Que bom ter você de volta!' : 'Bem-vindo(a) à família Melfy!'}
                    </h2>
                    <p className="text-[#FFF9F1]/70 text-lg leading-relaxed max-w-sm font-medium">
                        {isLogin
                            ? 'Suas delícias favoritas estão esperando por você. Faça login e continue sua jornada doce!'
                            : 'Conectamos confeiteiras apaixonadas, clientes famintos e entregadores dedicados. Faça parte disso!'}
                    </p>
                    <div className="flex gap-5 mt-4">
                        {['🧁', '🍩', '🍫', '🎂'].map((e, i) => (
                            <span key={i} className="text-4xl opacity-90 animate-bounce" style={{ animationDelay: `${i * 0.4}s`, animationDuration: '3s' }}>
                                {e}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Bottom quote */}
                <div className="relative z-10 pb-10 text-center">
                    <p className="text-white/30 text-xs italic font-medium">"Feito com amor, entregue com carinho."</p>
                </div>
            </div>
        </div>
    );
};

export default Auth;
