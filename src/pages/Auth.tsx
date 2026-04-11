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


            <div className="flex-1 lg:flex-[0_0_48%] flex flex-col bg-mellow-yellow-50 h-full overflow-y-auto">

                {/* Top bar mobile */}
                <div className="lg:hidden flex items-center justify-between px-6 py-4 border-b border-mellow-yellow-100">
                    <Link to="/" className="flex items-center gap-2 text-cosy-brown-500 text-sm font-bold hover:text-cosy-brown-700 transition-colors">
                        ← Voltar
                    </Link>
                    <img src="/assets/img/Logo/logo-melfy-dark.svg" alt="Melfy" className="h-9" />
                </div>

                <div className="flex-1 flex items-center justify-center px-6 py-10">
                    <div className="w-full max-w-md">

                        {/* Login / Cadastro pill toggle */}
                        <div className="relative flex bg-mellow-yellow-100 rounded-2xl p-1 mb-8">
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
                                        className={`relative z-10 flex-1 py-2.5 text-sm font-bold rounded-xl transition-colors duration-300 ${active ? 'text-cosy-brown-700' : 'text-cosy-brown-400'}`}
                                    >
                                        {label}
                                    </button>
                                );
                            })}
                        </div>


                        {showRolePicker && (
                            <div>
                                <div className="mb-8">
                                    <h1 className="text-3xl text-cosy-brown-700 mb-1.5">Como você quer entrar? ✨</h1>
                                    <p className="text-cosy-brown-400 text-sm">Escolha seu perfil para criar a conta certa para você.</p>
                                </div>

                                <div className="flex flex-col gap-4">
                                    {(Object.entries(ROLE_INFO) as [Role, typeof ROLE_INFO[Role]][]).map(([key, info]) => (
                                        <button
                                            key={key}
                                            type="button"
                                            onClick={() => handleRoleSelect(key)}
                                            className={`group flex items-center gap-5 p-5 rounded-3xl border-2 bg-white text-left transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 hover:${info.active} ${info.border}`}
                                        >
                                            {/* Emoji circle */}
                                            <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${info.color} flex items-center justify-center text-3xl shadow-md shrink-0 transition-transform duration-200 group-hover:scale-110`}>
                                                {info.emoji}
                                            </div>

                                            {/* Text */}
                                            <div className="flex-1 min-w-0">
                                                <span className="block text-lg font-black text-cosy-brown-700 mb-0.5 font-delius">
                                                    {info.label}
                                                </span>
                                                <span className="block text-sm text-cosy-brown-400 leading-snug">
                                                    {info.desc}
                                                </span>
                                            </div>

                                            {/* Arrow */}
                                            <span className="text-cosy-brown-300 text-xl group-hover:text-cosy-brown-600 group-hover:translate-x-1 transition-all duration-200 shrink-0">
                                                →
                                            </span>
                                        </button>
                                    ))}
                                </div>

                                <p className="mt-8 text-center text-sm text-cosy-brown-400">
                                    Já tem uma conta?{' '}
                                    <button onClick={() => switchToLogin(true)} className="text-sweet-pink font-bold hover:underline">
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
                                        className="flex items-center gap-1.5 text-cosy-brown-400 text-sm font-bold hover:text-cosy-brown-600 transition-colors mb-6"
                                    >
                                        <span className="w-7 h-7 rounded-full border border-cosy-brown-200 flex items-center justify-center text-xs hover:bg-cosy-brown-100 transition-colors">
                                            ←
                                        </span>
                                        {ROLE_INFO[selectedRole].emoji} {ROLE_INFO[selectedRole].label}
                                    </button>
                                )}

                                {/* Heading */}
                                <div className="mb-8">
                                    <h1 className="text-3xl text-cosy-brown-700 mb-1.5">
                                        {isLogin ? 'Bem-vindo(a) de volta! 🧁' : `Criar conta — ${ROLE_INFO[selectedRole!].label}`}
                                    </h1>
                                    <p className="text-cosy-brown-400 text-sm">
                                        {isLogin ? 'Sentimos sua falta por aqui.' : 'Preencha seus dados para começar.'}
                                    </p>
                                </div>

                                {/* Main form */}
                                <AuthForm isLogin={isLogin} role={selectedRole ?? 'cliente'} />

                                {/* Switch link */}
                                <p className="mt-8 text-center text-sm text-cosy-brown-400">
                                    {isLogin ? 'Ainda não tem conta?' : 'Já tem uma conta?'}
                                    <button
                                        onClick={() => switchToLogin(!isLogin)}
                                        className="ml-1.5 text-sweet-pink font-bold hover:underline"
                                    >
                                        {isLogin ? 'Cadastre-se!' : 'Faça login!'}
                                    </button>
                                </p>
                            </div>
                        )}

                    </div>
                </div>
            </div>


            <div className="hidden lg:flex relative flex-[0_0_52%] flex-col overflow-hidden">

                {/* Background image */}
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: "url('/assets/img/Doces/Brigadeiros.svg')" }}
                />
                {/* Gradient overlay */}
                <div
                    className="absolute inset-0"
                    style={{
                        background: 'linear-gradient(145deg, rgba(74,32,20,0.88) 0%, rgba(122,53,32,0.75) 55%, rgba(201,123,91,0.5) 100%)',
                    }}
                />

                {/* Back arrow */}
                <div className="relative z-10 p-10">
                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 text-amber-100/80 text-sm font-medium hover:text-white transition-colors group"
                    >
                        <span className="w-8 h-8 rounded-full border border-amber-100/30 flex items-center justify-center group-hover:border-white group-hover:bg-white/10 transition-all">
                            ←
                        </span>
                        Voltar ao site
                    </Link>
                </div>

                {/* Center content */}
                <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-14 text-center gap-6">
                    <img src="/assets/img/Logo/logo-melfy-dark.svg" alt="Melfy" className="h-16 mb-2" />
                    <h2 className="text-white text-3xl font-bold leading-snug">
                        {isLogin ? 'Que bom ter você de volta!' : 'Bem-vindo(a) à família Melfy!'}
                    </h2>
                    <p className="text-amber-200/70 text-sm leading-relaxed max-w-xs">
                        {isLogin
                            ? 'Suas delícias favoritas estão esperando por você. Faça login e continue sua jornada doce!'
                            : 'Conectamos confeiteiras apaixonadas, clientes famintos e entregadores dedicados. Faça parte disso!'}
                    </p>
                    <div className="flex gap-5 mt-2">
                        {['🧁', '🍩', '🍫', '🎂'].map((e, i) => (
                            <span key={i} className="text-3xl opacity-80 animate-bounce" style={{ animationDelay: `${i * 0.4}s`, animationDuration: '3s' }}>
                                {e}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Bottom quote */}
                <div className="relative z-10 pb-10 text-center">
                    <p className="text-amber-100/30 text-xs italic">"Feito com amor, entregue com carinho."</p>
                </div>
            </div>

        </div>
    );
};

export default Auth;
