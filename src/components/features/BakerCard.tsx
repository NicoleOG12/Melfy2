import React from 'react';
import { Link } from 'react-router-dom';
import type { Baker } from '../../types';
import { Star, MapPin, ArrowRight } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import Badge from '../ui/Badge';

interface BakerCardProps {
    baker: Baker;
}

const BakerCard: React.FC<BakerCardProps> = ({ baker }) => {
    const to = `/confeitaria/${baker.id_loja || baker.idLoja || ''}`;
    const cover =
        baker.pfp ||
        baker.fotoPerfil ||
        '/assets/img/Geral/melfy-placeholder.svg';

    return (
        <Card
            variant="default"
            hoverable
            className="flex flex-col h-full group text-left"
        >
            {/* ── Cover image ────────────────────────────────────────── */}
            <Link to={to} className="relative h-56 overflow-hidden block">
                <img
                    src={cover}
                    alt={baker.nome}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    loading="lazy"
                />
                {/* gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-cosy-brown-900/70 via-cosy-brown-900/10 to-transparent" />

                {/* Active badge */}
                <div className="absolute top-4 right-4">
                    {baker.status && (
                        <Badge 
                            variant="status" 
                            label={baker.status} 
                            pulse={baker.status === "Ativa agora"} 
                            dotColor={baker.status === "Ativa agora" ? "green" : undefined} 
                        />
                    )}
                </div>

                {/* Name & rating */}
                <div className="absolute bottom-6 left-6 right-6 text-white" style={{ textAlign: 'left' }}>
                    <h3 className="text-2xl font-black drop-shadow-lg font-delius mb-2 pb-2 leading-normal" style={{ textAlign: 'left', marginLeft: 0 }}>
                        {baker.nome || baker.nomeLoja || baker.loja_nome}
                    </h3>
                    <div className="flex items-center gap-2">
                        <div className="flex items-center text-mellow-yellow-400">
                            {[...Array(5)].map((_, i) => (
                                <Star
                                    key={i}
                                    className={`w-3 h-3 fill-current ${i < 4 ? '' : 'opacity-40'}`}
                                />
                            ))}
                        </div>
                        <span className="text-[11px] font-bold tracking-tight">
                            {baker.nota} • {baker.avaliacoes} avaliações
                        </span>
                    </div>
                </div>
            </Link>

            {/* ── Content ────────────────────────────────────────────── */}
            <div className="p-8 flex flex-col flex-grow bg-gradient-to-b from-white to-mellow-yellow-50/20">
                <p className="text-cosy-brown-500 mb-8 flex-grow text-sm leading-relaxed font-medium opacity-80 group-hover:opacity-100 transition-opacity">
                    {baker.descricao}
                </p>

                {/* Footer: location + arrow */}
                <Card
                    variant="info"
                    className="flex justify-between items-center p-4 mt-auto group-hover:shadow-md group-hover:border-mellow-yellow-200 transition-all"
                >
                    <div className="flex flex-col">
                        <span className="text-[9px] font-black text-cosy-brown-300 uppercase tracking-widest mb-0.5">
                            Localização
                        </span>
                        <div className="flex items-center text-cosy-brown-700 text-[11px] font-black tracking-tight">
                            <MapPin className="w-3 h-3 mr-1.5 text-sweet-pink animate-bounce" />
                            {baker.cidade}, {baker.estado}
                        </div>
                    </div>

                    <Link to={to} tabIndex={-1}>
                        <Button
                            variant="dark"
                            size="sm"
                            icon
                            className="rounded-xl"
                            aria-label={`Ver confeitaria ${baker.nome}`}
                        >
                            <ArrowRight className="w-5 h-5" />
                        </Button>
                    </Link>
                </Card>
            </div>
        </Card>
    );
};

export default BakerCard;
