import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingBag, MapPin, CreditCard, ChevronRight, Check, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui';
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
        await new Promise(r => setTimeout(r, 1800));
        addActiveOrder();   // Pedidos em andamento aparecerão no header
        clearCart();
        setStep('success');
        triggerConfetti();
        setLoading(false);
    };

    React.useEffect(() => {
        if (!isLoggedIn) {
            navigate('/login');
        }
    }, [isLoggedIn, navigate]);

    if (!isLoggedIn) return null;

    if (step === 'success') return (
        <main className="min-h-screen bg-mellow-yellow-50 pt-20 flex items-center justify-center px-5">
            <div className="bg-white rounded-[3rem] border border-cosy-brown-100/50 shadow-xl p-12 text-center max-w-md w-full">
                <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                    <Check className="w-10 h-10 text-green-500" />
                </div>
                <h1 className="text-3xl font-black text-cosy-brown-700 font-delius mb-2">Pedido confirmado! 🎉</h1>
                <p className="text-cosy-brown-400 text-sm mb-2">Seu docinho está sendo preparado com muito carinho.</p>
                <p className="text-xs text-cosy-brown-300 mb-8">Tempo estimado: <strong className="text-cosy-brown-600">~30 minutos</strong></p>
                <div className="flex flex-col gap-3">
                    <Button variant="pink" className="w-full" onClick={() => navigate('/pedidos')}>Ver meu pedido</Button>
                    <Button variant="ghost" className="w-full" onClick={() => navigate('/doces')}>Continuar comprando</Button>
                </div>
            </div>
        </main>
    );

    return (
        <main className="min-h-screen bg-mellow-yellow-50 pb-20">
            <div className="container mx-auto px-5 mt-4 max-w-5xl">


                <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-cosy-brown-500 text-sm font-bold hover:text-cosy-brown-700 mb-6 transition-colors">
                    <ArrowLeft className="w-4 h-4" /> Voltar
                </button>

                <h1 className="text-3xl font-black text-cosy-brown-700 font-delius mb-8">Finalizar Pedido</h1>

                <div className="flex flex-col lg:flex-row gap-8">

                    {/* Left */}
                    <div className="flex-1 flex flex-col gap-6">

                        {/* Endereço */}
                        <div className="bg-white rounded-[2.5rem] border border-cosy-brown-100/50 shadow-sm p-6">
                            <div className="flex items-center gap-2 mb-4">
                                <MapPin className="w-5 h-5 text-sweet-pink" />
                                <h2 className="font-black text-cosy-brown-700">Endereço de Entrega</h2>
                            </div>
                            <div className="flex flex-col gap-3">
                                {MOCK_ENDERECOS.map(e => (
                                    <button
                                        key={e.id}
                                        onClick={() => setEnderecoId(e.id)}
                                        className={`w-full text-left flex items-start gap-3 p-4 rounded-2xl border-2 transition-all duration-200 ${enderecoId === e.id ? 'border-mellow-yellow-400 bg-mellow-yellow-50' : 'border-cosy-brown-100 hover:border-mellow-yellow-200'}`}
                                    >
                                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 transition-all ${enderecoId === e.id ? 'border-mellow-yellow-500 bg-mellow-yellow-500' : 'border-cosy-brown-200'}`}>
                                            {enderecoId === e.id && <div className="w-2 h-2 rounded-full bg-white" />}
                                        </div>
                                        <div>
                                            <p className="font-black text-cosy-brown-700 text-sm">{e.label}</p>
                                            <p className="text-xs text-cosy-brown-400 leading-relaxed">{e.rua}<br />{e.bairro}</p>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Pagamento */}
                        <div className="bg-white rounded-[2.5rem] border border-cosy-brown-100/50 shadow-sm p-6">
                            <div className="flex items-center gap-2 mb-4">
                                <CreditCard className="w-5 h-5 text-sweet-pink" />
                                <h2 className="font-black text-cosy-brown-700">Forma de Pagamento</h2>
                            </div>
                            <div className="flex flex-col gap-3">
                                {FORMAS_PAG.map(f => (
                                    <div key={f.id} className={`rounded-2xl border-2 transition-all duration-200 overflow-hidden ${pagId === f.id ? 'border-mellow-yellow-400 bg-mellow-yellow-50/50' : 'border-cosy-brown-100 hover:border-mellow-yellow-200'}`}>
                                        <button
                                            onClick={() => setPagId(f.id)}
                                            className="w-full text-left flex items-center gap-3 p-4 hover:bg-mellow-yellow-50/30 transition-colors focus:outline-none"
                                        >
                                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-all ${pagId === f.id ? 'border-mellow-yellow-500 bg-mellow-yellow-500' : 'border-cosy-brown-200'}`}>
                                                {pagId === f.id && <div className="w-2 h-2 rounded-full bg-white" />}
                                            </div>
                                            <span className="text-xl">{f.icon}</span>
                                            <div className="flex-1">
                                                <p className="font-black text-cosy-brown-700 text-sm">{f.label}</p>
                                                <p className="text-xs text-cosy-brown-400">{f.desc}</p>
                                            </div>
                                        </button>


                                        {pagId === 'pix' && f.id === 'pix' && (
                                            <div className="p-4 pt-0 animate-in slide-in-from-top-2 duration-300">
                                                <div className="bg-white p-4 rounded-xl border border-mellow-yellow-200 flex flex-col items-center text-center gap-3">
                                                    <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=example_pix_code_melfy" alt="QR Code PIX" className="w-32 h-32 rounded-lg border border-cosy-brown-100 p-2" />
                                                    <p className="text-xs text-cosy-brown-500 font-medium px-4">Escaneie o QR Code ou copie a chave abaixo para pagar via PIX. A aprovação é imediata!</p>
                                                    <Button variant="secondary" size="sm" className="w-full text-xs font-bold" onClick={() => alert('✨ Chave PIX copiada!')}>Copiar Código PIX</Button>
                                                </div>
                                            </div>
                                        )}


                                        {pagId === 'visa' && f.id === 'visa' && (
                                            <div className="p-4 pt-0 animate-in slide-in-from-top-2 duration-300">
                                                {/* Glassmorphism Credit Card */}
                                                <div className="relative bg-gradient-to-br from-cosy-brown-700 to-cosy-brown-500 p-5 rounded-2xl shadow-lg text-white mb-4 overflow-hidden group hover:shadow-xl transition-all">
                                                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none" />
                                                    <div className="absolute bottom-0 left-0 w-24 h-24 bg-mellow-yellow-400/20 rounded-full blur-xl -ml-5 -mb-5 pointer-events-none" />

                                                    <div className="relative z-10 flex flex-col h-full justify-between">
                                                        <div className="flex justify-between items-center mb-6">
                                                            <div className="w-10 h-7 bg-white/30 backdrop-blur-md rounded border border-white/20" />
                                                            <span className="font-black italic opacity-80">VISA</span>
                                                        </div>
                                                        <div>
                                                            <p className="font-mono text-lg tracking-widest mb-2 opacity-90 drop-shadow-sm">•••• •••• •••• 4242</p>
                                                            <div className="flex justify-between items-end text-sm opacity-80 font-medium">
                                                                <span className="drop-shadow-sm truncate pr-2">MARINA SILVA</span>
                                                                <span className="drop-shadow-sm">12/27</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Form Fields */}
                                                <div className="grid grid-cols-2 gap-3">
                                                    <div className="col-span-2">
                                                        <label className="text-[10px] font-black uppercase tracking-widest text-cosy-brown-400 mb-1 block">Número do Cartão</label>
                                                        <input type="text" placeholder="0000 0000 0000 0000" defaultValue="**** **** **** 4242" readOnly className="w-full bg-white border border-cosy-brown-200 rounded-xl px-3 py-2 text-sm text-cosy-brown-700 focus:outline-none" />
                                                    </div>
                                                    <div className="col-span-2">
                                                        <label className="text-[10px] font-black uppercase tracking-widest text-cosy-brown-400 mb-1 block">Nome do Titular</label>
                                                        <input type="text" placeholder="Nome impresso" defaultValue="Marina Silva" readOnly className="w-full bg-white border border-cosy-brown-200 rounded-xl px-3 py-2 text-sm text-cosy-brown-700 focus:outline-none" />
                                                    </div>
                                                    <div className="col-span-1">
                                                        <label className="text-[10px] font-black uppercase tracking-widest text-cosy-brown-400 mb-1 block">Validade</label>
                                                        <input type="text" placeholder="MM/AA" defaultValue="12/27" readOnly className="w-full bg-white border border-cosy-brown-200 rounded-xl px-3 py-2 text-sm text-cosy-brown-700 focus:outline-none" />
                                                    </div>
                                                    <div className="col-span-1">
                                                        <label className="text-[10px] font-black uppercase tracking-widest text-cosy-brown-400 mb-1 block">CVV</label>
                                                        <input type="text" placeholder="123" defaultValue="•••" readOnly className="w-full bg-white border border-cosy-brown-200 rounded-xl px-3 py-2 text-sm text-cosy-brown-700 focus:outline-none" />
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>


                    <div className="lg:w-96 shrink-0">
                        <div className="bg-white rounded-[2.5rem] border border-cosy-brown-100/50 shadow-sm p-6 sticky top-24">
                            <div className="flex items-center gap-2 mb-5">
                                <ShoppingBag className="w-5 h-5 text-sweet-pink" />
                                <h2 className="font-black text-cosy-brown-700">Resumo</h2>
                            </div>

                            {cart.length === 0 ? (
                                <p className="text-sm text-cosy-brown-400 text-center py-8">Carrinho vazio</p>
                            ) : (
                                <div className="flex flex-col gap-3 mb-5 max-h-64 overflow-y-auto pr-1 scrollbar-hide">
                                    {cart.map(item => (
                                        <div key={item.id_produto} className="flex items-center gap-3">
                                            <div className="w-12 h-12 rounded-xl bg-mellow-yellow-50 flex items-center justify-center shrink-0 overflow-hidden">
                                                {item.foto || item.pfp
                                                    ? <img src={item.foto || item.pfp} alt={item.nome} className="w-full h-full object-cover" />
                                                    : <span className="text-xl">🍰</span>
                                                }
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="font-bold text-cosy-brown-700 text-sm truncate">{item.nome}</p>
                                                <p className="text-xs text-cosy-brown-400">{item.quantity}x</p>
                                            </div>
                                            <p className="font-black text-cosy-brown-700 text-sm shrink-0">
                                                R$ {(Number(item.valor_uni || item.preco || 0) * item.quantity).toFixed(2)}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            )}

                            <div className="border-t border-mellow-yellow-100 pt-4 flex flex-col gap-2">
                                <div className="flex justify-between text-sm text-cosy-brown-500">
                                    <span>Subtotal</span>
                                    <span>R$ {subtotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-sm text-cosy-brown-500">
                                    <span>Taxa de entrega</span>
                                    <span>R$ {taxa.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between font-black text-cosy-brown-700 pt-2 border-t border-mellow-yellow-100 mt-1">
                                    <span>Total</span>
                                    <span>R$ {total.toFixed(2)}</span>
                                </div>
                            </div>

                            <Button
                                variant="pink"
                                className="w-full mt-6"
                                loading={loading}
                                onClick={handleConfirm}
                                disabled={cart.length === 0}
                            >
                                Confirmar Pedido <ChevronRight className="w-4 h-4 ml-1" />
                            </Button>
                            <p className="text-center text-[10px] text-cosy-brown-300 mt-3">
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
