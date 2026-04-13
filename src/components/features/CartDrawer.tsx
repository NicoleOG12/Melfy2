import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingBag, X, Plus, Minus, Trash2, AlertCircle } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { cn } from '../../lib/utils';
import { Modal, Button } from '../index';

const CartDrawer: React.FC = () => {
    const {
        cart,
        isOpen,
        closeCart,
        updateQuantity,
        removeFromCart,
        subtotal,
        totalItems
    } = useCart();
    const { isLoggedIn } = useAuth();
    const navigate = useNavigate();

    const [showAuthModal, setShowAuthModal] = React.useState(false);

    // Bloquear scroll quando o carrinho estiver aberto
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
        return () => {
            document.body.style.overflow = 'auto';
        };
    }, [isOpen]);

    // Fechar ao pressionar ESC
    useEffect(() => {
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === 'Escape') closeCart();
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [closeCart]);

    const formatPrice = (price: number | string) => {
        return Number(price).toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL',
        });
    };

    return (
        <>
            {/* Backdrop */}
            <div
                className={cn(
                    "fixed inset-0 bg-black/40 backdrop-blur-sm z-[2000] transition-opacity duration-500",
                    isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
                )}
                onClick={closeCart}
            />

            {/* Drawer */}
            <aside
                className={cn(
                    "fixed top-0 right-0 h-full w-full max-w-[400px] bg-[#fdfcf7] shadow-2xl z-[2001] flex flex-col transition-transform duration-500 ease-in-out transform",
                    isOpen ? "translate-x-0" : "translate-x-full"
                )}
            >
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-[#ebd9c1]">
                    <div className="flex items-center gap-3">
                        <ShoppingBag className="w-6 h-6 text-[#4A2014]" />
                        <h2 className="text-xl font-bold text-[#4A2014] uppercase tracking-tight">
                            Meu Carrinho
                            {totalItems > 0 && <span className="ml-2 text-sm font-normal text-[#92400e]">({totalItems})</span>}
                        </h2>
                    </div>
                    <button
                        onClick={closeCart}
                        className="p-2 hover:bg-[#ebd9c1]/30 rounded-full transition-colors duration-200 text-[#4A2014] border-none bg-transparent cursor-pointer"
                        aria-label="Fechar carrinho"
                    >
                        <X className="w-6 h-6" />
                    </button>
                </div>

                {/* Items List */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    {cart.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                            <div className="w-20 h-20 bg-[#ebd9c1]/30 rounded-full flex items-center justify-center">
                                <ShoppingBag className="w-10 h-10 text-[#92400e]/50" />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-[#4A2014]">Seu carrinho está vazio</h3>
                                <p className="text-[#92400e]/70">Que tal adicionar alguns doces?</p>
                            </div>
                            <button
                                onClick={closeCart}
                                className="px-6 py-2 bg-[#4A2014] text-white rounded-full font-medium transition-transform hover:scale-105 border-none cursor-pointer"
                            >
                                Continuar Comprando
                            </button>
                        </div>
                    ) : (
                        cart.map((item) => (
                            <div key={item.id_produto} className="flex gap-4 group">
                                <div className="w-20 h-20 bg-white rounded-xl overflow-hidden shadow-sm border border-[#ebd9c1]">
                                    <img
                                        src={item.foto || '/assets/img/Logo/placeholder.png'}
                                        alt={item.nome}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                </div>
                                <div className="flex-1 flex flex-col">
                                    <div className="flex justify-between items-start">
                                        <h4 className="font-semibold text-[#4A2014] line-clamp-1">{item.nome}</h4>
                                        <button
                                            onClick={() => removeFromCart(item.id_produto)}
                                            className="text-[#92400e]/50 hover:text-red-500 transition-colors border-none bg-transparent cursor-pointer"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                    <p className="text-sm text-[#92400e]/70 mb-2">{item.loja_nome}</p>
                                    <div className="flex items-center justify-between mt-auto">
                                        <div className="flex items-center gap-3 bg-[#ebd9c1]/20 rounded-full px-3 py-1 border border-[#ebd9c1]/30">
                                            <button
                                                onClick={() => updateQuantity(item.id_produto, -1)}
                                                className="p-1 hover:text-[#4A2014] text-[#92400e]/60 transition-colors border-none bg-transparent cursor-pointer"
                                            >
                                                <Minus className="w-4 h-4" />
                                            </button>
                                            <span className="text-sm font-semibold text-[#4A2014] w-4 text-center">{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item.id_produto, 1)}
                                                className="p-1 hover:text-[#4A2014] text-[#92400e]/60 transition-colors border-none bg-transparent cursor-pointer"
                                            >
                                                <Plus className="w-4 h-4" />
                                            </button>
                                        </div>
                                        <span className="font-bold text-[#4A2014]">
                                            {formatPrice(Number(item.preco ?? item.valor_uni ?? 0) * item.quantity)}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Footer */}
                {cart.length > 0 && (
                    <div className="p-6 bg-white border-t border-[#ebd9c1] space-y-4">
                        <div className="flex items-center justify-between text-lg font-bold text-[#4A2014]">
                            <span>Subtotal</span>
                            <span>{formatPrice(subtotal)}</span>
                        </div>
                        <p className="text-xs text-[#92400e]/60">Taxas e entrega calculadas no checkout.</p>
                        <button
                            onClick={() => {
                                if (isLoggedIn) {
                                    closeCart();
                                    navigate('/checkout');
                                } else {
                                    setShowAuthModal(true);
                                }
                            }}
                            className="block w-full py-4 bg-[#4A2014] hover:bg-[#3d1a11] text-[#fef3c7] rounded-xl font-bold uppercase tracking-widest text-center transition-all duration-300 shadow-lg hover:shadow-xl active:scale-95 border-none cursor-pointer"
                        >
                            Finalizar Compra
                        </button>
                    </div>
                )}
            </aside>

            {/* Auth Prompt Modal */}
            <Modal open={showAuthModal} onClose={() => setShowAuthModal(false)} size="sm">
                <div className="flex flex-col items-center text-center gap-4 py-6">
                    <div className="w-16 h-16 rounded-full bg-[#FFF3E0] flex items-center justify-center text-[#BA8540] mb-2">
                        <AlertCircle className="w-8 h-8" />
                    </div>
                    <h2 className="text-2xl font-black text-[#4A2014] font-delius">Falta pouco!</h2>
                    <p className="text-[#6B3F2A] font-medium mb-4">
                        Para finalizar seu pedido e podermos preparar os seus doces com carinho, precisamos que você faça login ou crie uma conta rápida.
                    </p>
                    <div className="flex flex-col gap-3 w-full">
                        <Button
                            variant="pink"
                            className="w-full text-lg py-4"
                            onClick={() => {
                                setShowAuthModal(false);
                                closeCart();
                                navigate('/login');
                            }}
                        >
                            Fazer Login / Cadastrar
                        </Button>
                        <Button
                            variant="ghost"
                            className="w-full"
                            onClick={() => setShowAuthModal(false)}
                        >
                            Continuar olhando os doces
                        </Button>
                    </div>
                </div>
            </Modal>
        </>
    );
};

export default CartDrawer;
