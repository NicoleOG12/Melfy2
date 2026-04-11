import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingBag, MapPin, CreditCard, ChevronRight, Check, ArrowLeft, Copy, QrCode } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Button, Modal } from '../components/index';
import { triggerConfetti } from '../lib/confetti';

const MOCK_ENDERECOS = [
    { id: 1, label: 'Casa', rua: 'Rua das Flores, 123 – Ap 45', bairro: 'Jardim Primavera, São Paulo/SP', cep: '01234-567', principal: true },
    { id: 2, label: 'Trabalho', rua: 'Av. Paulista, 1000 – Sala 302', bairro: 'Bela Vista, São Paulo/SP', cep: '01310-100' },
];

const FORMAS_PAG = [
    { id: 'pix', label: 'Pix', desc: 'Aprovação instantânea', icon: '⚡' },
    { id: 'visa', label: 'Visa •••• 4242', desc: 'Crédito · Vence 12/27', icon: '💳' },
];

const Checkout: React.FC = () => {
    const { cart, subtotal, clearCart } = useCart();
    const { addActiveOrder, isLoggedIn } = useAuth();
    const navigate = useNavigate();
    const [enderecoId, setEnderecoId] = useState(1);
    const [pagId, setPagId] = useState('pix');
    const [step, setStep] = useState<'form' | 'confirm' | 'success'>('form');
    const [loading, setLoading] = useState(false);

    const taxa = 3.99;
    const total = subtotal + taxa;

    const handleConfirm = async () => {
        setLoading(true);
        // Simula processamento
        await new Promise(r => setTimeout(r, 2000));
        addActiveOrder();
        clearCart();
        triggerConfetti();
        setStep('success');
        setLoading(false);
    };

    React.useEffect(() => {
        if (!isLoggedIn) {
            navigate('/login');
        }
    }, [isLoggedIn, navigate]);

    if (!isLoggedIn) return null;

    if (step === 'success') return (
        <main className="min-h-screen bg-[#FFF9F1] pt-20 flex items-center justify-center px-5">
            <div className="bg-white rounded-[3rem] border border-[#ebd9c1]/50 shadow-xl p-12 text-center max-w-md w-full">
                <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                    <Check className="w-10 h-10 text-green-500" />
                </div>
                <h1 className="text-3xl font-black text-[#4A2014] font-delius mb-2">Pedido confirmado! 🎉</h1>
                <p className="text-[#6B3F2A] text-sm mb-2 font-medium">Seu docinho está sendo preparado com muito carinho.</p>
                <p className="text-xs text-[#BA8540] mb-8 font-medium">Tempo estimado: <strong className="text-[#4A2014]">~30 minutos</strong></p>
                <div className="flex flex-col gap-3">
                    <Button variant="pink" className="w-full font-bold" onClick={() => navigate('/pedidos')}>Ver meu pedido</Button>
                    <Button variant="ghost" className="w-full font-bold" onClick={() => navigate('/doces')}>Continuar comprando</Button>
                </div>
            </div>
        </main>
    );

    return (
        <main className="min-h-screen bg-[#FFF9F1] pb-20 pt-24">
            <div className="container mx-auto px-5 mt-4 max-w-5xl">

                <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-[#BA8540] text-sm font-bold hover:text-[#4A2014] mb-6 transition-colors bg-transparent border-none cursor-pointer">
                    <ArrowLeft className="w-4 h-4" /> Voltar
                </button>

                <h1 className="text-3xl font-black text-[#4A2014] font-delius mb-8">Finalizar Pedido</h1>

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Left */}
                    <div className="flex-1 flex flex-col gap-6">
                        {/* Endereço */}
                        <div className="bg-white rounded-[2.5rem] border border-[#ebd9c1]/50 shadow-sm p-6">
                            <div className="flex items-center gap-2 mb-4">
                                <MapPin className="w-5 h-5 text-[#FFB6C1]" />
                                <h2 className="font-black text-[#4A2014] font-delius">Endereço de Entrega</h2>
                            </div>
                            <div className="flex flex-col gap-3">
                                {MOCK_ENDERECOS.map(e => (
                                    <button
                                        key={e.id}
                                        onClick={() => setEnderecoId(e.id)}
                                        className={`w-full text-left flex items-start gap-3 p-4 rounded-2xl border-2 transition-all duration-200 cursor-pointer ${enderecoId === e.id ? 'border-[#FFB6C1] bg-[#FFF3E0]' : 'border-[#ebd9c1] hover:border-[#FFB6C1]/50 bg-white'}`}
                                    >
                                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 transition-all ${enderecoId === e.id ? 'border-[#FFB6C1] bg-[#FFB6C1]' : 'border-[#ebd9c1]'}`}>
                                            {enderecoId === e.id && <div className="w-2 h-2 rounded-full bg-white" />}
                                        </div>
                                        <div>
                                            <p className="font-black text-[#4A2014] text-sm font-delius">{e.label}</p>
                                            <p className="text-xs text-[#6B3F2A] leading-relaxed font-medium">{e.rua}<br />{e.bairro}</p>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Pagamento */}
                        <div className="bg-white rounded-[2.5rem] border border-[#ebd9c1]/50 shadow-sm p-6">
                            <div className="flex items-center gap-2 mb-4">
                                <CreditCard className="w-5 h-5 text-[#FFB6C1]" />
                                <h2 className="font-black text-[#4A2014] font-delius">Forma de Pagamento</h2>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {FORMAS_PAG.map(p => (
                                    <button
                                        key={p.id}
                                        onClick={() => setPagId(p.id)}
                                        className={`flex items-center gap-4 p-4 rounded-2xl border-2 text-left transition-all duration-200 cursor-pointer ${pagId === p.id ? 'border-[#FFB6C1] bg-[#FFF3E0]' : 'border-[#ebd9c1] hover:border-[#FFB6C1]/50 bg-white'}`}
                                    >
                                        <div className="text-2xl shrink-0">{p.icon}</div>
                                        <div>
                                            <p className="font-black text-[#4A2014] text-sm font-delius">{p.label}</p>
                                            <p className="text-[10px] text-[#BA8540] uppercase font-bold tracking-wider">{p.desc}</p>
                                        </div>
                                    </button>
                                ))}
                            </div>

                            {/* Informações do PIX Inline */}
                            {pagId === 'pix' && (
                                <div className="mt-6 pt-6 border-t border-[#FFF3E0] animate-in slide-in-from-top-4 duration-500 overflow-hidden">
                                    <div className="flex flex-col md:flex-row items-center gap-6">
                                        <div className="bg-[#FFF3E0] p-4 rounded-3xl shrink-0 shadow-inner border border-[#ebd9c1]/30">
                                            <img
                                                src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=melfy_pix_payment_${total}`}
                                                alt="Pix QR Code"
                                                className="w-32 h-32 md:w-36 md:h-36 mix-blend-multiply"
                                            />
                                        </div>
                                        <div className="flex-1 w-full space-y-4">
                                            <p className="text-[#6B3F2A] text-sm font-medium">
                                                Escaneie o QR Code ou copie a chave abaixo para pagar.
                                            </p>
                                            <div className="bg-[#fefdfa] p-4 rounded-xl border-2 border-dashed border-[#FFB6C1] flex items-center justify-between group">
                                                <div className="text-left overflow-hidden">
                                                    <p className="text-[10px] text-[#BA8540] font-bold uppercase tracking-widest mb-0.5">Chave Pix (E-mail)</p>
                                                    <p className="text-sm font-black text-[#4A2014] truncate">pagamento@melfy.com.br</p>
                                                </div>
                                                <button 
                                                    onClick={() => navigator.clipboard.writeText('pagamento@melfy.com.br')}
                                                    className="p-2 hover:bg-[#FFF3E0] rounded-lg transition-colors text-[#FFB6C1] hover:scale-110 active:scale-95"
                                                    title="Copiar chave"
                                                >
                                                    <Copy className="w-5 h-5" />
                                                </button>
                                            </div>
                                            <div className="flex items-center gap-2 text-[10px] text-green-600 font-bold uppercase tracking-wider">
                                                <QrCode className="w-4 h-4" />
                                                Aprovação instantânea via Pix
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Right summary */}
                    <div className="lg:w-96 shrink-0">
                        <div className="bg-white rounded-[2.5rem] border border-[#ebd9c1]/50 shadow-sm p-6 sticky top-24">
                            <div className="flex items-center gap-2 mb-5">
                                <ShoppingBag className="w-5 h-5 text-[#FFB6C1]" />
                                <h2 className="font-black text-[#4A2014] font-delius">Resumo</h2>
                            </div>

                            {cart.length === 0 ? (
                                <p className="text-sm text-[#BA8540] text-center py-8 font-medium">Carrinho vazio</p>
                            ) : (
                                <div className="flex flex-col gap-3 mb-5 max-h-64 overflow-y-auto pr-1 scrollbar-hide">
                                    {cart.map(item => (
                                        <div key={item.id_produto} className="flex items-center gap-3">
                                            <div className="w-12 h-12 rounded-xl bg-[#FFF3E0] flex items-center justify-center shrink-0 overflow-hidden">
                                                {item.foto || item.pfp
                                                    ? <img src={item.foto || item.pfp} alt={item.nome} className="w-full h-full object-cover" />
                                                    : <span className="text-xl">🍰</span>
                                                }
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="font-bold text-[#4A2014] text-sm truncate">{item.nome}</p>
                                                <p className="text-xs text-[#BA8540] font-medium">{item.quantity}x</p>
                                            </div>
                                            <p className="font-black text-[#4A2014] text-sm shrink-0">
                                                R$ {(Number(item.valor_uni || item.preco || 0) * item.quantity).toFixed(2)}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            )}

                            <div className="border-t border-[#FFF3E0] pt-4 flex flex-col gap-2">
                                <div className="flex justify-between text-sm text-[#6B3F2A] font-medium">
                                    <span>Subtotal</span>
                                    <span>R$ {subtotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-sm text-[#6B3F2A] font-medium">
                                    <span>Taxa de entrega</span>
                                    <span>R$ {taxa.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between font-black text-[#4A2014] pt-2 border-t border-[#FFF3E0] mt-1 text-lg font-delius">
                                    <span>Total</span>
                                    <span>R$ {total.toFixed(2)}</span>
                                </div>
                            </div>

                            <Button
                                variant="pink"
                                className="w-full mt-6 py-4 rounded-2xl"
                                loading={loading}
                                onClick={handleConfirm}
                                disabled={cart.length === 0}
                            >
                                Confirmar Pedido <ChevronRight className="w-4 h-4 ml-1" />
                            </Button>
                            <p className="text-center text-[10px] text-[#BA8540] mt-3 font-bold tracking-wider">
                                🔒 Pagamento 100% seguro e criptografado
                            </p>
                        </div>
                    </div>
                </div>
            </div>

        </main>
    );
};

export default Checkout;
