import { useProductsController } from '../controllers/useProducts';
import { useLojasController } from '../controllers/useLojas';
import { useCategoriesController } from '../controllers/useCategories';
import React from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/features/Hero';
import ProductCard from '../components/features/ProductCard';
import BakerCard from '../components/features/BakerCard';
import HowItWorks from '../components/features/HowItWorks';
import CategoryHexagon from '../components/features/CategoryHexagon';
import Carousel from '../components/ui/Carousel';
import { ArrowRight, ChevronLeft, ChevronRight, Cookie } from 'lucide-react';
import type { Category, Baker as Loja, Product } from '../types';

const Home: React.FC = () => {
    const { products, loading: productsLoading } = useProductsController(3);
    const { lojas: bakers, loading: bakersLoading } = useLojasController(3);
    const { categories, loading: categoriesLoading } = useCategoriesController();

    const scrollHorizontal = (id: string, distance: number) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollBy({ left: distance, behavior: 'smooth' });
        }
    };

    return (
        <main className="min-h-screen bg-[#FFF9E6]">
            <Hero />

            <section className="relative overflow-hidden pt-48 pb-20 bg-[#FFF9E6]">
                <img src="/assets/img/Home/chocolate-wave-2.svg" alt="chocolate wave" className="absolute top-0 left-0 w-full pointer-events-none" />

                <div className="container mx-auto px-5 relative z-10">
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
                        <div className="text-cosy-brown-900">
                            <span className="text-cosy-brown-600 font-black uppercase tracking-[0.3em] text-[10px] block mb-4">Descubra seu favorito</span>
                            <h2 className="text-4xl md:text-6xl font-black font-delius leading-tight">
                                Doces <span className="text-[#B38F00]">Queridinhos</span>
                            </h2>
                        </div>
                        <div className="flex gap-4">
                            <button
                                onClick={() => scrollHorizontal('home-category-scroll', -300)}
                                className="w-14 h-14 bg-white flex items-center justify-center rounded-2xl text-cosy-brown-800 hover:bg-mellow-yellow-400 transition-all shadow-sm active:scale-90"
                            >
                                <ChevronLeft className="w-8 h-8" />
                            </button>
                            <button
                                onClick={() => scrollHorizontal('home-category-scroll', 300)}
                                className="w-14 h-14 bg-white flex items-center justify-center rounded-2xl text-cosy-brown-800 hover:bg-mellow-yellow-400 transition-all shadow-sm active:scale-90"
                            >
                                <ChevronRight className="w-8 h-8" />
                            </button>
                        </div>
                    </div>

                    <div
                        id="home-category-scroll"
                        className="flex gap-14 overflow-x-auto pb-8 scrollbar-hide snap-x cursor-grab active:cursor-grabbing"
                    >
                        {categoriesLoading ? (
                            <div className="flex gap-14">
                                {[1, 2, 3, 4, 5, 6].map(i => (
                                    <div key={i} className="w-24 h-32 bg-cosy-brown-100/50 animate-pulse rounded-[2rem]" />
                                ))}
                            </div>
                        ) : (
                            categories.map((cat: Category) => (
                                <Link key={cat.id_categoria} to={`/doces?category=${encodeURIComponent(cat.nome)}`} className="snap-start shrink-0">
                                    <CategoryHexagon
                                        nome={cat.nome}
                                        icone={cat.icone}
                                    />
                                </Link>
                            ))
                        )}
                    </div>
                </div>
            </section>

            <section className="py-24 bg-[#F5EEE6] relative overflow-hidden" id="products">
                <div className="max-w-[1300px] mx-auto px-5 relative z-10">
                    <div className="text-center mb-20 text-cosy-brown-900">
                        <span className="text-cosy-brown-600 font-black uppercase tracking-[0.3em] text-[10px] block mb-6">Os mais amados</span>
                        <h2 className="text-5xl md:text-6xl font-black mb-8 leading-tight">
                            <span className="font-delius text-cosy-brown-50">Seleção Especial</span> <br />
                            da nossa Vitrine
                        </h2>
                        <p className="text-lg md:text-xl text-cosy-brown-800/70 max-w-2xl mx-auto font-medium leading-relaxed">
                            Docinhos que estão conquistando corações e paladares por todo o Brasil. Qual será o seu hoje?
                        </p>
                    </div>

                    {productsLoading ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="h-[450px] bg-white/50 animate-pulse rounded-[3rem]" />
                            ))}
                        </div>
                    ) : (
                        <Carousel
                            mobileOnly
                            desktopCols={3}
                            slideWidth="w-[80vw] sm:w-[60vw] md:w-[44vw]"
                            showArrows
                            showDots
                        >
                            {products.map((product: Product) => (
                                <ProductCard key={product.id_produto} product={product} />
                            ))}
                        </Carousel>
                    )}

                    <div className="text-center mt-20">
                        <Link to="/doces" className="inline-flex items-center gap-4 px-10 py-5 bg-sweet-pink hover:bg-pink-400 text-white rounded-[2rem] font-black text-lg shadow-[0_20px_40px_-10px_rgba(255,107,157,0.3)] transform hover:-translate-y-2 active:scale-95 transition-all duration-300">
                            Explorar vitrine completa <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                </div>
            </section>

            <HowItWorks />

            <section id="bakers" className="py-24 bg-[#FFF5F7] relative overflow-hidden">
                <div className="container mx-auto px-5">
                    <div className="mb-20">
                        <div className="text-center text-cosy-brown-900 max-w-3xl mx-auto">
                            <span className="text-sweet-pink font-black uppercase tracking-[0.3em] text-[10px] block mb-6 font-bold">Nossas Estrelas</span>
                            <h2 className="text-5xl md:text-6xl font-black mb-6 leading-[1.1]">
                                <span className="font-delius text-cosy-brown-500">Artesãos</span><br />
                                da Felicidade
                            </h2>
                            <p className="text-lg md:text-xl text-cosy-brown-800/80 font-medium">
                                Conheça os talentos locais que transformam ingredientes em pura magia e adoçam o Melfy todos os dias! 💛
                            </p>
                        </div>
                    </div>

                    {bakersLoading ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="h-[550px] bg-cosy-brown-100 animate-pulse rounded-[4rem]" />
                            ))}
                        </div>
                    ) : (
                        <Carousel
                            mobileOnly
                            desktopCols={3}
                            slideWidth="w-[80vw] sm:w-[65vw] md:w-[46vw]"
                            showArrows
                            showDots
                        >
                            {bakers.map((baker: Loja) => (
                                <BakerCard key={(baker.id_loja || baker.idLoja) as string} baker={baker} />
                            ))}
                        </Carousel>
                    )}
                </div>
            </section>

            <section className="py-24 bg-gradient-to-r from-[#9C6A2D] to-[#754F1F] text-white overflow-hidden relative">
                <div className="container mx-auto px-6 text-center relative z-10">
                    <h2 className="text-4xl md:text-5xl font-bold mb-8">
                        <span className="font-delius text-5xl md:text-6xl block mb-4">Pronto para começar?</span>
                        Sua próxima aventura doce espera por você!
                    </h2>
                    <p className="text-xl mb-12 max-w-2xl mx-auto opacity-90">
                        Junte-se a milhares de confeiteiras e amantes de doces que já transformaram suas paixões em realidade com o Melfy.
                    </p>

                    <div className="flex flex-col sm:flex-row justify-center gap-6">
                        <Link to="/vender" className="px-10 py-5 bg-[#FFDD4D] hover:bg-[#FFD11A] text-[#754F1F] rounded-full font-bold text-lg shadow-lg hover:-translate-y-1 transition-all flex items-center justify-center">
                            Quero vender doces
                        </Link>
                        <Link to="/doces" className="px-10 py-5 bg-white hover:bg-gray-100 text-[#754F1F] rounded-full font-bold text-lg shadow-lg hover:-translate-y-1 transition-all flex items-center justify-center">
                            <Cookie className="mr-2 w-5 h-5" /> Quero comprar doces
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Home;
