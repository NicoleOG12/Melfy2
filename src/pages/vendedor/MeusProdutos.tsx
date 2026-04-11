import React, { useState } from 'react';
import { Search, Plus, Edit2, Trash2, EyeOff, X, Camera, Save, Loader2 } from 'lucide-react';
import { useProductsController } from '../../controllers/useProducts';
import { ProductService } from '../../api/api.service';
import type { Product } from '../../types';
import { useAuth } from '../../context/AuthContext';

const MeusProdutos: React.FC = () => {
    // Listagem de produtos Mock
    const { user } = useAuth();
    const { products: initialProducts, loading, fetchProducts } = useProductsController();
    const [localProducts, setLocalProducts] = useState<Product[]>([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);
    const [isSaving, setIsSaving] = useState(false);

    // Sincroniza produtos locais ao carregar
    React.useEffect(() => {
        setLocalProducts(initialProducts);
    }, [initialProducts]);

    const filteredProducts = localProducts.filter((p: Product) =>
        p.nome.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Função para deletar produto
    const handleDelete = async (id: string | number) => {
        if (!confirm('Tem certeza que deseja excluir este produto?')) return;
        try {
            await ProductService.delete(id);
            setLocalProducts((prev: Product[]) => prev.filter((p: Product) => p.id_produto !== id));
            alert('Produto excluído com sucesso! 🗑️');
        } catch (err) {
            console.error('Delete error:', err);
            alert('Erro ao excluir produto.');
        }
    };

    // Função para salvar ou atualizar produto
    const handleSaveProduct = async (formData: any) => {
        setIsSaving(true);
        try {
            if (editingProduct) {
                await ProductService.update(editingProduct.id_produto, formData);
                setLocalProducts((prev: Product[]) => prev.map((p: Product) => p.id_produto === editingProduct.id_produto ? { ...p, ...formData } : p));
                alert('Produto atualizado com sucesso! ✨');
            } else {
                const response = await ProductService.create({ ...formData, id_loja: user?.id_loja || 1 }) as { result: Product };

                if (response.result) {
                    setLocalProducts((prev: Product[]) => [response.result, ...prev]);
                } else {
                    fetchProducts(); // Atualiza a lista se não retornar o resultado diretamente
                }
                alert('Produto criado com sucesso! 🧁');
            }
            setIsModalOpen(false);
            setEditingProduct(null);
        } catch (err) {
            console.error('Save error:', err);
            alert('Erro ao salvar produto.');
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Header / Actions */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black text-[#5C3A21] font-delius mb-2">Cardápio</h1>
                    <p className="text-cosy-brown-500 font-medium">Gerencie os doces que você oferece aos clientes.</p>
                </div>

                <div className="flex items-center gap-3">
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Buscar produto..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full md:w-64 pl-10 pr-4 py-3 rounded-2xl border-2 border-mellow-yellow-100 bg-white focus:outline-none focus:border-mellow-yellow-400 focus:ring-4 focus:ring-mellow-yellow-400/20 transition-all font-medium text-cosy-brown-800 placeholder:text-cosy-brown-300"
                        />
                        <Search className="w-5 h-5 text-cosy-brown-300 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    </div>

                    <button
                        onClick={() => {
                            setEditingProduct(null);
                            setIsModalOpen(true);
                        }}
                        className="flex items-center gap-2 bg-mellow-yellow-400 hover:bg-mellow-yellow-500 text-cosy-brown-800 px-6 py-3 rounded-2xl font-black transition-transform active:scale-95 shadow-sm whitespace-nowrap"
                    >
                        <Plus className="w-5 h-5" />
                        <span className="hidden sm:inline">Criar Produto</span>
                    </button>
                </div>
            </div>

            {/* List */}
            {loading ? (
                <div className="flex justify-center py-20">
                    <div className="w-10 h-10 border-4 border-mellow-yellow-400 border-t-sweet-pink rounded-full animate-spin"></div>
                </div>
            ) : (
                <div className="bg-white rounded-[2rem] border border-mellow-yellow-100 shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-mellow-yellow-100 bg-mellow-yellow-50/50">
                                    <th className="p-4 font-black text-cosy-brown-700 text-sm">Produto</th>
                                    <th className="p-4 font-black text-cosy-brown-700 text-sm">Categoria</th>
                                    <th className="p-4 font-black text-cosy-brown-700 text-sm">Preço</th>
                                    <th className="p-4 font-black text-cosy-brown-700 text-sm">Status</th>
                                    <th className="p-4 font-black text-cosy-brown-700 text-sm text-right">Ações</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredProducts.map((product: Product) => (
                                    <tr key={product.id_produto} className="border-b border-mellow-yellow-50 hover:bg-mellow-yellow-50/30 transition-colors group">
                                        <td className="p-4">
                                            <div className="flex items-center gap-3">
                                                <img
                                                    src={product.foto}
                                                    alt={product.nome}
                                                    className="w-12 h-12 rounded-xl object-cover bg-mellow-yellow-100"
                                                />
                                                <div>
                                                    <p className="font-bold text-cosy-brown-800 line-clamp-1">{product.nome}</p>
                                                    <p className="text-xs text-cosy-brown-400 line-clamp-1 max-w-xs">{product.descricao}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <span className="px-3 py-1 bg-mellow-yellow-100 text-cosy-brown-600 rounded-full text-xs font-bold whitespace-nowrap">
                                                {product.categorias?.[0] || 'Doce'}
                                            </span>
                                        </td>
                                        <td className="p-4">
                                            <span className="font-black text-cosy-brown-800 whitespace-nowrap">
                                                R$ {Number(product.valor_uni || product.preco).toFixed(2).replace('.', ',')}
                                            </span>
                                        </td>
                                        <td className="p-4">
                                            <span className="px-2 py-1 bg-green-100 text-green-700 rounded-lg text-[10px] font-black uppercase tracking-wider">
                                                Ativo
                                            </span>
                                        </td>
                                        <td className="p-4 text-right">
                                            <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button
                                                    onClick={() => {
                                                        setEditingProduct(product);
                                                        setIsModalOpen(true);
                                                    }}
                                                    className="p-2 text-cosy-brown-400 hover:text-cosy-brown-800 hover:bg-mellow-yellow-100 rounded-xl transition-colors"
                                                    title="Editar"
                                                >
                                                    <Edit2 className="w-4 h-4" />
                                                </button>
                                                <button className="p-2 text-cosy-brown-400 hover:text-sweet-pink hover:bg-pink-50 rounded-xl transition-colors" title="Pausar anúncio">
                                                    <EyeOff className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(product.id_produto)}
                                                    className="p-2 text-cosy-brown-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors"
                                                    title="Excluir"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {filteredProducts.length === 0 && (
                                    <tr>
                                        <td colSpan={5} className="p-8 text-center text-cosy-brown-400">
                                            Nenhum produto encontrado.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
            {/* Product Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#4A2014]/40 backdrop-blur-sm animate-in fade-in duration-300">
                    <div className="bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 flex flex-col max-h-[90vh]">
                        {/* Modal Header */}
                        <div className="p-6 sm:p-8 flex items-center justify-between border-b border-mellow-yellow-100 bg-mellow-yellow-50/50">
                            <div>
                                <h2 className="text-2xl font-black text-[#5C3A21] font-delius">
                                    {editingProduct ? 'Editar Doce' : 'Novo Doce'}
                                </h2>
                                <p className="text-xs text-cosy-brown-400 font-bold uppercase tracking-widest mt-1">Preencha os detalhes do seu produto</p>
                            </div>
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="p-2 hover:bg-white rounded-full transition-colors text-cosy-brown-400 hover:text-cosy-brown-800"
                            >
                                <X className="w-6 h-6" />
                            </button>
                        </div>

                        {/* Modal Body */}
                        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 flex-1 custom-scrollbar">
                            <form id="product-form" onSubmit={(e) => {
                                e.preventDefault();
                                const formData = new FormData(e.currentTarget);
                                const data = Object.fromEntries(formData.entries());
                                handleSaveProduct({
                                    ...data,
                                    valor_uni: Number(data.valor_uni),
                                    foto: editingProduct?.foto || 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&auto=format&fit=crop'
                                });
                            }}>
                                <div className="space-y-4">
                                    {/* Product Identity */}
                                    <div className="flex items-center gap-6 mb-6">
                                        <div className="relative group cursor-pointer w-24 h-24 shrink-0">
                                            <div className="w-24 h-24 rounded-2xl bg-mellow-yellow-100 border-2 border-dashed border-mellow-yellow-300 flex flex-col items-center justify-center overflow-hidden">
                                                {editingProduct?.foto ? (
                                                    <img src={editingProduct.foto} alt="Preview" className="w-full h-full object-cover" />
                                                ) : (
                                                    <>
                                                        <Camera className="w-6 h-6 text-mellow-yellow-500 mb-1" />
                                                        <span className="text-[9px] font-black uppercase text-mellow-yellow-600">Foto</span>
                                                    </>
                                                )}
                                            </div>
                                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-2xl text-white">
                                                <Plus className="w-6 h-6" />
                                            </div>
                                        </div>
                                        <div className="flex-1 space-y-4">
                                            <div className="group/field">
                                                <label className="block text-[10px] font-black uppercase tracking-widest text-cosy-brown-400 mb-1 ml-1 group-focus-within/field:text-mellow-yellow-600 transition-colors">Nome do Doce</label>
                                                <input
                                                    name="nome"
                                                    required
                                                    defaultValue={editingProduct?.nome}
                                                    placeholder="Ex: Bolo de Brigadeiro"
                                                    className="w-full px-4 py-2.5 rounded-xl border-2 border-mellow-yellow-100 bg-mellow-yellow-50/30 focus:outline-none focus:border-mellow-yellow-400 focus:bg-white transition-all font-bold text-cosy-brown-800 text-sm shadow-inner"
                                                />
                                            </div>
                                            <div className="group/field">
                                                <label className="block text-[10px] font-black uppercase tracking-widest text-cosy-brown-400 mb-1 ml-1 group-focus-within/field:text-mellow-yellow-600 transition-colors">Preço Unitário (R$)</label>
                                                <input
                                                    name="valor_uni"
                                                    type="number"
                                                    step="0.01"
                                                    required
                                                    defaultValue={editingProduct?.valor_uni || editingProduct?.preco}
                                                    placeholder="0,00"
                                                    className="w-full px-4 py-2.5 rounded-xl border-2 border-mellow-yellow-100 bg-mellow-yellow-50/30 focus:outline-none focus:border-mellow-yellow-400 focus:bg-white transition-all font-bold text-cosy-brown-800 text-sm shadow-inner"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Description */}
                                    <div className="group/field">
                                        <label className="block text-[10px] font-black uppercase tracking-widest text-cosy-brown-400 mb-1 ml-1 group-focus-within/field:text-mellow-yellow-600 transition-colors">Descrição</label>
                                        <textarea
                                            name="descricao"
                                            required
                                            defaultValue={editingProduct?.descricao}
                                            rows={3}
                                            placeholder="Descreva seu doce com muito amor..."
                                            className="w-full px-4 py-3 rounded-xl border-2 border-mellow-yellow-100 bg-mellow-yellow-50/30 focus:outline-none focus:border-mellow-yellow-400 focus:bg-white transition-all font-medium text-cosy-brown-800 text-sm shadow-inner resize-none"
                                        />
                                    </div>

                                    {/* Category & Status */}
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="group/field">
                                            <label className="block text-[10px] font-black uppercase tracking-widest text-cosy-brown-400 mb-1 ml-1">Categoria</label>
                                            <select
                                                name="categoria"
                                                className="w-full px-4 py-2.5 rounded-xl border-2 border-mellow-yellow-100 bg-mellow-yellow-50/30 focus:outline-none focus:border-mellow-yellow-400 focus:bg-white transition-all font-bold text-cosy-brown-800 text-sm appearance-none"
                                            >
                                                <option value="Bolos">🍰 Bolos</option>
                                                <option value="Docinhos">🍬 Docinhos</option>
                                                <option value="Tortas">🥧 Tortas</option>
                                                <option value="Cookies">🍪 Cookies</option>
                                                <option value="Brownies">🍫 Brownies</option>
                                            </select>
                                        </div>
                                        <div className="group/field">
                                            <label className="block text-[10px] font-black uppercase tracking-widest text-cosy-brown-400 mb-1 ml-1">Estoque</label>
                                            <input
                                                type="number"
                                                defaultValue={10}
                                                className="w-full px-4 py-2.5 rounded-xl border-2 border-mellow-yellow-100 bg-mellow-yellow-50/30 focus:outline-none focus:border-mellow-yellow-400 focus:bg-white transition-all font-bold text-cosy-brown-800 text-sm"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </form>
                        </div>

                        {/* Modal Footer */}
                        <div className="p-6 sm:p-8 bg-mellow-yellow-50/30 border-t border-mellow-yellow-100 flex items-center justify-end gap-3">
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="px-6 py-2.5 rounded-xl font-bold text-cosy-brown-500 hover:text-cosy-brown-800 hover:bg-white transition-all"
                            >
                                Cancelar
                            </button>
                            <button
                                type="submit"
                                form="product-form"
                                disabled={isSaving}
                                className="flex items-center justify-center gap-2 px-8 py-2.5 bg-mellow-yellow-400 hover:bg-mellow-yellow-500 text-cosy-brown-800 rounded-xl font-black shadow-lg shadow-mellow-yellow-200 transition-all active:scale-95 disabled:opacity-50"
                            >
                                {isSaving ? (
                                    <>
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                        <span>Salvando...</span>
                                    </>
                                ) : (
                                    <>
                                        <Save className="w-5 h-5" />
                                        <span>Confirmar</span>
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MeusProdutos;
