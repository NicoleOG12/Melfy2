import React from 'react';
import { Link } from 'react-router-dom';
import type { Baker } from '../../types';
import { Star, MapPin, ArrowRight } from 'lucide-react';

interface BakerCardProps {
    baker: Baker;
}

const BakerCard: React.FC<BakerCardProps> = ({ baker }) => {
    return (
        <div className="bg-white rounded-[2.5rem] shadow-[0_10px_30px_-15px_rgba(74,32,20,0.1)] hover:shadow-[0_20px_40px_-15px_rgba(74,32,20,0.15)] border border-cosy-brown-100/50 overflow-hidden transition-all duration-500 transform hover:-translate-y-2 flex flex-col h-full group">
            <Link to={`/confeitaria/${baker.id_loja || baker.idLoja || ''}`} className="relative h-56 overflow-hidden block">
                <img
                    src={baker.pfp || baker.fotoPerfil || '/assets/img/Geral/melfy-placeholder.svg'}
                    alt={baker.nome}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-cosy-brown-900/70 via-cosy-brown-900/10 to-transparent"></div>

                <div className="absolute top-4 right-4">
                    <div className="bg-white/95 backdrop-blur-sm p-2 rounded-xl shadow-lg flex items-center gap-1 animate-pulse">
                        <div className="w-2 h-2 rounded-full bg-green-500" />
                        <span className="text-[10px] font-black text-cosy-brown-700 uppercase tracking-widest">Ativa agora</span>
                    </div>
                </div>

                <div className="absolute bottom-6 left-6 right-6 text-white">
                    <h3 className="text-2xl font-black drop-shadow-lg font-delius mb-1">{baker.nome || baker.nomeLoja || baker.loja_nome}</h3>
                    <div className="flex items-center gap-2">
                        <div className="flex items-center text-mellow-yellow-400">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} className={`w-3 h-3 fill-current ${i < 4 ? '' : 'opacity-40'}`} />
                            ))}
                        </div>
                        <span className="text-[11px] font-bold tracking-tight">4.9 • 82 avaliações</span>
                    </div>
                </div>
            </Link>

            <div className="p-8 flex flex-col flex-grow bg-gradient-to-b from-white to-mellow-yellow-50/20">
                <p className="text-cosy-brown-500 mb-8 flex-grow text-sm leading-relaxed font-medium opacity-80 group-hover:opacity-100 transition-opacity">
                    {baker.descricao || "Confeitaria artesanal apaixonada por criar momentos doces e inesquecíveis para você e sua família."}
                </p>

                <div className="flex justify-between items-center mt-auto p-4 bg-white rounded-2xl border border-cosy-brown-50 shadow-sm transition-all group-hover:shadow-md group-hover:border-mellow-yellow-200">
                    <div className="flex flex-col">
                        <span className="text-[9px] font-black text-cosy-brown-300 uppercase tracking-widest mb-0.5">Localização</span>
                        <div className="flex items-center text-cosy-brown-700 text-[11px] font-black tracking-tight">
                            <MapPin className="w-3 h-3 mr-1.5 text-sweet-pink animate-bounce" />
                            {baker.cidade || "São Paulo"}, {baker.estado || "SP"}
                        </div>
                    </div>

                    <Link
                        to={`/confeitaria/${baker.id_loja || baker.idLoja || ''}`}
                        className="w-10 h-10 bg-cosy-brown-800 hover:bg-sweet-pink text-white rounded-xl flex items-center justify-center transition-all shadow-lg hover:rotate-6 active:scale-90 group/btn"
                    >
                        <ArrowRight className="w-5 h-5 transition-transform group-hover/btn:translate-x-0.5" />
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default BakerCard;
