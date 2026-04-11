import React, { useState, useMemo } from 'react';
import { useProductsController } from '../controllers/useProducts';
import { useCategoriesController } from '../controllers/useCategories';
import type { Product, Category } from '../types';
import SearchBar from '../components/features/SearchBar';
import ProductCard from '../components/features/ProductCard';
import { Store, RotateCcw, FilterX, SlidersHorizontal, ArrowUpDown, Tag, Banknote, X } from 'lucide-react';

const Doces: React.FC = () => {
    const { products, loading: productsLoading } = useProductsController(100);
    const { categories } = useCategoriesController();

    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
    const [selectedPriceRange, setSelectedPriceRange] = useState<string | null>(null);
    const [sortBy, setSortBy] = useState('relevant'); // relevant, price-low, price-high
    const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);

    const priceRanges = [
        { label: 'Até R$ 20', min: 0, max: 20 },
        { label: 'R$ 20 - R$ 50', min: 20, max: 50 },
        { label: 'R$ 50 - R$ 100', min: 50, max: 100 },
        { label: 'Acima de R$ 100', min: 100, max: Infinity },
    ];

    const filteredProducts = useMemo(() => {
        let result = products.filter(product => {
            const matchesSearch = product.nome.toLowerCase().includes(searchQuery.toLowerCase()) ||
                (product.descricao && product.descricao.toLowerCase().includes(searchQuery.toLowerCase()));
            const matchesCategory = !selectedCategory ||
                (product.categorias && product.categorias.includes(selectedCategory)) ||
                (product.categoria === selectedCategory);

            let matchesPrice = true;
            if (selectedPriceRange) {
                const range = priceRanges.find(r => r.label === selectedPriceRange);
                if (range) {
                    const price = Number(product.valor_uni || product.preco || 0);
                    matchesPrice = price >= range.min && price <= range.max;
                }
            }

            return matchesSearch && matchesCategory && matchesPrice;
        });

        // Sorting logic
        if (sortBy === 'price-low') {
            result.sort((a, b) => Number(a.valor_uni || a.preco || 0) - Number(b.valor_uni || b.preco || 0));
        } else if (sortBy === 'price-high') {
            result.sort((a, b) => Number(b.valor_uni || b.preco || 0) - Number(a.valor_uni || a.preco || 0));
        }

        return result;
    }, [products, searchQuery, selectedCategory, selectedPriceRange, sortBy]);


    return (
        <main className="min-h-screen pb-20 bg-mellow-yellow-100">


            <div className="container mx-auto px-5 mt-8 mb-8">
                <div className="bg-white rounded-[3.5rem] p-10 md:p-14 shadow-sm border border-cosy-brown-100/50 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-mellow-yellow-100/40 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
                    <div className="relative z-10 max-w-2xl">
                        <h1 className="text-4xl md:text-5xl font-black text-cosy-brown-700 font-delius mb-4 leading-tight">
                            Encontre a <span className="text-sweet-pink">doçura</span> perfeita
                        </h1>
                        <p className="text-lg text-cosy-brown-500 font-medium">
                            Explore nossa seleção artesanal de doces feitos com carinho pelas melhores confeitarias da região.
                        </p>
                    </div>
                </div>
            </div>


            <section className="container mx-auto px-5">
                <div className="flex flex-col lg:flex-row gap-10">

                    <aside className="hidden lg:block w-72 shrink-0 self-start sticky top-36">
                        <div className="bg-white rounded-[2.5rem] p-5 border border-cosy-brown-100/50 shadow-sm">
                            <div className="flex items-center gap-2 mb-4 text-cosy-brown-700">
                                <SlidersHorizontal className="w-5 h-5" />
                                <h4 className="font-black text-lg font-delius">Filtrar por</h4>
                            </div>


                            <div className="mb-4 p-1 bg-mellow-yellow-50 rounded-2xl border border-mellow-yellow-100">
                                <SearchBar
                                    value={searchQuery}
                                    onChange={setSearchQuery}
                                    onSearch={() => { }}
                                />
                            </div>


                            <div className="mb-4">
                                <div className="flex items-center gap-2 mb-2 text-cosy-brown-600">
                                    <Tag className="w-4 h-4" />
                                    <span className="font-black text-[10px] uppercase tracking-widest text-cosy-brown-400">Categorias</span>
                                </div>
                                <div className="flex flex-col gap-1 max-h-[140px] overflow-y-auto pr-3 pb-2 custom-scrollbar">
                                    <button
                                        onClick={() => setSelectedCategory(null)}
                                        className={`text-left px-4 py-1.5 rounded-xl text-sm transition-all font-bold ${!selectedCategory ? 'bg-mellow-yellow-400 text-cosy-brown-800' : 'text-cosy-brown-400 hover:bg-mellow-yellow-50 hover:text-cosy-brown-700'}`}
                                    >
                                        Todas
                                    </button>
                                    {categories.map((cat: Category) => (
                                        <button
                                            key={cat.id_categoria}
                                            onClick={() => setSelectedCategory(cat.nome)}
                                            className={`text-left px-4 py-1.5 rounded-xl text-sm transition-all font-bold ${selectedCategory === cat.nome ? 'bg-mellow-yellow-400 text-cosy-brown-800' : 'text-cosy-brown-400 hover:bg-mellow-yellow-50 hover:text-cosy-brown-700'}`}
                                        >
                                            {cat.nome}
                                        </button>
                                    ))}
                                </div>
                            </div>


                            <div className="mb-4">
                                <div className="flex items-center gap-2 mb-2 text-cosy-brown-600">
                                    <Banknote className="w-4 h-4" />
                                    <span className="font-black text-[10px] uppercase tracking-widest text-cosy-brown-400">Preço</span>
                                </div>
                                <div className="flex flex-col gap-1 max-h-[140px] overflow-y-auto pr-3 pb-2 custom-scrollbar">
                                    {priceRanges.map(range => (
                                        <button
                                            key={range.label}
                                            onClick={() => setSelectedPriceRange(selectedPriceRange === range.label ? null : range.label)}
                                            className={`text-left px-4 py-1.5 rounded-xl text-sm transition-all font-bold ${selectedPriceRange === range.label ? 'bg-mellow-yellow-400 text-cosy-brown-800' : 'text-cosy-brown-400 hover:bg-mellow-yellow-50 hover:text-cosy-brown-700'}`}
                                        >
                                            {range.label}
                                        </button>
                                    ))}
                                </div>
                            </div>


                            {(selectedCategory || selectedPriceRange || searchQuery) && (
                                <button
                                    onClick={() => {
                                        setSelectedCategory(null);
                                        setSelectedPriceRange(null);
                                        setSearchQuery('');
                                    }}
                                    className="w-full mt-1 flex items-center justify-center gap-2 text-[10px] font-black uppercase tracking-widest text-sweet-pink py-2.5 rounded-xl border border-pink-100 hover:bg-pink-50 transition-all active:scale-95"
                                >
                                    <FilterX className="w-4 h-4" />
                                    Limpar Tudo
                                </button>
                            )}
                        </div>
                    </aside>


                    <div className="flex-1">

                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-white rounded-2xl border border-cosy-brown-100 lg:hidden shadow-sm">
                                    <button
                                        onClick={() => setIsFilterDrawerOpen(true)}
                                        className="text-cosy-brown-700 hover:text-sweet-pink transition-colors"
                                    >
                                        <SlidersHorizontal className="w-6 h-6" />
                                    </button>
                                </div>
                                <div>
                                    <p className="text-xs font-black text-cosy-brown-300 uppercase tracking-widest mb-1">Resultados</p>
                                    <h3 className="text-xl font-black text-cosy-brown-800 font-delius">
                                        {filteredProducts.length} {filteredProducts.length === 1 ? 'docinho' : 'docinhos'}
                                    </h3>
                                </div>
                            </div>


                            <div className="flex-1 max-w-md lg:hidden">
                                <SearchBar
                                    value={searchQuery}
                                    onChange={setSearchQuery}
                                    onSearch={() => { }}
                                />
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="relative group">
                                    <div className="flex items-center gap-3 bg-white px-6 py-3 rounded-2xl border border-cosy-brown-100 text-sm font-bold text-cosy-brown-600 shadow-sm cursor-pointer hover:border-mellow-yellow-400 transition-all">
                                        <ArrowUpDown className="w-4 h-4 text-sweet-pink" />
                                        <span className="text-cosy-brown-300 uppercase text-[10px] font-black tracking-widest">Ordenar</span>
                                        <select
                                            value={sortBy}
                                            onChange={(e) => setSortBy(e.target.value)}
                                            className="bg-transparent border-none outline-none focus:ring-0 cursor-pointer pr-4 text-cosy-brown-700 font-black appearance-none"
                                        >
                                            <option value="relevant">Queridinhos</option>
                                            <option value="price-low">Baratinhos</option>
                                            <option value="price-high">Premium</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </div>


                        {productsLoading ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
                                {[1, 2, 3, 4, 5, 6].map(i => (
                                    <div key={i} className="h-[450px] bg-white rounded-[2.5rem] p-4 border border-cosy-brown-100/50 flex flex-col gap-4">
                                        <div className="w-full h-64 bg-cosy-brown-50 animate-pulse rounded-[2rem]" />
                                        <div className="h-6 w-3/4 bg-cosy-brown-50 animate-pulse rounded-lg" />
                                        <div className="h-4 w-full bg-cosy-brown-50 animate-pulse rounded-lg" />
                                        <div className="mt-auto flex justify-between px-2">
                                            <div className="h-8 w-24 bg-cosy-brown-50 animate-pulse rounded-lg" />
                                            <div className="h-10 w-10 bg-cosy-brown-50 animate-pulse rounded-full" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : filteredProducts.length === 0 ? (
                            <div className="text-center py-24 bg-white rounded-[3.5rem] border border-cosy-brown-100 shadow-sm overflow-hidden relative">
                                <div className="absolute top-0 left-0 w-full h-2 bg-mellow-yellow-400" />
                                <div className="bg-mellow-yellow-50 w-32 h-32 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
                                    <Store className="w-14 h-14 text-mellow-yellow-600 animate-bounce" />
                                </div>
                                <h4 className="text-3xl font-black text-cosy-brown-800 mb-3 font-delius">Nenhum docinho por aqui...</h4>
                                <p className="text-lg text-cosy-brown-400 mb-10 max-w-sm mx-auto font-medium">
                                    Não encontramos resultados para sua busca. Que tal tentar outros filtros?
                                </p>
                                <button
                                    onClick={() => {
                                        setSelectedCategory(null);
                                        setSelectedPriceRange(null);
                                        setSearchQuery('');
                                        setSortBy('relevant');
                                    }}
                                    className="inline-flex items-center gap-3 px-12 py-5 bg-cosy-brown-800 hover:bg-sweet-pink text-white rounded-2xl font-black transition-all shadow-xl hover:-translate-y-1 active:scale-95 uppercase tracking-widest text-xs"
                                >
                                    <RotateCcw className="w-5 h-5" />
                                    Reiniciar busca
                                </button>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
                                {filteredProducts.map((product: Product) => (
                                    <div key={product.id_produto}>
                                        <ProductCard product={product} />
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </section>


            {isFilterDrawerOpen && (
                <div className="fixed inset-0 z-[100] lg:hidden">
                    <div className="absolute inset-0 bg-cosy-brown-900/40 backdrop-blur-md" onClick={() => setIsFilterDrawerOpen(false)} />
                    <div className="absolute right-0 top-0 h-full w-[85%] max-w-sm bg-white shadow-2xl animate-in slide-in-from-right duration-500 flex flex-col rounded-l-[3rem]">
                        <div className="p-8 border-b border-cosy-brown-50 flex items-center justify-between">
                            <div>
                                <h4 className="text-2xl font-black text-cosy-brown-800 font-delius">Filtros</h4>
                                <p className="text-[10px] uppercase font-black tracking-widest text-cosy-brown-300">Personalize sua busca</p>
                            </div>
                            <button onClick={() => setIsFilterDrawerOpen(false)} className="p-3 bg-cosy-brown-50 hover:bg-sweet-pink hover:text-white rounded-full text-cosy-brown-400 transition-all">
                                <X className="w-6 h-6" />
                            </button>
                        </div>

                        <div className="flex-1 p-8">

                            <div className="mb-10">
                                <h5 className="text-[10px] font-black text-cosy-brown-300 uppercase tracking-widest mb-4">Pesquisar</h5>
                                <SearchBar
                                    value={searchQuery}
                                    onChange={setSearchQuery}
                                    onSearch={() => { }}
                                />
                            </div>


                            <div className="mb-10">
                                <h5 className="text-[10px] font-black text-cosy-brown-300 uppercase tracking-widest mb-4">Categorias</h5>
                                <div className="grid grid-cols-2 gap-3 max-h-[200px] overflow-y-auto pr-2 custom-scrollbar">
                                    <button
                                        onClick={() => setSelectedCategory(null)}
                                        className={`px-4 py-3 rounded-2xl text-sm font-bold transition-all border ${!selectedCategory ? 'bg-cosy-brown-800 text-white border-cosy-brown-800 shadow-lg' : 'bg-white text-cosy-brown-400 border-cosy-brown-100 hover:border-mellow-yellow-400'}`}
                                    >
                                        Todas
                                    </button>
                                    {categories.map((cat: Category) => (
                                        <button
                                            key={cat.id_categoria}
                                            onClick={() => setSelectedCategory(cat.nome)}
                                            className={`px-4 py-3 rounded-2xl text-sm font-bold transition-all border ${selectedCategory === cat.nome ? 'bg-cosy-brown-800 text-white border-cosy-brown-800 shadow-lg' : 'bg-white text-cosy-brown-400 border-cosy-brown-100 hover:border-mellow-yellow-400'}`}
                                        >
                                            {cat.nome}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="mb-10">
                                <h5 className="text-[10px] font-black text-cosy-brown-300 uppercase tracking-widest mb-4">Faixa de Preço</h5>
                                <div className="flex flex-col gap-3 max-h-[200px] overflow-y-auto pr-2 custom-scrollbar">
                                    {priceRanges.map(range => (
                                        <button
                                            key={range.label}
                                            onClick={() => setSelectedPriceRange(selectedPriceRange === range.label ? null : range.label)}
                                            className={`px-6 py-4 rounded-2xl text-sm font-bold transition-all border text-left flex justify-between items-center ${selectedPriceRange === range.label ? 'bg-mellow-yellow-400 text-cosy-brown-800 border-mellow-yellow-400 shadow-md' : 'bg-white text-cosy-brown-400 border-cosy-brown-100'}`}
                                        >
                                            {range.label}
                                            {selectedPriceRange === range.label && <div className="w-2.5 h-2.5 rounded-full bg-cosy-brown-800 animate-pulse" />}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="p-8 bg-mellow-yellow-50/50 border-t border-cosy-brown-50 flex gap-4">
                            <button
                                onClick={() => {
                                    setSelectedCategory(null);
                                    setSelectedPriceRange(null);
                                    setSearchQuery('');
                                    setIsFilterDrawerOpen(false);
                                }}
                                className="flex-1 py-4 text-xs font-black uppercase tracking-widest text-cosy-brown-400 hover:text-sweet-pink transition-all"
                            >
                                Limpar
                            </button>
                            <button
                                onClick={() => setIsFilterDrawerOpen(false)}
                                className="flex-2 px-8 py-5 bg-cosy-brown-800 text-white font-black rounded-2xl shadow-xl shadow-cosy-brown-200 uppercase tracking-widest text-xs active:scale-95"
                            >
                                Aplicar
                            </button>
                        </div>
                    </div>
                </div>
            )}


            <section className="container mx-auto px-5 mt-24 mb-12 opacity-60 hover:opacity-100 transition-opacity">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 border-t border-cosy-brown-100/50 pt-16">
                    <div>
                        <h2 className="text-xl font-black text-cosy-brown-700 mb-6 font-delius">Melfy</h2>
                        <p className="text-sm text-cosy-brown-500 leading-relaxed mb-4">
                            Toda doçura conta uma história. Conectamos você às melhores confeiteiras artesanais, garantindo sabores autênticos e ingredientes selecionados.
                        </p>
                    </div>
                    <div className="md:text-right">
                        <h2 className="text-xl font-black text-cosy-brown-700 mb-6 font-delius">Feito com Amor</h2>
                        <p className="text-sm text-cosy-brown-500 leading-relaxed">
                            Valorizamos o empreendedorismo regional. No Melfy, cada pedido apoia um talento local e garante um momento doce inesquecível.
                        </p>
                    </div>
                </div>
            </section>

        </main >
    );
};

export default Doces;
