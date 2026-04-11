import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Mail, MapPin, Heart, ChevronRight } from 'lucide-react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-mellow-yellow-500 text-cosy-brown-800 py-16 px-5 mt-auto border-t-8 border-mellow-yellow-600">
            <div className="max-w-[1200px] mx-auto px-5">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    <div className="flex flex-col gap-6">
                        <div className="flex items-center gap-2 group cursor-pointer">
                            <Link to="/">
                                <img src="/assets/img/Geral/Melfy-versão final.svg" alt="Logo Melfy" className="h-[70px] w-auto transition-transform group-hover:scale-105" />
                            </Link>
                        </div>
                        <p className="text-cosy-brown-700 text-[0.95rem] leading-relaxed max-w-[280px] font-medium">
                            Conectamos você aos melhores confeiteiros da sua região. Descubra sabores únicos e experiências doces inesquecíveis. 🧁✨
                        </p>
                        <div className="flex gap-4">
                            {[
                                { Icon: Instagram, label: 'Instagram' },
                                { Icon: Facebook, label: 'Facebook' }
                            ].map((social, i) => (
                                <Link
                                    key={i}
                                    to="#"
                                    className="bg-mellow-yellow-600 text-cosy-brown-800 p-3 rounded-full transition-all duration-300 flex items-center justify-center hover:bg-cosy-brown-700 hover:text-white hover:-translate-y-1 shadow-sm"
                                    aria-label={social.label}
                                >
                                    <social.Icon className="w-5 h-5" />
                                </Link>
                            ))}
                        </div>
                    </div>

                    <div className="flex flex-col gap-6">
                        <h3 className="text-[1.25rem] font-bold text-cosy-brown-800 font-delius">Navegação</h3>
                        <div className="flex flex-col gap-3">
                            {[
                                { label: 'Início', to: '/' },
                                { label: 'Nossos Doces', to: '/doces' },
                                { label: 'Sobre nós', to: '/sobre' },
                                { label: 'Seja parceiro', to: '/vender' },
                            ].map((link) => (
                                <Link
                                    key={link.to}
                                    to={link.to}
                                    className="text-cosy-brown-700 no-underline text-[0.9rem] font-bold py-1 pl-7 relative transition-all duration-300 hover:text-cosy-brown-900 hover:pl-9 group"
                                >
                                    <ChevronRight className="w-4 h-4 absolute left-0 top-1/2 -translate-y-1/2 text-mellow-yellow-700 transition-transform duration-300 group-hover:translate-x-1" />
                                    {link.label}
                                </Link>
                            ))}
                        </div>
                    </div>

                    <div className="flex flex-col gap-6">
                        <h3 className="text-[1.25rem] font-bold text-cosy-brown-800 font-delius">Suporte</h3>
                        <div className="flex flex-col gap-3">
                            {[
                                { label: 'Central de Ajuda', to: '/faq' },
                                { label: 'Privacidade', to: '/privacidade' },
                                { label: 'Termos de Uso', to: '/termos' },
                                { label: 'Segurança', to: '/seguranca' },
                            ].map((link) => (
                                <Link
                                    key={link.to}
                                    to={link.to}
                                    className="text-cosy-brown-700 no-underline text-[0.9rem] font-bold py-1 pl-7 relative transition-all duration-300 hover:text-cosy-brown-900 hover:pl-9 group"
                                >
                                    <ChevronRight className="w-4 h-4 absolute left-0 top-1/2 -translate-y-1/2 text-mellow-yellow-700 transition-transform duration-300 group-hover:translate-x-1" />
                                    {link.label}
                                </Link>
                            ))}
                        </div>
                    </div>

                    <div className="flex flex-col gap-6">
                        <h3 className="text-[1.25rem] font-bold text-cosy-brown-800 font-delius">Contato</h3>
                        <div className="flex flex-col gap-5">
                            <div className="flex items-start gap-3 text-cosy-brown-700 text-[0.9rem] font-bold">
                                <Mail className="w-5 h-5 mt-0.5 shrink-0 text-mellow-yellow-700" />
                                <span>contato@melfy.com.br</span>
                            </div>
                            <div className="flex items-start gap-3 text-cosy-brown-700 text-[0.9rem] font-bold">
                                <MapPin className="w-5 h-5 mt-0.5 shrink-0 text-mellow-yellow-700" />
                                <span>Av. Paulista, 1000 - SP</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-mellow-yellow-600 pt-8 mt-4">
                    <div className="flex flex-col md:flex-row items-center md:justify-between gap-4 text-center md:text-left">
                        <p className="text-cosy-brown-700 text-[0.85rem] font-bold">
                            © {new Date().getFullYear()} Melfy Tecnologia LTDA. Todos os direitos reservados.
                        </p>
                        <div className="flex items-center gap-2 p-2 bg-mellow-yellow-600/30 rounded-full px-4">
                            <span className="text-cosy-brown-700 text-[0.75rem] font-bold">Feito com</span>
                            <Heart className="w-3 h-3 text-sweet-pink fill-sweet-pink animate-pulse" />
                            <span className="text-cosy-brown-700 text-[0.75rem] font-bold">em São Paulo</span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
