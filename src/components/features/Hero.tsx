import React from 'react';
import { Link } from 'react-router-dom';
import { Cookie, ShoppingBag } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Hero: React.FC = () => {
    const { isLoggedIn, user } = useAuth();
    const isConfeiteira = isLoggedIn && (user?.role as string) === 'confeiteira';
    const isEntregador = isLoggedIn && (user?.role as string) === 'entregador';
    const canBuy = !isConfeiteira && !isEntregador;

    return (
        <section className="min-h-[60vh] lg:h-[80vh] flex items-center justify-center bg-[#4A2014] relative overflow-hidden px-5 pt-[180px] md:pt-[220px] pb-20 md:pb-28 mt-[-84px]">

            <div className="absolute top-1/4 left-10 text-4xl animate-float opacity-20 hidden md:block select-none">🧁</div>
            <div className="absolute bottom-1/4 right-20 text-5xl animate-float-delayed opacity-20 hidden md:block select-none">🍪</div>
            <div className="absolute top-1/3 right-1/4 text-3xl animate-float opacity-10 hidden md:block select-none">🍩</div>

            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between w-full relative z-10">
                <div className="md:w-1/2 text-left space-y-8 animate-in slide-in-from-left duration-1000">
                    <div className="space-y-4">
                        <h1 className="text-4xl md:text-6xl font-black leading-[1.1] text-white">
                            <span className="font-delius text-mellow-yellow-400 block drop-shadow-[0_2px_10px_rgba(0,0,0,0.3)]">Doces feitos</span>
                            <span className="relative inline-block">
                                <span className="relative z-10">com amor</span>
                                <span className="absolute bottom-2 left-0 w-full h-4 bg-sweet-pink/50 z-0 rounded-full blur-sm" />
                            </span>
                        </h1>
                    </div>

                    <p className="text-lg md:text-xl text-white font-medium leading-relaxed max-w-lg opacity-90">
                        Descubra o sabor autêntico da confeitaria artesanal. Conectamos mãos talentosas ao seu desejo por doçura. ✨
                    </p>

                    <div className="flex flex-col sm:flex-row gap-5">
                        {canBuy && (
                            <Link
                                to="/doces"
                                className="px-8 py-4 bg-mellow-yellow-400 hover:bg-mellow-yellow-500 text-cosy-brown-800 rounded-[2rem] font-black text-lg shadow-[0_20px_50px_-10px_rgba(255,209,26,0.3)] hover:shadow-[0_25px_60px_-10px_rgba(255,209,26,0.4)] transform hover:-translate-y-1.5 active:scale-95 transition-all duration-300 flex items-center justify-center gap-3 group"
                            >
                                <ShoppingBag className="w-6 h-6 transition-all group-hover:rotate-12" />
                                Encomendar agora
                            </Link>
                        )}
                        <Link
                            to="/login"
                            className="px-8 py-4 border-2 border-white/20 hover:bg-white/10 text-white rounded-[2rem] font-black text-lg hover:border-white transition-all transform hover:-translate-y-1 active:scale-95 flex items-center justify-center gap-3"
                        >
                            <Cookie className="w-6 h-6" />
                            Vender no Melfy
                        </Link>
                    </div>
                </div>

                <div className="md:w-1/2 flex justify-center relative mt-16 md:mt-0 animate-in zoom-in duration-1000">
                    <img
                        src="/assets/img/Geral/mel-abelha.webp"
                        alt="Bolo de chocolate"
                        className="max-w-[300px] md:max-w-md animate-float relative z-10"
                        loading="eager"
                        fetchPriority="high"
                    />
                </div>
            </div>
        </section>
    );
};

export default Hero;
