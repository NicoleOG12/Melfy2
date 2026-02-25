import React from 'react';
import { useProducts } from '../hooks/useProducts';
import { useBakers } from '../hooks/useBakers';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import BakerCard from '../components/BakerCard';
import HowItWorks from '../components/HowItWorks';

const Home: React.FC = () => {
    const { products, loading: productsLoading } = useProducts(4);
    const { bakers, loading: bakersLoading } = useBakers(3);

    return (
        <main className="min-h-screen pt-[80px]">
            <Hero />

            {/* Nossos Doces */}
            <section className="min-h-screen py-16 bg-cosy-brown-200 relative pt-32" id="products">
                <img src="/assets/img/Home/chocolate-wave-2.svg" alt="chocolate wave" className="absolute top-0 w-full" />
                <div className="max-w-[1200px] mx-auto px-5 mt-12 relative z-10">
                    <div className="text-center mb-20">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-cosy-brown-700">
                            <span className="font-delius text-5xl md:text-6xl">Nossos doces</span> <br />
                            mais populares
                        </h2>
                        <p className="text-xl text-cosy-brown-600 max-w-2xl mx-auto">
                            Descubra os doces que estão encantando nossos clientes
                        </p>
                    </div>

                    {productsLoading ? (
                        <div className="flex justify-center items-center h-64">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cosy-brown-600"></div>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {products.map((product) => (
                                <ProductCard key={product.id_produto} product={product} />
                            ))}
                        </div>
                    )}

                    <div className="text-center mt-12">
                        <a href="/doces" className="inline-block px-8 py-3 bg-mellow-yellow-400 hover:bg-mellow-yellow-500 text-cosy-brown-700 rounded-full font-bold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300">
                            Ver todos os doces <i className="fas fa-arrow-right ml-2"></i>
                        </a>
                    </div>
                </div>
            </section>

            <HowItWorks />

            {/* Confeitarias em Destaque */}
            <section id="bakers" className="py-20 bg-mellow-yellow-100 relative overflow-hidden">
                <div className="max-w-[1200px] mx-auto px-5">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-cosy-brown-700">
                            <span className="font-delius text-5xl md:text-6xl">Confeitarias em destaque</span><br />
                            feitas com amor e muito sabor!
                        </h2>
                        <p className="text-xl text-cosy-brown-600 max-w-2xl mx-auto">
                            Conheça algumas das confeitarias que adoçam o Melfy com seus doces irresistíveis 💛
                        </p>
                    </div>

                    {bakersLoading ? (
                        <div className="flex justify-center items-center h-64">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cosy-brown-600"></div>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {bakers.map((baker, idx) => (
                                <BakerCard key={idx} baker={baker} />
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* CTA Final */}
            <section className="py-20 flex items-center justify-center bg-gradient-to-r from-cosy-brown-600 to-cosy-brown-700 text-white relative overflow-hidden">
                <div className="max-w-[1200px] mx-auto px-5 text-center">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        <span className="font-delius text-5xl md:text-6xl block mb-4">Pronto para começar?</span>
                        Sua próxima aventura doce espera por você!
                    </h2>
                    <p className="text-xl mb-10 max-w-2xl mx-auto opacity-90">
                        Junte-se a milhares de confeiteiras e amantes de doces que já transformaram suas paixões em realidade com o Melfy.
                    </p>

                    <div className="flex flex-col sm:flex-row justify-center gap-6">
                        <a href="/vender" className="px-8 py-4 bg-mellow-yellow-400 hover:bg-mellow-yellow-500 text-cosy-brown-700 rounded-full font-bold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center">
                            <i className="fas fa-oven mr-2"></i> Quero vender doces
                        </a>
                        <a href="/doces" className="px-8 py-4 bg-white hover:bg-gray-100 text-cosy-brown-700 rounded-full font-bold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center">
                            <i className="fas fa-cookie mr-2"></i> Quero comprar doces
                        </a>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Home;
