import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Header() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const isLogged = false;
  const userName = "Usuário";
  const cartCount = 0;

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header className="melfy-header">
      <div className="container-header-and-footer">
        <div className="header-content">
          <Link to="/" className="header-logo">
            <img src="/assents/img/Logo/logo-melfy-dark.svg" alt="Melfy" className="logo-image" />
          </Link>
          <nav className="nav-desktop">
            <Link to="/" className="nav-link">Início</Link>
            <Link to="/doces" className="nav-link">Doces</Link>
            {isLogged && <Link to="/pedidos" className="nav-link">Meus Pedidos</Link>}
            <Link to="/sobre" className="nav-link">Sobre</Link>
          </nav>
          
          <div className="header-actions">
            {!isLogged ? (
              <div className="user-dropdown-container" ref={dropdownRef}>
                <button 
                  className="header-icon user-dropdown-toggle" 
                  onClick={() => setDropdownOpen(!dropdownOpen)} 
                  type="button"
                >
                  <i className="fas fa-user"></i>
                </button>
                <div className={`user-dropdown-menu ${dropdownOpen ? 'active' : ''}`}>
                  <Link to="/cadastro" className="user-dropdown-item">Sou confeiteira</Link>
                  <Link to="/cadastro" className="user-dropdown-item">Sou cliente</Link>
                  <Link to="/cadastro" className="user-dropdown-item">Sou entregador</Link>
                </div>
              </div>
            ) : (
              <>
                <Link to="/carrinho" className="header-icon relative">
                  <i className="fas fa-shopping-bag"></i>
                  {cartCount > 0 && <span className="cart-count visible">{cartCount}</span>}
                </Link>
                <Link to="/perfil" className="user-profile">
                  <div className="user-avatar">
                    <i className="fas fa-user"></i>
                  </div>
                  <span className="user-name">{userName}</span>
                </Link>
              </>
            )}

            <button 
              className="mobile-menu-toggle" 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <i className="fas fa-bars"></i>
            </button>
          </div>
        </div>

        <div className={`mobile-menu ${mobileMenuOpen ? 'active' : ''}`}>
          <nav className="mobile-nav">
            <Link to="/" className="mobile-nav-link">Início</Link>
            <Link to="/doces" className="mobile-nav-link">Doces</Link>
            {isLogged && <Link to="/pedidos" className="mobile-nav-link">Meus Pedidos</Link>}
            <Link to="/sobre" className="mobile-nav-link">Sobre</Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
