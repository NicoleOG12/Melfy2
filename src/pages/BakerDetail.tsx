import React from 'react';
import { useParams, Link } from 'react-router-dom';
import {
    MapPin,
    Star,
    Check,
    ShoppingBag,
    Store
} from 'lucide-react';
import { useSingleLojaController } from '../controllers/useLojas';
import { useBakerProductsController } from '../controllers/useProducts';
import type { Produto } from '../types/doce';
import ProdutoCard from '../components/ProdutoCard';
import ProdutoModal from '../components/ProdutoModal';

const BakerDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const { loja, loading: lojaLoading } = useSingleLojaController(id);
    const { products, loading: productsLoading } = useBakerProductsController(id);
    
    // Modal state for Product details
    const [selectedProduct, setSelectedProduct] = React.useState<Produto | null>(null);
    const [isModalOpen, setIsModalOpen] = React.useState(false);

    const handleCardClick = (product: Produto) => {
        setSelectedProduct(product);
        setIsModalOpen(true);
    };

    if (lojaLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#fdfcf7]">
                <div className="w-16 h-16 border-4 border-[#ebd9c1] border-t-cosy-brown-800 rounded-full animate-spin"></div>
            </div>
        );
    }

    if (!loja) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-[#fdfcf7] p-6 text-center">
                <div className="bg-mellow-yellow-100 p-8 rounded-full mb-6">
                    <Store className="w-16 h-16 text-cosy-brown-400" />
                </div>
                <h2 className="text-3xl font-black text-cosy-brown-800 mb-4 font-delius">Confeitaria não encontrada</h2>
                <p className="text-cosy-brown-400 mb-8 max-w-sm">Esta loja pode ter mudado de endereço ou não estar mais ativa em nossa plataforma.</p>
                <Link
                    to="/doces"
                    className="px-8 py-4 bg-cosy-brown-800 text-white rounded-2xl font-black transition-transform hover:scale-105 active:scale-95"
                >
                    Explorar outros doces
                </Link>
            </div>
        );
    }

    return (
        <main className="min-h-screen bg-[#fdfcf7] pb-24">

            {/* Baker Header Backdrop */}
            <div className="h-48 md:h-64 bg-gradient-to-r from-mellow-yellow-200 to-sweet-pink/20 relative">
                <div className="absolute inset-0 bg-white/10 backdrop-blur-[2px]" />
            </div>

            <div className="container mx-auto px-5">
                {/* Profile Card Overlay */}
                <div className="relative -mt-24 md:-mt-32 mb-16">
                    <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-2xl shadow-cosy-brown-900/5 border border-cosy-brown-50 flex flex-col md:flex-row gap-8 items-center md:items-start text-center md:text-left">
                        {/* PFP */}
                        <div className="relative shrink-0">
                            <div className="w-32 h-32 md:w-48 md:h-48 rounded-[2.5rem] overflow-hidden border-4 border-white shadow-xl">
                                <img
                                    src={loja.pfp || loja.fotoPerfil || `https://ui-avatars.com/api/?name=${encodeURIComponent(loja.nomeLoja || loja.nome)}&background=FFD166&color=4A2014`}
                                    className="w-full h-full object-cover"
                                    alt={loja.nomeLoja || loja.nome}
                                />
                            </div>
                            <div className="absolute -bottom-2 -right-2 bg-green-500 text-white p-2 rounded-2xl border-4 border-white shadow-lg">
                                <Check className="w-5 h-5" />
                            </div>
                        </div>

                        {/* Info */}
                        <div className="flex-1 space-y-4">
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                <div>
                                    <h1 className="text-4xl md:text-5xl font-black text-cosy-brown-900 font-delius mb-2">
                                        {loja.nomeLoja || loja.loja_nome || loja.nome}
                                    </h1>
                                    <div className="flex items-center justify-center md:justify-start gap-4 text-cosy-brown-400 font-bold">
                                        <div className="flex items-center gap-1.5 bg-mellow-yellow-50 text-mellow-yellow-700 px-3 py-1 rounded-full text-sm">
                                            <Star className="w-4 h-4 fill-current" />
                                            <span>{loja.nota} ({loja.avaliacoes})</span>
                                        </div>
                                        <div className="flex items-center gap-1.5 text-sm">
                                            <MapPin className="w-4 h-4" />
                                            <span>{loja.cidade}, {loja.estado}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <p className="text-lg text-cosy-brown-500 leading-relaxed max-w-2xl font-medium">
                                {loja.descricao}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Products Section */}
                <div>
                    <div className="flex items-end justify-between mb-12">
                        <div>
                            <span className="text-sweet-pink font-black uppercase tracking-[0.3em] text-[10px] block mb-2">Vitrine Exclusiva</span>
                            <h2 className="text-4xl font-black text-cosy-brown-900 font-delius">Docinhos da <span className="text-mellow-yellow-600">Artesã</span></h2>
                        </div>
                        <div className="bg-white px-5 py-2.5 rounded-2xl border border-cosy-brown-100 text-sm font-black text-cosy-brown-400">
                            {products.length} {products.length === 1 ? 'Produto' : 'Produtos'}
                        </div>
                    </div>

                    {productsLoading ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                            {[1, 2, 3, 4].map(i => (
                                <div key={i} className="h-96 bg-white animate-pulse rounded-[2.5rem] border border-cosy-brown-50" />
                            ))}
                        </div>
                    ) : products.length === 0 ? (
                        <div className="text-center py-20 bg-white rounded-[3rem] border border-dashed border-cosy-brown-100">
                            <ShoppingBag className="w-12 h-12 text-cosy-brown-100 mx-auto mb-4" />
                            <h3 className="text-xl font-black text-cosy-brown-400">Nenhum produto cadastrado ainda.</h3>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                            {products.map((product: any) => (
                                <ProdutoCard key={product.id_produto} produto={product} onCardClick={handleCardClick} />
                            ))}
                        </div>
                    )}
                </div>
            </div>
            
            {/* ProdutoModal integration */}
            {selectedProduct && (
                <ProdutoModal 
                    isOpen={isModalOpen} 
                    onClose={() => setIsModalOpen(false)} 
                    produto={selectedProduct as any} 
                    loja={loja as any}
                    onAddCarrinho={(qtd) => {
                        console.log('Adicionado ao carrinho!', qtd);
                        setIsModalOpen(false);
                    }} 
                />
            )}
        </main>
    );
};

export default BakerDetail;
