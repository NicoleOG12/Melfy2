import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, MessageCircle, Phone, Mail, MapPin, Heart, ChevronRight } from 'lucide-react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-[#f59e0b] text-[#78350f] py-12 px-5 mt-auto">
            <div className="max-w-[1200px] mx-auto px-5">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
                    <div className="flex flex-col gap-4">
                        <div className="flex items-center gap-2">
                            <img src="/assets/img/Geral/Melfy-versão final.svg" alt="Logo" className="h-[60px] w-auto" />
                        </div>
                        <p className="text-[#2e1200] text-[0.875rem] leading-relaxed max-w-[280px]">
                            Conectamos você aos melhores confeiteiros da sua região. Descubra sabores únicos e experiências doces inesquecíveis.
                        </p>
                        <div className="flex gap-3">
                            <a href="#" className="text-[#92400e] p-2 rounded-lg no-underline transition-all duration-200 flex items-center justify-center hover:text-[#270f00] hover:bg-[#fcd34d] hover:-translate-y-[1px]" aria-label="Instagram">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="#" className="text-[#92400e] p-2 rounded-lg no-underline transition-all duration-200 flex items-center justify-center hover:text-[#270f00] hover:bg-[#fcd34d] hover:-translate-y-[1px]" aria-label="Facebook">
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a href="#" className="text-[#92400e] p-2 rounded-lg no-underline transition-all duration-200 flex items-center justify-center hover:text-[#270f00] hover:bg-[#fcd34d] hover:-translate-y-[1px]" aria-label="WhatsApp">
                                <MessageCircle className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    <div className="flex flex-col gap-4">
                        <h3 className="text-[1.125rem] font-bold mb-4 text-[#2e1200] lg:ml-10">Navegação</h3>
                        <div className="flex flex-col gap-2 lg:ml-10">
                            {[
                                { label: 'Início', to: '/' },
                                { label: 'Doces', to: '/doces' },
                                { label: 'Sobre nós', to: '/sobre' },
                                { label: 'Contato', to: '/contato' },
                            ].map((link) => (
                                <Link
                                    key={link.to}
                                    to={link.to}
                                    className="text-[#2e1200] no-underline text-[0.875rem] font-medium py-1 pl-6 relative transition-all duration-300 hover:text-[#270f00] hover:pl-8 group"
                                >
                                    <ChevronRight className="w-4 h-4 absolute left-0 top-1/2 -translate-y-1/2 transition-transform duration-300 group-hover:translate-x-1" />
                                    {link.label}
                                </Link>
                            ))}
                        </div>
                    </div>

                    <div className="flex flex-col gap-4">
                        <h3 className="text-[1.125rem] font-bold mb-4 text-[#2e1200] lg:ml-10">Suporte</h3>
                        <div className="flex flex-col gap-2 lg:ml-10">
                            {[
                                { label: 'FAQ', to: '/faq' },
                                { label: 'Privacidade', to: '/privacidade' },
                                { label: 'Termos', to: '/termos' },
                                { label: 'Trocas', to: '/trocas' },
                            ].map((link) => (
                                <Link
                                    key={link.to}
                                    to={link.to}
                                    className="text-[#2e1200] no-underline text-[0.875rem] font-medium py-1 pl-6 relative transition-all duration-300 hover:text-[#270f00] hover:pl-8 group"
                                >
                                    <ChevronRight className="w-4 h-4 absolute left-0 top-1/2 -translate-y-1/2 transition-transform duration-300 group-hover:translate-x-1" />
                                    {link.label}
                                </Link>
                            ))}
                        </div>
                    </div>

                    <div className="flex flex-col gap-4">
                        <h3 className="text-[1.125rem] font-bold mb-4 text-[#2e1200]">Contato</h3>
                        <div className="flex flex-col gap-3">
                            <div className="flex items-start gap-3 text-[#2e1200] text-[0.875rem] font-medium">
                                <Phone className="w-4 h-4 mt-1 shrink-0" />
                                <span>(11) 95934-3957</span>
                            </div>
                            <div className="flex items-start gap-3 text-[#2e1200] text-[0.875rem] font-medium">
                                <Mail className="w-4 h-4 mt-1 shrink-0" />
                                <span>melfy@gmail.com</span>
                            </div>
                            <div className="flex items-start gap-3 text-[#2e1200] text-[0.875rem] font-medium">
                                <MapPin className="w-4 h-4 mt-1 shrink-0" />
                                <span>Rua das Flores, nº 255<br />Jardim Rosinha, SP</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-[#fbbf24] pt-6">
                    <div className="flex flex-col md:flex-row items-center md:justify-between gap-3 text-center md:text-left">
                        <p className="text-[#2e1200] text-[0.875rem]">© {new Date().getFullYear()} Melfy. Todos os direitos reservados.</p>
                        <p className="text-[#2e1200] text-[0.75rem] flex items-center gap-1">
                            <span>Feito com</span>
                            <Heart className="w-3 h-3 text-[#dc2626] fill-[#dc2626]" />
                            <span>para doces momentos</span>
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
