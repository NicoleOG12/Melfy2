import React from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '../../types';
import { useCart } from '../../context/CartContext';
import { ShoppingBag, Star, Heart } from 'lucide-react';
import Card from './Card';
import Button from './Button';
import Badge from './Badge';
import Avatar from './Avatar';

interface ProductCardProps {
    product: Product;
}

const formatPrice = (price?: string | number) => {
    if (!price) return 'R$ 0,00';
    return Number(price).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
};

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
    const { addToCart } = useCart();
    const categorias = product.categorias
        ? product.categorias.join(', ')
        : product.categoria || 'Doces';
    const imagem =
        product.midia?.imagens?.[0]?.path ||
        product.foto ||
        'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1000&q=80';

    return (
        <Card
            variant="default"
            hoverable
            className="relative flex flex-col h-full group"
        >
            {/* ── Image area ─────────────────────────────────────────── */}
            <Link
                to={`/produto/${product.id_produto}`}
                className="relative h-64 overflow-hidden m-4 rounded-[2rem] block"
            >
                <img
                    src={imagem}
                    alt={product.nome}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                />
                {/* gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-cosy-brown-900/40 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                {/* Category badge */}
                <div className="absolute top-4 left-4">
                    <Badge variant="category" label={categorias.split(',')[0].trim()} />
                </div>

                {/* Favorite button */}
                <button
                    className="absolute top-4 right-4 w-11 h-11 bg-white/95 backdrop-blur-sm rounded-full flex items-center justify-center text-sweet-pink shadow-md hover:bg-sweet-pink hover:text-white transition-all transform active:scale-90 group/heart"
                    onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
                    aria-label="Favoritar"
                >
                    <Heart className="w-5 h-5 transition-transform group-hover/heart:scale-110" />
                </button>

                {/* Hover social proof */}
                <div className="absolute bottom-4 left-4 right-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <div className="bg-white/95 backdrop-blur-sm p-3 rounded-2xl shadow-xl flex items-center justify-between">
                        <div className="flex -space-x-2">
                            {[1, 2, 3].map((i) => (
                                <div
                                    key={i}
                                    className="w-6 h-6 rounded-full border-2 border-white bg-mellow-yellow-100 overflow-hidden"
                                >
                                    <img
                                        src={`https://i.pravatar.cc/100?u=${i}-${product.id_produto || 'user'}`}
                                        alt="User"
                                    />
                                </div>
                            ))}
                        </div>
                        <span className="text-[10px] font-bold text-cosy-brown-400 font-delius">
                            +12 amaram
                        </span>
                    </div>
                </div>
            </Link>

            {/* ── Content ────────────────────────────────────────────── */}
            <div className="px-6 pb-6 flex flex-col flex-grow">
                {/* Name */}
                <Link
                    to={`/produto/${product.id_produto}`}
                    className="no-underline mb-2 block"
                >
                    <h3 className="text-xl font-bold text-cosy-brown-700 line-clamp-1 font-delius group-hover:text-sweet-pink transition-colors">
                        {product.nome}
                    </h3>
                </Link>

                {/* Description */}
                <Link
                    to={`/produto/${product.id_produto}`}
                    className="text-cosy-brown-500 mb-4 text-xs line-clamp-2 flex-grow leading-relaxed font-medium opacity-80 group-hover:opacity-100 transition-opacity no-underline"
                >
                    {product.descricao ||
                        product.subtitulo ||
                        'Um toque de doçura artesanal preparado especialmente para o seu dia ser mais feliz.'}
                </Link>

                {/* Baker link */}
                <Link
                    to={`/confeitaria/${product.id_loja || ''}`}
                    className="flex items-center gap-3 mb-5 p-2 bg-mellow-yellow-50/50 rounded-2xl border border-mellow-yellow-100/50 hover:bg-mellow-yellow-100 hover:border-mellow-yellow-300 transition-all no-underline group/baker"
                >
                    <Avatar
                        src={product.pfp}
                        name={product.nome_confeiteira || product.loja_nome || 'Melfy'}
                        size="sm"
                        online
                    />
                    <div className="flex flex-col min-w-0">
                        <span className="text-[10px] font-black text-cosy-brown-800 line-clamp-1 uppercase tracking-tighter group-hover/baker:text-cosy-brown-900">
                            {product.nome_confeiteira || product.loja_nome || 'Melfy Doçuras'}
                        </span>
                        <div className="flex items-center gap-1">
                            <Star className="w-2.5 h-2.5 fill-mellow-yellow-500 text-mellow-yellow-500" />
                            <span className="text-[9px] font-bold text-cosy-brown-400">
                                4.9 Confeiteira Nível 1
                            </span>
                        </div>
                    </div>
                </Link>

                {/* Price + Cart */}
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-cosy-brown-50">
                    <div className="flex flex-col">
                        <span className="text-[10px] font-bold text-cosy-brown-300 uppercase tracking-widest">
                            A partir de
                        </span>
                        <span className="text-2xl font-black text-cosy-brown-700">
                            {formatPrice(product.valor_uni || product.preco)}
                        </span>
                    </div>

                    <Button
                        variant="primary"
                        size="md"
                        icon
                        onClick={() => addToCart(product, 1)}
                        title="Adicionar ao carrinho"
                        aria-label="Adicionar ao carrinho"
                        className="hover:-rotate-6"
                    >
                        <ShoppingBag className="w-6 h-6" />
                    </Button>
                </div>
            </div>
        </Card>
    );
};

export default ProductCard;
