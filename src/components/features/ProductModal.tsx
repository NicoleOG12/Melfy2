import React, { useState } from 'react';
import { X, Minus, Plus, ShoppingBag, Star } from 'lucide-react';
import type { Product, Baker as Loja } from '../../types';
import { useCart } from '../../context/CartContext';

interface ProductModalProps {
    product: Product | null;
    isOpen: boolean;
    onClose: () => void;
    lojas: Loja[];
}

const ProductModal: React.FC<ProductModalProps> = ({ product, isOpen, onClose, lojas }) => {
    const [quantity, setQuantity] = useState(1);
    const { addToCart } = useCart();

    if (!isOpen || !product) return null;

    const loja = lojas.find(l => (l.id_loja || l.idLoja) === product.id_loja) || {
        nome: product.loja_nome || 'Confeitaria',
        pfp: product.pfp || '',
        fotoPerfil: '',
        loja_nome: '',
        nomeLoja: ''
    };

    const handleUpdateQuantity = (delta: number) => {
        setQuantity(prev => Math.max(1, prev + delta));
    };

    const formatPrice = (price?: string | number) => {
        if (!price) return 'R$ 0,00';
        return Number(price).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    };

    return (
        <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4">
            {/* Overlay */}
            <div
                className="absolute inset-0 bg-cosy-brown-900/40 backdrop-blur-md animate-in fade-in duration-500"
                onClick={onClose}
            />

            {/* Modal Content */}
            <div className="relative bg-white w-full max-w-[1000px] max-h-[92vh] rounded-[3.5rem] overflow-hidden shadow-[0_30px_60px_-15px_rgba(74,32,20,0.3)] flex flex-col md:flex-row animate-in zoom-in-95 fade-in duration-500 border border-white/20">
                <button
                    onClick={onClose}
                    className="absolute top-6 right-6 z-10 p-2.5 bg-white/90 backdrop-blur rounded-full text-cosy-brown-700 hover:bg-sweet-pink hover:text-white transition-all shadow-lg active:scale-90 group"
                >
                    <X className="w-6 h-6 transition-transform group-hover:rotate-90" />
                </button>

                {/* Left Side: Media/Image */}
                <div className="w-full md:w-1/2 h-[350px] md:h-auto bg-cosy-brown-50 relative overflow-hidden">
                    <img
                        src={product.midia?.imagens?.[0]?.path || product.foto}
                        alt={product.nome}
                        className="w-full h-full object-cover transition-transform duration-[2s] hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-cosy-brown-900/20 to-transparent" />

                    {/* Floating Info Tag */}
                    <div className="absolute bottom-8 left-8">
                        <div className="bg-white/95 backdrop-blur-sm px-5 py-3 rounded-2xl shadow-xl border border-white/50 animate-in slide-in-from-bottom-4 duration-700">
                            <span className="text-[10px] font-black text-cosy-brown-400 uppercase tracking-widest block mb-1">Destaque</span>
                            <span className="text-sm font-bold text-cosy-brown-800">Doce Artesanal Premium</span>
                        </div>
                    </div>
                </div>

                {/* Right Side: Information & Actions */}
                <div className="w-full md:w-1/2 p-10 md:p-14 overflow-y-auto flex flex-col bg-white">
                    {/* Vendor Header */}
                    <div className="flex items-center gap-4 mb-8 p-3 bg-mellow-yellow-50/50 rounded-2xl border border-mellow-yellow-100/50">
                        <div className="relative">
                            <img
                                src={loja.pfp || loja.fotoPerfil || '/assets/img/Geral/melfy-logo.svg'}
                                alt={loja.nome}
                                className="w-12 h-12 rounded-full border-2 border-white shadow-md object-cover"
                            />
                            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full shadow-sm" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-sm font-black text-cosy-brown-800 uppercase tracking-tight">{loja.nome || loja.loja_nome || loja.nomeLoja}</span>
                            <div className="flex items-center gap-1.5">
                                <div className="flex items-center text-mellow-yellow-500">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className="w-3 h-3 fill-current" />
                                    ))}
                                </div>
                                <span className="text-[11px] font-bold text-cosy-brown-400">4.9 (120+)</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex-grow">
                        <h2 className="text-4xl font-delius font-black text-cosy-brown-700 mb-4 leading-tight">{product.nome}</h2>
                        <div className="flex items-center gap-3 mb-6">
                            <span className="bg-sweet-pink/10 text-sweet-pink px-4 py-1 rounded-full text-[11px] font-black uppercase tracking-widest">
                                {product.categorias?.[0] || product.categoria || "Doce"}
                            </span>
                        </div>

                        <p className="text-cosy-brown-500 text-lg leading-relaxed mb-10 font-medium">
                            {product.descricao || product.subtitulo || "Nenhuma descrição disponível. Este doce é feito com ingredientes selecionados e muito carinho para adoçar o seu momento."}
                        </p>

                        <div className="flex flex-col gap-1 mb-12">
                            <span className="text-[11px] font-bold text-cosy-brown-300 uppercase tracking-widest">Valor Unitário</span>
                            <div className="flex items-center gap-3">
                                <span className="text-4xl font-black text-cosy-brown-800">
                                    {formatPrice(product.valor_uni || product.preco)}
                                </span>
                                {product.peso && (
                                    <span className="text-xl font-bold text-cosy-brown-300 font-delius">({product.peso})</span>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Actions Area */}
                    <div className="flex flex-col sm:flex-row items-center gap-5 pt-8 border-t border-cosy-brown-50">
                        <div className="flex items-center bg-mellow-yellow-100/50 rounded-[1.5rem] p-2 border border-mellow-yellow-200/50">
                            <button
                                onClick={() => handleUpdateQuantity(-1)}
                                className="w-10 h-10 flex items-center justify-center bg-white rounded-xl shadow-sm text-cosy-brown-600 hover:text-sweet-pink transition-all active:scale-90"
                            >
                                <Minus className="w-5 h-5" />
                            </button>
                            <span className="w-12 text-center font-black text-cosy-brown-800 text-xl font-delius">
                                {quantity}
                            </span>
                            <button
                                onClick={() => handleUpdateQuantity(1)}
                                className="w-10 h-10 flex items-center justify-center bg-white rounded-xl shadow-sm text-cosy-brown-600 hover:text-sweet-pink transition-all active:scale-90"
                            >
                                <Plus className="w-5 h-5" />
                            </button>
                        </div>

                        <button
                            onClick={() => {
                                addToCart(product, quantity);
                                onClose();
                            }}
                            className="flex-1 w-full bg-cosy-brown-800 hover:bg-sweet-pink text-white py-5 px-10 rounded-[1.5rem] font-black text-lg flex items-center justify-center gap-4 shadow-[0_15px_30px_-10px_rgba(74,32,20,0.3)] hover:shadow-sweet-pink/30 hover:-translate-y-1 transition-all duration-300 active:scale-95 group/bag"
                        >
                            <ShoppingBag className="w-6 h-6 transition-transform group-hover/bag:scale-110" />
                            ADICIONAR À SACOLA
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductModal;
