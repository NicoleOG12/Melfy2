import React from 'react';
import type { Product } from '../types';

interface ProductCardProps {
    product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
    const categorias = product.categorias ? product.categorias.join(", ") : "Doces";
    const imagem = product.midia?.imagens?.[0]?.path || "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1000&q=80";

    return (
        <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 relative group flex flex-col h-full">
            <div className="relative h-64 overflow-hidden">
                <img src={imagem}
                    alt={product.nome}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-4 left-4">
                    <span className="bg-mellow-yellow-400 text-cosy-brown-700 px-3 py-1 rounded-full text-sm font-bold">
                        {categorias}
                    </span>
                </div>
                <button className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center text-cosy-brown-700 shadow-md hover:bg-mellow-yellow-400 transition-colors">
                    <i className="fas fa-heart"></i>
                </button>
            </div>

            <div className="p-4 flex flex-col flex-grow">
                <h3 className="text-lg font-bold mb-2 text-cosy-brown-700 line-clamp-1">{product.nome}</h3>
                <p className="text-cosy-brown-600 mb-3 text-sm line-clamp-2 flex-grow">
                    {product.descricao || "Delicioso doce artesanal feito com carinho."}
                </p>

                <div className="flex items-center mb-3">
                    <div className="flex text-mellow-yellow-500 mr-2">
                        {[...Array(4)].map((_, i) => <i key={i} className="fas fa-star text-xs" />)}
                        <i className="fas fa-star-half-alt text-xs" />
                    </div>
                    <span className="text-xs text-cosy-brown-600">(25 avaliações)</span>
                </div>

                <div className="flex justify-between items-center mb-4">
                    <span className="text-xl font-bold text-cosy-brown-700">R$ {product.valor_uni || "45,00"}</span>
                    <div className="flex items-center">
                        <img src={`https://randomuser.me/api/portraits/women/${Math.floor(Math.random() * 90) + 10}.jpg`}
                            alt="Confeiteira"
                            className="w-6 h-6 rounded-full border-2 border-mellow-yellow-400" />
                        <span className="ml-2 text-[10px] font-semibold text-cosy-brown-600 line-clamp-1">
                            {product.nome_confeiteira || "Confeiteira"}
                        </span>
                    </div>
                </div>

                <button className="w-full py-2 bg-cosy-brown-600 hover:bg-cosy-brown-700 text-white rounded-lg font-bold transition-colors flex items-center justify-center group/btn">
                    <i className="fas fa-shopping-bag mr-2 group-hover/btn:animate-wiggle"></i>
                    Carrinho
                </button>
            </div>
        </div>
    );
};

export default ProductCard;
