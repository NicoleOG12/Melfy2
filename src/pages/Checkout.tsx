import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShoppingBag, MapPin, CreditCard, ChevronRight, Check, ArrowLeft, Copy, QrCode, Plus, X, Home, Briefcase, Map } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/index';
import MiniFooter from '../components/layout/MiniFooter';
import { triggerConfetti } from '../lib/confetti';
import { cn } from '../lib/utils';
import * as masks from '../lib/masks';
import * as validation from '../lib/validation';

const INITIAL_ENDERECOS = [
    { id: 1, label: 'Casa', rua: 'Rua das Flores, 123 – Ap 45', bairro: 'Jardim Primavera, São Paulo/SP', cep: '01234-567', type: 'home' },
    { id: 2, label: 'Trabalho', rua: 'Av. Paulista, 1000 – Sala 302', bairro: 'Bela Vista, São Paulo/SP', cep: '01310-100', type: 'work' },
];

const INITIAL_PAGAMENTOS = [
    { id: 'pix', label: 'Pix', desc: 'Aprovação instantânea', icon: '⚡' },
    { id: 'visa', label: 'Visa •••• 4242', desc: 'Crédito · Vence 12/27', icon: '💳' },
];

const Checkout: React.FC = () => {
    const { cart, subtotal, clearCart } = useCart();
    const { addActiveOrder, isLoggedIn } = useAuth();
    const navigate = useNavigate();

    // States
    const [enderecos, setEnderecos] = useState(INITIAL_ENDERECOS);
    const [enderecoId, setEnderecoId] = useState(1);
    const [pagId, setPagId] = useState('pix');
    const [pagamentos, setPagamentos] = useState(INITIAL_PAGAMENTOS);
    const [step, setStep] = useState<'form' | 'confirm' | 'success'>('form');
    const [loading, setLoading] = useState(false);

    // Modals
    const [isAddingCard, setIsAddingCard] = useState(false);
    const [isAddingAddress, setIsAddingAddress] = useState(false);

    // Form states
    const [newCard, setNewCard] = useState({ number: '', name: '', expiry: '', cvv: '' });
    const [newAddress, setNewAddress] = useState({ label: '', rua: '', bairro: '', cep: '', type: 'other' as 'home' | 'work' | 'other' });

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

    const handleAddCard = (e: React.FormEvent) => {
        e.preventDefault();
        const cleanNumber = newCard.number.replace(/\D/g, '');
        if (cleanNumber.length < 16) {
            alert('Número de cartão inválido');
            return;
        }
        if (!/^\d{2}\/\d{2}$/.test(newCard.expiry)) {
            alert('Validade inválida (MM/AA)');
            return;
        }

        const lastFour = cleanNumber.slice(-4);
        const brand = cleanNumber.startsWith('4') ? 'Visa' : 'Mastercard';
        const newMethod = {
            id: `card-${Date.now()}`,
            label: `${brand} •••• ${lastFour}`,
            desc: `Crédito · Vence ${newCard.expiry}`,
            icon: '💳'
        };
        setPagamentos([...pagamentos, newMethod]);
        setPagId(newMethod.id);
        setIsAddingCard(false);
        setNewCard({ number: '', name: '', expiry: '', cvv: '' });
    };

    const handleAddAddress = (e: React.FormEvent) => {
        e.preventDefault();
        if (!validation.validateCEP(newAddress.cep)) {
            alert('CEP inválido');
            return;
        }

        const nAddress = {
            ...newAddress,
            id: Date.now(),
        };
        setEnderecos([...enderecos, nAddress]);
        setEnderecoId(nAddress.id);
        setIsAddingAddress(false);
        setNewAddress({ label: '', rua: '', bairro: '', cep: '', type: 'other' });
    };

    React.useEffect(() => {
        if (!isLoggedIn) {
            navigate('/login');
        }
    }, [isLoggedIn, navigate]);

    if (!isLoggedIn) return null;

    if (step === 'success') return (
        <div className="h-[95vh] bg-[#FFF9F1] flex flex-col overflow-hidden">
            <header className="bg-[#4A2014] text-[#fef3c7] fixed top-0 left-0 right-0 z-[1000] shadow-md">
                <div className="max-w-[1200px] mx-auto flex items-center justify-center py-4">
                    <Link to="/">
                        <img src="/assets/img/Logo/logo-melfy-dark.svg" alt="Melfy" className="h-[50px] w-auto" />
                    </Link>
                </div>
            </header>

            <main className="flex-1 flex items-center justify-center px-5 pt-[82px]">
                <div className="bg-white rounded-[3rem] border border-[#ebd9c1]/50 shadow-xl p-12 text-center max-w-md w-full animate-in zoom-in duration-500">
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

            <MiniFooter />
        </div>
    );

    return (
        <div className="min-h-screen bg-[#FFF9F1] flex flex-col font-sans">
            {/* Reduced Header - Matching Standard Style */}
            <header className="bg-[#4A2014] text-[#fef3c7] fixed top-0 left-0 right-0 z-[1000] shadow-md">
                <div className="max-w-[1200px] mx-auto px-5 flex items-center justify-between py-4">
                    <Link to="/" className="flex items-center gap-2 group text-[#fef3c7] no-underline">
                        <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                        <span className="text-xs font-black uppercase tracking-widest hidden sm:inline">Voltar para a loja</span>
                    </Link>

                    <Link to="/">
                        <img src="/assets/img/Logo/logo-melfy-dark.svg" alt="Melfy" className="h-[50px] w-auto" />
                    </Link>

                    <div className="w-32 hidden sm:block" />
                </div>
            </header>

            <main className="flex-1 pt-28 pb-12 px-5 mt-10">
                <div className="container mx-auto max-w-5xl">
                    <h1 className="text-4xl font-black text-[#4A2014] font-delius mb-10 text-center lg:text-left">Finalizar Pedido</h1>

                    <div className="flex flex-col lg:flex-row gap-8">
                        {/* Left Side: Order details */}
                        <div className="flex-1 flex flex-col gap-6">
                            {/* Delivery Address */}
                            <div className="bg-white rounded-[2.5rem] border border-[#ebd9c1]/50 shadow-sm p-8">
                                <div className="flex items-center justify-between mb-6">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2.5 bg-mellow-yellow-100 rounded-xl">
                                            <MapPin className="w-5 h-5 text-[#BA8540]" />
                                        </div>
                                        <h2 className="text-xl font-black text-[#4A2014] font-delius">Endereço de Entrega</h2>
                                    </div>

                                    <button
                                        onClick={() => setIsAddingAddress(true)}
                                        className="text-xs font-black text-[#FFB6C1] hover:text-sweet-pink flex items-center gap-1 transition-colors bg-white border-none cursor-pointer"
                                    >
                                        <Plus className="w-4 h-4" />
                                        Novo Endereço
                                    </button>
                                </div>
                                <div className="flex flex-col gap-3">
                                    {enderecos.map(e => (
                                        <button
                                            key={e.id}
                                            onClick={() => setEnderecoId(e.id)}
                                            className={cn(
                                                "w-full text-left flex items-start gap-4 p-5 rounded-2xl border-2 transition-all duration-200 cursor-pointer",
                                                enderecoId === e.id
                                                    ? "border-[#FFB6C1] bg-[#FFF3E0] ring-4 ring-[#FFB6C1]/5"
                                                    : "border-[#ebd9c1] hover:border-[#FFB6C1]/50 bg-white"
                                            )}
                                        >
                                            <div className={cn(
                                                "w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 mt-1 transition-all",
                                                enderecoId === e.id ? "border-[#FFB6C1] bg-[#FFB6C1]" : "border-[#ebd9c1]"
                                            )}>
                                                {enderecoId === e.id && <div className="w-2.4 h-2.4 rounded-full bg-white" />}
                                            </div>
                                            <div className="flex-1 flex gap-3">
                                                <div className="p-2 bg-mellow-yellow-50 rounded-lg shrink-0 h-fit">
                                                    {e.type === 'home' ? <Home className="w-4 h-4 text-[#BA8540]" /> : e.type === 'work' ? <Briefcase className="w-4 h-4 text-[#BA8540]" /> : <Map className="w-4 h-4 text-[#BA8540]" />}
                                                </div>
                                                <div>
                                                    <p className="font-black text-[#4A2014] text-sm font-delius mb-0.5">{e.label}</p>
                                                    <p className="text-xs text-[#6B3F2A] leading-relaxed font-medium">{e.rua}<br />{e.bairro}</p>
                                                </div>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Payment Method */}
                            <div className="bg-white rounded-[2.5rem] border border-[#ebd9c1]/50 shadow-sm p-8">
                                <div className="flex items-center justify-between mb-6">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2.5 bg-mellow-yellow-100 rounded-xl">
                                            <CreditCard className="w-5 h-5 text-[#BA8540]" />
                                        </div>
                                        <h2 className="text-xl font-black text-[#4A2014] font-delius">Forma de Pagamento</h2>
                                    </div>

                                    <button
                                        onClick={() => setIsAddingCard(true)}
                                        className="text-xs font-black text-[#FFB6C1] hover:text-sweet-pink flex items-center gap-1 transition-colors bg-white border-none cursor-pointer"
                                    >
                                        <Plus className="w-4 h-4" />
                                        Novo Cartão
                                    </button>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {pagamentos.map(p => (
                                        <button
                                            key={p.id}
                                            onClick={() => setPagId(p.id)}
                                            className={cn(
                                                "flex items-center gap-4 p-5 rounded-2xl border-2 text-left transition-all duration-200 cursor-pointer",
                                                pagId === p.id
                                                    ? "border-[#FFB6C1] bg-[#FFF3E0] ring-4 ring-[#FFB6C1]/5"
                                                    : "border-[#ebd9c1] hover:border-[#FFB6C1]/50 bg-white"
                                            )}
                                        >
                                            <div className="text-3xl shrink-0 filter grayscale-[0.5] group-hover:grayscale-0 transition-all">{p.icon}</div>
                                            <div>
                                                <p className="font-black text-[#4A2014] text-sm font-delius mb-0.5">{p.label}</p>
                                                <p className="text-[10px] text-[#BA8540] uppercase font-bold tracking-widest">{p.desc}</p>
                                            </div>
                                        </button>
                                    ))}
                                </div>

                                {/* PIX Info */}
                                {pagId === 'pix' && (
                                    <div className="mt-8 pt-8 border-t border-[#FFF3E0] animate-in slide-in-from-top-4 duration-500 overflow-hidden">
                                        <div className="flex flex-col md:flex-row items-center gap-8">
                                            <div className="bg-[#FFF3E0] p-5 rounded-[2rem] shrink-0 shadow-inner border border-[#ebd9c1]/30">
                                                <img
                                                    src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=melfy_pix_payment_${total}`}
                                                    alt="Pix QR Code"
                                                    className="w-32 h-32 md:w-40 md:h-40 mix-blend-multiply"
                                                />
                                            </div>
                                            <div className="flex-1 w-full space-y-5">
                                                <p className="text-[#6B3F2A] text-sm font-medium leading-relaxed">
                                                    Escaneie o QR Code ou copie a chave abaixo para realizar o pagamento instantâneo.
                                                </p>
                                                <div className="bg-[#fefdfa] p-4 rounded-2xl border-2 border-dashed border-[#FFB6C1] flex items-center justify-between group">
                                                    <div className="text-left overflow-hidden">
                                                        <p className="text-[10px] text-[#BA8540] font-bold uppercase tracking-[0.2em] mb-1">Chave Pix (E-mail)</p>
                                                        <p className="text-sm font-black text-[#4A2014] truncate">pagamento@melfy.com.br</p>
                                                    </div>
                                                    <button
                                                        onClick={() => {
                                                            navigator.clipboard.writeText('pagamento@melfy.com.br');
                                                        }}
                                                        className="p-3 hover:bg-[#FFF3E0] rounded-xl transition-all text-[#FFB6C1] hover:scale-110 active:scale-95"
                                                        title="Copiar chave"
                                                    >
                                                        <Copy className="w-5 h-5" />
                                                    </button>
                                                </div>
                                                <div className="flex items-center gap-2 text-[10px] text-green-600 font-bold uppercase tracking-[0.15em]">
                                                    <QrCode className="w-4 h-4" />
                                                    Confirmação imediata após o pagamento
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Right Side: Order Summary */}
                        <div className="lg:w-96 shrink-0">
                            <div className="bg-white rounded-[2.5rem] border border-[#ebd9c1]/50 shadow-sm p-8 sticky top-32">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="p-2.5 bg-mellow-yellow-100 rounded-xl">
                                        <ShoppingBag className="w-5 h-5 text-[#BA8540]" />
                                    </div>
                                    <h2 className="text-xl font-black text-[#4A2014] font-delius">Resumo</h2>
                                </div>

                                {cart.length === 0 ? (
                                    <p className="text-sm text-[#BA8540] text-center py-12 font-medium">Seu carrinho está vazio</p>
                                ) : (
                                    <div className="flex flex-col gap-4 mb-8 max-h-72 overflow-y-auto pr-2 custom-scrollbar">
                                        {cart.map(item => (
                                            <div key={item.id_produto} className="flex items-center gap-4 group">
                                                <div className="w-14 h-14 rounded-2xl bg-[#FFF3E0] flex items-center justify-center shrink-0 overflow-hidden border border-[#ebd9c1]/30 group-hover:scale-105 transition-transform">
                                                    {item.foto || item.pfp
                                                        ? <img src={item.foto || item.pfp} alt={item.nome} className="w-full h-full object-cover" />
                                                        : <span className="text-2xl">🍰</span>
                                                    }
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="font-bold text-[#4A2014] text-sm truncate mb-0.5">{item.nome}</p>
                                                    <p className="text-xs text-[#BA8540] font-bold tracking-wider">{item.quantity}x</p>
                                                </div>
                                                <p className="font-black text-[#4A2014] text-sm shrink-0">
                                                    R$ {(Number(item.valor_uni || item.preco || 0) * item.quantity).toFixed(2)}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                <div className="space-y-3 pt-6 border-t border-[#FFF3E0]">
                                    <div className="flex justify-between text-sm text-[#6B3F2A] font-medium">
                                        <span>Subtotal</span>
                                        <span>R$ {subtotal.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between text-sm text-[#6B3F2A] font-medium">
                                        <span>Taxa de entrega</span>
                                        <span className="text-green-600 font-bold">R$ {taxa.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between font-black text-[#4A2014] pt-4 border-t border-[#FFF3E0] mt-2 text-xl font-delius">
                                        <span>Total</span>
                                        <span>R$ {total.toFixed(2)}</span>
                                    </div>
                                </div>

                                <Button
                                    variant="pink"
                                    className="w-full mt-8 py-5 rounded-2xl text-base shadow-lg shadow-[#FFB6C1]/20 hover:shadow-[#FFB6C1]/40 transition-shadow"
                                    loading={loading}
                                    onClick={handleConfirm}
                                    disabled={cart.length === 0}
                                >
                                    Confirmar Pedido <ChevronRight className="w-5 h-5 ml-1" />
                                </Button>

                                <div className="flex items-center justify-center gap-2 mt-5 text-[10px] text-[#BA8540] font-black uppercase tracking-widest">
                                    <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                                    Ambiente 100% Seguro
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <MiniFooter />

            {/* Add Card Modal */}
            {isAddingCard && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center px-5 py-10">
                    <div className="absolute inset-0 bg-cosy-brown-900/60 backdrop-blur-sm animate-in fade-in duration-300" onClick={() => setIsAddingCard(false)} />
                    <div className="relative bg-white rounded-[2.5rem] border border-[#ebd9c1]/50 shadow-2xl p-10 max-w-md w-full animate-in zoom-in slide-in-from-bottom-10 duration-500">
                        <button onClick={() => setIsAddingCard(false)} className="absolute top-6 right-6 p-2 text-[#BA8540]/50 hover:text-[#4A2014] transition-colors"><X className="w-6 h-6" /></button>
                        <h2 className="text-2xl font-black text-[#4A2014] font-delius mb-8">Novo Cartão</h2>
                        <form onSubmit={handleAddCard} className="space-y-5">
                            <div className="space-y-1.5">
                                <label className="text-[10px] font-black text-[#BA8540] uppercase tracking-widest ml-1">Número do Cartão</label>
                                <input required type="text" placeholder="0000 0000 0000 0000" maxLength={19} className="w-full px-5 py-4 rounded-2xl bg-[#FFF9F1] border-2 border-[#ebd9c1]/50 focus:border-[#FFB6C1] outline-none transition-all font-bold text-[#4A2014]" value={newCard.number} onChange={e => setNewCard({ ...newCard, number: masks.maskCartao(e.target.value) })} />
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-[10px] font-black text-[#BA8540] uppercase tracking-widest ml-1">Nome no Cartão</label>
                                <input required type="text" placeholder="NOME COMPLETO" className="w-full px-5 py-4 rounded-2xl bg-[#FFF9F1] border-2 border-[#ebd9c1]/50 focus:border-[#FFB6C1] outline-none transition-all font-bold text-[#4A2014] uppercase" value={newCard.name} onChange={e => setNewCard({ ...newCard, name: e.target.value.toUpperCase() })} />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-black text-[#BA8540] uppercase tracking-widest ml-1">Validade</label>
                                    <input required type="text" placeholder="MM/AA" maxLength={5} className="w-full px-5 py-4 rounded-2xl bg-[#FFF9F1] border-2 border-[#ebd9c1]/50 focus:border-[#FFB6C1] outline-none transition-all font-bold text-[#4A2014]" value={newCard.expiry} onChange={e => setNewCard({ ...newCard, expiry: masks.maskExpiracao(e.target.value) })} />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-black text-[#BA8540] uppercase tracking-widest ml-1">CVV</label>
                                    <input required type="password" maxLength={3} placeholder="***" className="w-full px-5 py-4 rounded-2xl bg-[#FFF9F1] border-2 border-[#ebd9c1]/50 focus:border-[#FFB6C1] outline-none transition-all font-bold text-[#4A2014]" value={newCard.cvv} onChange={e => setNewCard({ ...newCard, cvv: e.target.value.replace(/\D/g, '') })} />
                                </div>
                            </div>
                            <Button variant="pink" className="w-full py-4 rounded-2xl font-black mt-4">Salvar Cartão</Button>
                        </form>
                    </div>
                </div>
            )}

            {/* Add Address Modal */}
            {isAddingAddress && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center px-5 py-10">
                    <div className="absolute inset-0 bg-cosy-brown-900/60 backdrop-blur-sm animate-in fade-in duration-300" onClick={() => setIsAddingAddress(false)} />
                    <div className="relative bg-white rounded-[2.5rem] border border-[#ebd9c1]/50 shadow-2xl p-10 max-w-lg w-full animate-in zoom-in slide-in-from-bottom-10 duration-500 max-h-[90vh] overflow-y-auto custom-scrollbar">
                        <button onClick={() => setIsAddingAddress(false)} className="absolute top-6 right-6 p-2 text-[#BA8540]/50 hover:text-[#4A2014] transition-colors"><X className="w-6 h-6" /></button>
                        <h2 className="text-2xl font-black text-[#4A2014] font-delius mb-8">Novo Endereço</h2>
                        <form onSubmit={handleAddAddress} className="space-y-5">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-black text-[#BA8540] uppercase tracking-widest ml-1">Apelido (ex: Casa)</label>
                                    <input required type="text" placeholder="Casa, Trabalho..." className="w-full px-5 py-4 rounded-2xl bg-[#FFF9F1] border-2 border-[#ebd9c1]/50 focus:border-[#FFB6C1] outline-none transition-all font-bold text-[#4A2014]" value={newAddress.label} onChange={e => setNewAddress({ ...newAddress, label: e.target.value })} />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-black text-[#BA8540] uppercase tracking-widest ml-1">Tipo</label>
                                    <select className="w-full px-5 py-4 rounded-2xl bg-[#FFF9F1] border-2 border-[#ebd9c1]/50 focus:border-[#FFB6C1] outline-none transition-all font-bold text-[#4A2014]" value={newAddress.type} onChange={e => setNewAddress({ ...newAddress, type: e.target.value as any })}>
                                        <option value="home">Casa</option>
                                        <option value="work">Trabalho</option>
                                        <option value="other">Outro</option>
                                    </select>
                                </div>
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-[10px] font-black text-[#BA8540] uppercase tracking-widest ml-1">Endereço Completo</label>
                                <input required type="text" placeholder="Rua, Número, Complemento" className="w-full px-5 py-4 rounded-2xl bg-[#FFF9F1] border-2 border-[#ebd9c1]/50 focus:border-[#FFB6C1] outline-none transition-all font-bold text-[#4A2014]" value={newAddress.rua} onChange={e => setNewAddress({ ...newAddress, rua: e.target.value })} />
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-black text-[#BA8540] uppercase tracking-widest ml-1">Bairro, Cidade/UF</label>
                                    <input required type="text" placeholder="Jardim, São Paulo/SP" className="w-full px-5 py-4 rounded-2xl bg-[#FFF9F1] border-2 border-[#ebd9c1]/50 focus:border-[#FFB6C1] outline-none transition-all font-bold text-[#4A2014]" value={newAddress.bairro} onChange={e => setNewAddress({ ...newAddress, bairro: e.target.value })} />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-black text-[#BA8540] uppercase tracking-widest ml-1">CEP</label>
                                    <input required type="text" placeholder="00000-000" maxLength={9} className="w-full px-5 py-4 rounded-2xl bg-[#FFF9F1] border-2 border-[#ebd9c1]/50 focus:border-[#FFB6C1] outline-none transition-all font-bold text-[#4A2014]" value={newAddress.cep} onChange={e => setNewAddress({ ...newAddress, cep: masks.maskCEP(e.target.value) })} />
                                </div>
                            </div>
                            <Button variant="pink" className="w-full py-4 rounded-2xl font-black mt-4">Salvar Endereço</Button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Checkout;
