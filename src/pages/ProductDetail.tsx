import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
    ShoppingBag,
    Star,
    Heart,
    Share2,
    ShieldCheck,
    Truck,
    ArrowLeft,
    Plus,
    Minus,
    Check
} from 'lucide-react';
import { useSingleProductController, useProductsController } from '../controllers/useProducts';
import { useCart } from '../context/CartContext';
import { cn } from '../lib/utils';
import ProductCard from '../components/features/ProductCard';


const ProductDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { product, loading } = useSingleProductController(id);
    const { products: moreProducts } = useProductsController(4);
    const { addToCart } = useCart();
    const [quantity, setQuantity] = useState(1);
    const [isFavorite, setIsFavorite] = useState(false);
    const [activeImage, setActiveImage] = useState(0);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#fdfcf7]">
                <div className="w-16 h-16 border-4 border-[#ebd9c1] border-t-[#4A2014] rounded-full animate-spin"></div>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-[#fdfcf7] p-6 text-center">
                <h2 className="text-3xl font-bold text-[#4A2014] mb-4">Docinho não encontrado</h2>
                <p className="text-[#92400e]/70 mb-8">O produto que você está procurando pode ter sido removido ou não estar disponível.</p>
                <button
                    onClick={() => navigate('/doces')}
                    className="flex items-center gap-2 px-8 py-4 bg-[#4A2014] text-white rounded-2xl font-bold transition-transform hover:scale-105"
                >
                    <ArrowLeft className="w-5 h-5" />
                    Voltar para a vitrine
                </button>
            </div>
        );
    }

    const price = Number(product.preco ?? product.valor_uni ?? 0);
    const images = product.midia?.imagens?.map(img => img.path) || [product.foto || '/assets/img/Logo/placeholder.png'];
    const relatedProducts = moreProducts.filter(p => p.id_produto !== product.id_produto).slice(0, 4);

    const handleAddToCart = () => {
        addToCart(product, quantity);
    };

    return (
        <main className="min-h-screen pb-20 bg-[#fdfcf7]">
            <div className="container mx-auto px-5 mt-8">

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
                    {/* Left Side: Images */}
                    <div className="lg:col-span-7 space-y-4">
                        <div className="relative aspect-square rounded-[3rem] overflow-hidden bg-white shadow-xl border border-[#ebd9c1]/50 group">
                            <img
                                src={images[activeImage]}
                                alt={product.nome}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute top-6 right-6 flex flex-col gap-3">
                                <button
                                    onClick={() => setIsFavorite(!isFavorite)}
                                    className={cn(
                                        "w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-all active:scale-90",
                                        isFavorite ? "bg-red-500 text-white" : "bg-white text-cosy-brown-400 hover:text-red-500"
                                    )}
                                >
                                    <Heart className={cn("w-6 h-6", isFavorite && "fill-current")} />
                                </button>
                                <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-cosy-brown-400 shadow-lg hover:text-[#4A2014] transition-all active:scale-90">
                                    <Share2 className="w-6 h-6" />
                                </button>
                            </div>
                        </div>

                        {/* Thumbnails */}
                        {images.length > 1 && (
                            <div className="flex gap-4 overflow-x-auto pb-2">
                                {images.map((img, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setActiveImage(index)}
                                        className={cn(
                                            "w-24 h-24 rounded-2xl overflow-hidden border-2 transition-all shrink-0",
                                            activeImage === index ? "border-[#4A2014] scale-105 shadow-md" : "border-transparent opacity-60 hover:opacity-100"
                                        )}
                                    >
                                        <img src={img} alt={`${product.nome} ${index + 1}`} className="w-full h-full object-cover" />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Right Side: Content */}
                    <div className="lg:col-span-5 flex flex-col">
                        <div className="space-y-4 mb-8">
                            <div className="flex items-center gap-3">
                                <span className="bg-[#4A2014] text-[#fef3c7] px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                                    {product.categorias?.[0] || product.categoria || "Doces"}
                                </span>
                                <div className="flex items-center gap-1">
                                    <Star className="w-4 h-4 fill-mellow-yellow-500 text-mellow-yellow-500" />
                                    <span className="text-sm font-bold text-cosy-brown-700">4.9</span>
                                    <span className="text-sm text-cosy-brown-400">(120 avaliações)</span>
                                </div>
                            </div>

                            <h1 className="text-4xl md:text-5xl font-black text-[#4A2014] leading-tight font-delius">
                                {product.nome}
                            </h1>

                            <p className="text-lg text-[#92400e]/80 leading-relaxed font-medium">
                                {product.descricao || "Descricão deliciosa indisponível no momento, mas garantimos que vale cada mordida!"}
                            </p>
                        </div>

                        <div className="bg-white rounded-3xl p-8 border border-[#ebd9c1]/50 shadow-sm space-y-8">
                            <div className="flex items-end justify-between">
                                <div className="flex flex-col">
                                    <span className="text-xs font-black text-[#92400e]/50 uppercase tracking-widest mb-1">Valor Unitário</span>
                                    <span className="text-4xl font-black text-[#4A2014]">
                                        {price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                                    </span>
                                </div>
                                <div className="flex items-center gap-4 bg-[#fdfcf7] rounded-2xl p-2 border border-[#ebd9c1]">
                                    <button
                                        onClick={() => setQuantity(q => Math.max(1, q - 1))}
                                        className="w-10 h-10 flex items-center justify-center text-[#92400e] hover:bg-[#ebd9c1]/30 rounded-xl transition-colors"
                                    >
                                        <Minus className="w-5 h-5" />
                                    </button>
                                    <span className="text-xl font-bold text-[#4A2014] w-8 text-center">{quantity}</span>
                                    <button
                                        onClick={() => setQuantity(q => q + 1)}
                                        className="w-10 h-10 flex items-center justify-center text-[#92400e] hover:bg-[#ebd9c1]/30 rounded-xl transition-colors"
                                    >
                                        <Plus className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>

                            <div className="pt-6 border-t border-[#ebd9c1]">
                                <button
                                    onClick={handleAddToCart}
                                    className="w-full py-5 bg-[#4A2014] hover:bg-[#3d1a11] text-[#fef3c7] rounded-2xl font-black uppercase tracking-widest text-lg transition-all shadow-lg hover:shadow-xl active:scale-95 flex items-center justify-center gap-3"
                                >
                                    <ShoppingBag className="w-6 h-6" />
                                    Adicionar à Sacola — {(price * quantity).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                                </button>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="flex items-center gap-3 p-3 rounded-2xl bg-green-50 text-green-700">
                                    <ShieldCheck className="w-5 h-5" />
                                    <span className="text-xs font-bold uppercase tracking-wider">Compra Segura</span>
                                </div>
                                <div className="flex items-center gap-3 p-3 rounded-2xl bg-[#fef3c7] text-[#92400e]">
                                    <Truck className="w-5 h-5" />
                                    <span className="text-xs font-bold uppercase tracking-wider">Entrega Rápida</span>
                                </div>
                            </div>
                        </div>

                        {/* Store Info */}
                        <Link
                            to={`/confeitaria/${product.id_loja || ''}`}
                            className="mt-8 flex items-center gap-4 p-4 rounded-3xl border border-[#ebd9c1]/30 hover:bg-white hover:shadow-xl hover:border-[#ebd9c1] hover:-translate-y-1 transition-all cursor-pointer group bg-white/40 backdrop-blur-sm shadow-sm"
                        >
                            <div className="relative">
                                <img
                                    src={product.pfp || `https://ui-avatars.com/api/?name=${encodeURIComponent(product.nome_confeiteira || 'Melfy')}&background=FFD166&color=4A2014`}
                                    alt="Confeiteira"
                                    className="w-14 h-14 rounded-full border-2 border-white shadow-sm object-cover"
                                />
                                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 border-2 border-white rounded-full flex items-center justify-center">
                                    <Check className="w-3 h-3 text-white" />
                                </div>
                            </div>
                            <div className="flex-1">
                                <p className="text-[10px] font-black text-[#92400e]/40 uppercase tracking-[0.2em]">Confeitaria Parceira</p>
                                <h4 className="font-black text-[#4A2014] uppercase">{product.nome_confeiteira || product.loja_nome || "Melfy Doçuras"}</h4>
                                <div className="flex items-center gap-2">
                                    <span className="text-xs font-bold text-green-600">Online agora</span>
                                    <span className="w-1 h-1 rounded-full bg-cosy-brown-200" />
                                    <span className="text-xs font-medium text-cosy-brown-400 group-hover:text-[#4A2014] transition-colors">Ver loja completa</span>
                                </div>
                            </div>
                        </Link>
                    </div>
                </div>

                {/* More Details / Tabs (Optional) */}
                <div className="mb-20">
                    <h2 className="text-3xl font-black text-[#4A2014] mb-8 font-delius">Mais Detalhes</h2>
                    <div className="prose prose-brown max-w-none text-[#92400e]/80">
                        <p>
                            Este delicioso {product.nome} é preparado com ingredientes selecionados e muito carinho.
                            Idealizado para proporcionar um momento único de prazer, combinando texturas e sabores em harmonia perfeita.
                        </p>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6 list-none p-0">
                            <li className="flex items-center gap-2 border-b border-[#ebd9c1] pb-2">
                                <span className="font-black text-[#4A2014] min-w-[120px]">Peso:</span>
                                <span>{product.peso || "Aprox. 100g"}</span>
                            </li>
                            <li className="flex items-center gap-2 border-b border-[#ebd9c1] pb-2">
                                <span className="font-black text-[#4A2014] min-w-[120px]">Categoria:</span>
                                <span>{product.categorias?.[0] || product.categoria || "Doces Artesanais"}</span>
                            </li>
                            <li className="flex items-center gap-2 border-b border-[#ebd9c1] pb-2">
                                <span className="font-black text-[#4A2014] min-w-[120px]">Validade:</span>
                                <span>Melhor consumido em até 3 dias</span>
                            </li>
                            <li className="flex items-center gap-2 border-b border-[#ebd9c1] pb-2">
                                <span className="font-black text-[#4A2014] min-w-[120px]">Adicionais:</span>
                                <span>Embalagem para presente inclusa</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Related Products */}
                {relatedProducts.length > 0 && (
                    <section className="border-t border-[#ebd9c1] pt-16">
                        <div className="flex items-end justify-between mb-12">
                            <div>
                                <span className="text-sweet-pink font-black uppercase tracking-[0.3em] text-[10px] block mb-2">Quem viueste também amou</span>
                                <h2 className="text-4xl font-black text-[#4A2014] font-delius">Outras <span className="text-[#B38F00]">Relíquias</span></h2>
                            </div>
                            <Link to="/doces" className="hidden md:flex items-center gap-2 text-[#4A2014] font-bold hover:text-sweet-pink transition-colors">
                                Ver tudo <ArrowLeft className="w-5 h-5 rotate-180" />
                            </Link>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {relatedProducts.map(p => (
                                <ProductCard key={p.id_produto} product={p} />
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </main>
    );
};

export default ProductDetail;
