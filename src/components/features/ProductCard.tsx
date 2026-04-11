import React from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '../../types';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { ShoppingBag, Star, Heart } from 'lucide-react';

interface ProductCardProps {
    product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
    const { addToCart } = useCart();
    const { isLoggedIn, user } = useAuth();
    const isConfeiteira = isLoggedIn && (user?.role as string) === 'confeiteira';
    const isEntregador = isLoggedIn && (user?.role as string) === 'entregador';
    const canBuy = !isConfeiteira && !isEntregador;
    const categorias = product.categorias ? product.categorias.join(", ") : (product.categoria || "Doces");
    const imagem = product.midia?.imagens?.[0]?.path || product.foto || "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1000&q=80";

    const formatPrice = (price?: string | number) => {
        if (!price) return 'R$ 0,00';
        return Number(price).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    };

    return (
        <div className="bg-white rounded-[2.5rem] overflow-hidden shadow-[0_10px_30px_-15px_rgba(74,32,20,0.1)] hover:shadow-[0_20px_40px_-15px_rgba(74,32,20,0.15)] transition-all duration-500 transform hover:-translate-y-2 relative group flex flex-col h-full border border-cosy-brown-100/50">

            <Link to={`/produto/${product.id_produto}`} className="relative h-64 overflow-hidden m-4 rounded-[2rem] block">
                <img src={imagem}
                    alt={product.nome}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-cosy-brown-900/40 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>

                <div className="absolute top-4 left-4">
                    <span className="bg-white/95 backdrop-blur-sm text-cosy-brown-700 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm flex items-center gap-1.5">
                        <div className="w-1.5 h-1.5 rounded-full bg-mellow-yellow-500 animate-pulse" />
                        {categorias.split(',')[0]}
                    </span>
                </div>

                <button className="absolute top-4 right-4 w-11 h-11 bg-white/95 backdrop-blur-sm rounded-full flex items-center justify-center text-sweet-pink shadow-md hover:bg-sweet-pink hover:text-white transition-all transform active:scale-90 group/heart" onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}>
                    <Heart className="w-5 h-5 transition-transform group-hover/heart:scale-110" />
                </button>

                <div className="absolute bottom-4 left-4 right-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <div className="bg-white/95 backdrop-blur-sm p-3 rounded-2xl shadow-xl flex items-center justify-between">
                        <div className="flex -space-x-2">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="w-6 h-6 rounded-full border-2 border-white bg-mellow-yellow-100 flex items-center justify-center text-[10px] text-cosy-brown-600 font-bold overflow-hidden">
                                    <img src={`https://i.pravatar.cc/100?u=${i}-${product.id_produto || 'user'}`} alt="User" />
                                </div>
                            ))}
                        </div>
                        <span className="text-[10px] font-bold text-cosy-brown-400 font-delius">+12 amaram</span>
                    </div>
                </div>
            </Link>


            <div className="px-6 pb-6 flex flex-col flex-grow">
                <Link to={`/produto/${product.id_produto}`} className="flex justify-between items-start mb-2 no-underline">
                    <h3 className="text-xl font-bold text-cosy-brown-700 line-clamp-1 font-delius group-hover:text-sweet-pink transition-colors">{product.nome}</h3>
                </Link>

                <Link to={`/produto/${product.id_produto}`} className="text-cosy-brown-500 mb-4 text-xs line-clamp-2 flex-grow leading-relaxed font-medium opacity-80 group-hover:opacity-100 transition-opacity no-underline">
                    {product.descricao || product.subtitulo || "Um toque de doçura artesanal preparado especialmente para o seu dia ser mais feliz."}
                </Link>


                <Link
                    to={`/confeitaria/${product.id_loja || ''}`}
                    className="flex items-center gap-3 mb-5 p-2 bg-mellow-yellow-50/50 rounded-2xl border border-mellow-yellow-100/50 hover:bg-mellow-yellow-100 hover:border-mellow-yellow-300 transition-all no-underline group/baker"
                >
                    <div className="relative shrink-0">
                        <img
                            src={product.pfp || `https://ui-avatars.com/api/?name=${encodeURIComponent(product.nome_confeiteira || 'Melfy')}&background=FFD166&color=4A2014`}
                            alt="Confeiteira"
                            className="w-8 h-8 rounded-full border-2 border-white shadow-sm object-cover"
                        />
                        <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full shadow-sm" />
                    </div>
                    <div className="flex flex-col min-w-0">
                        <span className="text-[10px] font-black text-cosy-brown-800 line-clamp-1 uppercase tracking-tighter group-hover/baker:text-cosy-brown-900">
                            {product.nome_confeiteira || product.loja_nome || "Melfy Doçuras"}
                        </span>
                        <div className="flex items-center gap-1">
                            <Star className="w-2.5 h-2.5 fill-mellow-yellow-500 text-mellow-yellow-500" />
                            <span className="text-[9px] font-bold text-cosy-brown-400">4.9 Confeiteira Nível 1</span>
                        </div>
                    </div>
                </Link>

                <div className="flex items-center justify-between mt-auto pt-4 border-t border-cosy-brown-50">
                    <div className="flex flex-col">
                        <span className="text-[10px] font-bold text-cosy-brown-300 uppercase tracking-widest">A partir de</span>
                        <span className="text-2xl font-black text-cosy-brown-700">{formatPrice(product.valor_uni || product.preco)}</span>
                    </div>

                    {canBuy && (
                        <button
                            onClick={() => addToCart(product, 1)}
                            className="w-14 h-14 bg-cosy-brown-600 hover:bg-sweet-pink text-white rounded-2xl flex items-center justify-center transition-all shadow-lg hover:shadow-sweet-pink/30 hover:-rotate-6 active:scale-90 group/btn"
                            title="Adicionar ao carrinho"
                        >
                            <ShoppingBag className="w-6 h-6 transition-transform group-hover/btn:scale-110" />
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
