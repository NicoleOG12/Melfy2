import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, User, Menu, X } from 'lucide-react';
import { cn } from '../lib/utils';

const Header: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const location = useLocation();

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
    const toggleDropdown = (e: React.MouseEvent) => {
        e.stopPropagation();
        setIsDropdownOpen(!isDropdownOpen);
    };

    useEffect(() => {
        const closeDropdown = () => setIsDropdownOpen(false);
        document.addEventListener('click', closeDropdown);
        return () => document.removeEventListener('click', closeDropdown);
    }, []);

    const navLinks = [
        { label: 'Início', path: '/' },
        { label: 'Doces', path: '/doces' },
        { label: 'Sobre', path: '/sobre' },
    ];

    const linkBaseClass = "text-[#fef3c7] no-underline font-medium text-[0.875rem] uppercase tracking-wider py-2 relative transition-colors duration-200 hover:text-white after:content-[''] after:absolute after:w-0 after:h-[2px] after:bottom-0 after:left-1/2 after:bg-current after:transition-all after:duration-300 after:-translate-x-1/2 hover:after:w-full";
    const linkActiveClass = "text-white after:w-full";

    return (
        <header className="bg-[#4A2014] text-[#fef3c7] fixed top-0 left-0 right-0 z-[1000] transition-all duration-300">
            <div className="max-w-[1200px] mx-auto px-5">
                <div className="flex items-center justify-between py-3">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2 no-underline transition-transform duration-300 hover:scale-105">
                        <img src="/assets/img/Logo/logo-melfy-dark.svg" alt="Melfy" className="h-[60px] w-auto" />
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden lg:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={cn(linkBaseClass, location.pathname === link.path && linkActiveClass)}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>

                    {/* Header Actions */}
                    <div className="flex items-center gap-4">
                        {/* Carrinho */}
                        <Link
                            to="/carrinho"
                            className="text-[#fef3c7] p-2 no-underline rounded-lg transition-all duration-200 relative hover:text-white hover:bg-[rgba(254,243,199,0.1)]"
                            aria-label="Carrinho"
                        >
                            <ShoppingBag className="w-5 h-5 focus:outline-none" />
                            <span className="absolute -top-1 -right-1 text-white text-[0.65rem] bg-sweet-pink rounded-full w-4 h-4 hidden items-center justify-center font-bold" id="cartCount"></span>
                        </Link>

                        {/* Usuário / Entrar */}
                        <div className="relative">
                            <button
                                className="cursor-pointer border-none bg-none p-2 text-[#fef3c7] hover:text-white transition-all duration-200 relative rounded-lg hover:bg-[rgba(254,243,199,0.1)] flex items-center justify-center focus:outline-none"
                                onClick={toggleDropdown}
                                type="button"
                                aria-label="Menu do Usuário"
                            >
                                <User className="w-5 h-5" />
                            </button>
                            <div className={cn(
                                "hidden absolute top-[calc(100%+8px)] right-0 bg-[#4A2014] border border-[#92400e] rounded-lg min-w-[180px] shadow-[0_4px_12px_rgba(0,0,0,0.3)] z-[1001] overflow-hidden transition-all duration-200",
                                isDropdownOpen && "block opacity-100 translate-y-0"
                            )}>
                                <Link to="#" className="block text-[#fef3c7] no-underline px-4 py-3 text-[0.875rem] font-medium transition-all duration-200 border-b border-[rgba(146,64,14,0.3)] last:border-none hover:text-white hover:bg-[#92400e]">Sou confeiteira</Link>
                                <Link to="#" className="block text-[#fef3c7] no-underline px-4 py-3 text-[0.875rem] font-medium transition-all duration-200 border-b border-[rgba(146,64,14,0.3)] last:border-none hover:text-white hover:bg-[#92400e]">Sou cliente</Link>
                                <Link to="#" className="block text-[#fef3c7] no-underline px-4 py-3 text-[0.875rem] font-medium transition-all duration-200 border-b border-[rgba(146,64,14,0.3)] last:border-none hover:text-white hover:bg-[#92400e]">Sou entregador</Link>
                            </div>
                        </div>

                        {/* Mobile Menu Toggle */}
                        <button
                            className="block lg:hidden bg-none border-none text-[#fef3c7] p-2 cursor-pointer transition-colors duration-200 hover:text-white focus:outline-none"
                            onClick={toggleMenu}
                            aria-label="Toggle menu"
                        >
                            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                <div className={cn(
                    "hidden border-t border-[#92400e] pt-4 overflow-hidden transition-all duration-300",
                    isMenuOpen && "block"
                )}>
                    <nav className="flex flex-col gap-2 pb-4">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={cn(
                                    "text-[#fef3c7] no-underline px-4 py-3 rounded-lg font-medium transition-all duration-200 border-b border-[rgba(146,64,14,0.5)] last:border-none hover:text-white hover:bg-[#92400e]",
                                    location.pathname === link.path && "text-white bg-[#92400e]"
                                )}
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>
                </div>
            </div>
        </header>
    );
};

export default Header;
