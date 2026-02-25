import React from 'react';
import type { Baker } from '../types';

interface BakerCardProps {
    baker: Baker;
}

const BakerCard: React.FC<BakerCardProps> = ({ baker }) => {
    return (
        <div className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 flex flex-col h-full">
            <div className="relative h-48 overflow-hidden">
                <img src={baker.pfp}
                    alt={baker.nome} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="text-xl font-bold">{baker.nome}</h3>
                    <div className="flex items-center mt-1">
                        <i className="fas fa-star text-mellow-yellow-400 mr-1"></i>
                        <span className="text-sm font-semibold">4.8 (82 avaliações)</span>
                    </div>
                </div>
            </div>
            <div className="p-6 flex flex-col flex-grow">
                <p className="text-cosy-brown-600 mb-6 flex-grow text-sm">
                    {baker.descricao || "Confeitaria artesanal especializada em doces finos e personalizados."}
                </p>
                <div className="flex justify-between items-center mt-auto">
                    <span className="text-cosy-brown-700 font-bold text-sm">
                        {baker.cidade || "São Paulo"}, {baker.estado || "SP"}
                    </span>
                    <a href="#" className="px-4 py-2 bg-mellow-yellow-400 hover:bg-mellow-yellow-500 text-cosy-brown-700 rounded-full font-bold text-xs transition-colors flex items-center">
                        Ver doces <i className="fas fa-arrow-right ml-1"></i>
                    </a>
                </div>
            </div>
        </div>
    );
};

export default BakerCard;
