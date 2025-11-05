document.addEventListener('DOMContentLoaded', () => {
    const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado'));
    const confeiteiraLogada = JSON.parse(localStorage.getItem('confeiteiraLogada'));
    const headerContainer = document.getElementById('header');
    const footerContainer = document.getElementById('footer');

    if (!headerContainer) return;

    const baseURL = window.location.origin + "/";
    const currentYear = new Date().getFullYear();

    // ===== HEADER COMPONENT =====
    const headerNaoLogado = `
        <header class="melfy-header">
            <div class="container">
                <div class="header-content">
                    <!-- Logo -->
                    <a href="${baseURL}index.html" class="header-logo">
                        <img src="${baseURL}assents/img/Logo/logo-melfy-dark.svg" alt="Melfy" class="logo-image">
                    </a>

                    <!-- Navegação Desktop -->
                    <nav class="nav-desktop">
                        <a href="${baseURL}index.html" class="nav-link">Início</a>
                        <a href="${baseURL}pages/cliente/doces.html" class="nav-link">Doces</a>
                        <a href="${baseURL}pages/sobre.html" class="nav-link">Sobre</a>
                    </nav>

                    <!-- Ações Mobile -->
                    <div class="header-actions">
                        <a href="${baseURL}pages/cliente/carrinho.html" class="header-icon">
                            <i class="fas fa-shopping-bag"></i>
                        </a>
                        <a href="${baseURL}pages/cliente/perfil.html" class="header-icon">
                            <i class="fas fa-user"></i>
                        </a>
                        <button class="mobile-menu-toggle" id="mobileMenuToggle">
                            <i class="fas fa-bars"></i>
                        </button>
                    </div>
                </div>

                <!-- Menu Mobile -->
                <div class="mobile-menu" id="mobileMenu">
                    <nav class="mobile-nav">
                        <a href="${baseURL}index.html" class="mobile-nav-link">Início</a>
                        <a href="${baseURL}pages/cliente/doces.html" class="mobile-nav-link">Doces</a>
                        <a href="${baseURL}pages/sobre.html" class="mobile-nav-link">Sobre</a>
                    </nav>
                </div>
            </div>
        </header>
    `;

    const headerConfeiteira = `
        <header class="melfy-header">
            <div class="container">
                <div class="header-content">
                    <!-- Logo -->
                    <a href="${baseURL}index.html" class="header-logo">
                        <img src="${baseURL}${baseURL}assents/img/Logo/logo-melfy-dark.svg" alt="Melfy" class="logo-image">
                    </a>

                    <!-- Navegação Desktop Confeiteira -->
                    <nav class="nav-desktop">
                        <a href="${baseURL}pages/confeiteira/adicionarProdutos.html" class="nav-link">Novo Produto</a>
                        <a href="${baseURL}pages/confeiteira/meusProdutos.html" class="nav-link">Meus Produtos</a>
                        <a href="${baseURL}pages/confeiteira/pedidos.html" class="nav-link">Pedidos</a>
                        <a href="${baseURL}pages/confeiteira/painelADM.html" class="nav-link">Painel</a>
                        
                        <div style="margin-left: 20px; padding-left: 20px; border-left: 1px solid #92400e;">
                            <a href="${baseURL}pages/cliente/perfil.html" class="user-profile">
                                <div class="user-avatar">
                                    <i class="fas fa-user"></i>
                                </div>
                                <span class="user-name">${confeiteiraLogada?.nome || 'Confeiteira'}</span>
                            </a>
                        </div>
                    </nav>

                    <!-- Menu Mobile Confeiteira -->
                    <button class="mobile-menu-toggle" id="mobileMenuToggle">
                        <i class="fas fa-bars"></i>
                    </button>
                </div>

                <!-- Menu Mobile Confeiteira -->
                <div class="mobile-menu" id="mobileMenu">
                    <nav class="mobile-nav">
                        <a href="${baseURL}pages/confeiteira/adicionarProdutos.html" class="mobile-nav-link">Novo Produto</a>
                        <a href="${baseURL}pages/confeiteira/meusProdutos.html" class="mobile-nav-link">Meus Produtos</a>
                        <a href="${baseURL}pages/confeiteira/pedidos.html" class="mobile-nav-link">Pedidos</a>
                        <a href="${baseURL}pages/confeiteira/painelADM.html" class="mobile-nav-link">Painel</a>
                        <a href="${baseURL}pages/cliente/perfil.html" class="mobile-nav-link btn-mobile">
                            <i class="fas fa-user"></i> Meu Perfil
                        </a>
                    </nav>
                </div>
            </div>
        </header>
    `;

    const headerLogado = `
        <header class="melfy-header">
            <div class="container">
                <div class="header-content">
                    <!-- Logo -->
                    <a href="${baseURL}index.html" class="header-logo">
                        <img src="${baseURL}assents/img/Logo/logo-melfy.svg" alt="Melfy" class="logo-image">
                    </a>

                    <!-- Navegação Desktop -->
                    <nav class="nav-desktop">
                        <a href="${baseURL}index.html" class="nav-link">Início</a>
                        <a href="${baseURL}pages/cliente/doces.html" class="nav-link">Doces</a>
                        <a href="${baseURL}pages/sobre.html" class="nav-link">Sobre</a>
                    </nav>

                    <!-- Ações Usuário Logado -->
                    <div class="header-actions">
                        <a href="${baseURL}pages/cliente/carrinho.html" class="header-icon">
                            <i class="fas fa-shopping-bag"></i>
                            <span class="cart-count" id="cartCount"></span>
                        </a>
                        <a href="${baseURL}pages/cliente/perfil.html" class="user-profile">
                            <div class="user-avatar">
                                <i class="fas fa-user"></i>
                            </div>
                            <span class="user-name">${usuarioLogado?.nome || 'Usuário'}</span>
                        </a>
                        <button class="mobile-menu-toggle" id="mobileMenuToggle">
                            <i class="fas fa-bars"></i>
                        </button>
                    </div>
                </div>

                <!-- Menu Mobile -->
                <div class="mobile-menu" id="mobileMenu">
                    <nav class="mobile-nav">
                        <a href="index.html" class="mobile-nav-link">Início</a>
                        <a href="doces.html" class="mobile-nav-link">Doces</a>
                        <a href="sobre.html" class="mobile-nav-link">Sobre</a>
                    </nav>
                </div>
            </div>
        </header>
    `;

    // ===== FOOTER COMPONENT =====
    const footerTemplate = `
        <footer class="melfy-footer">
            <div class="container">
                <div class="footer-grid">
                    <!-- Brand -->
                    <div class="footer-brand">
                        <div class="footer-logo">
                            <img src="${baseURL}assents/img/Logo/logo-melfy.svg" alt="Melfy" class="footer-logo-image">
                        </div>
                        <p class="footer-description">
                            Conectamos você aos melhores confeiteiros da sua região. Descubra sabores únicos e experiências doces inesquecíveis.
                        </p>
                        <div class="social-links">
                            <a href="#" class="social-link">
                                <i class="fab fa-instagram"></i>
                            </a>
                            <a href="#" class="social-link">
                                <i class="fab fa-facebook"></i>
                            </a>
                            <a href="#" class="social-link">
                                <i class="fab fa-whatsapp"></i>
                            </a>
                        </div>
                    </div>

                    <!-- Navegação -->
                    <div class="footer-section">
                        <h3>Navegação</h3>
                        <div class="footer-links">
                            <a href="${baseURL}index.html" class="footer-link">Início</a>
                            <a href="${baseURL}pages/cliente/doces.html" class="footer-link">Doces</a>
                            <a href="${baseURL}pages/sobre.html" class="footer-link">Sobre nós</a>
                            <a href="${baseURL}pages/cliente/contato.html" class="footer-link">Contato</a>
                        </div>
                    </div>

                    <!-- Suporte -->
                    <div class="footer-section">
                        <h3>Suporte</h3>
                        <div class="footer-links">
                            <a href="${baseURL}pages/cliente/faq.html" class="footer-link">FAQ</a>
                            <a href="${baseURL}pages/cliente/privacidade.html" class="footer-link">Privacidade</a>
                            <a href="${baseURL}pages/cliente/termos.html" class="footer-link">Termos</a>
                            <a href="${baseURL}pages/cliente/trocas.html" class="footer-link">Trocas</a>
                        </div>
                    </div>

                    <!-- Contato -->
                    <div class="footer-section">
                        <h3>Contato</h3>
                        <div class="contact-info">
                            <div class="contact-item">
                                <i class="fas fa-phone contact-icon"></i>
                                <span>(11) 95934-3957</span>
                            </div>
                            <div class="contact-item">
                                <i class="fas fa-envelope contact-icon"></i>
                                <span>melfy@gmail.com</span>
                            </div>
                            <div class="contact-item">
                                <i class="fas fa-map-marker-alt contact-icon"></i>
                                <span>Rua das Flores, nº 255<br>Jardim Rosinha, SP</span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Footer Bottom -->
                <div class="footer-bottom">
                    <div class="footer-bottom-content">
                        <p class="copyright">
                            © ${currentYear} Melfy. Todos os direitos reservados.
                        </p>
                        <p class="heart-text">
                            <span>Feito com</span>
                            <i class="fas fa-heart heart-icon"></i>
                            <span>para doces momentos</span>
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    `;

    // ===== INICIALIZAÇÃO DOS COMPONENTES =====
    
    // Aplicar header correto
    if (confeiteiraLogada) {
        headerContainer.innerHTML = headerConfeiteira;
    } else {
        headerContainer.innerHTML = usuarioLogado ? headerLogado : headerNaoLogado;
        
        // Atualizar contador da sacola para usuário logado
        if (usuarioLogado) {
            window.atualizarContadorSacola = function () {
                const sacola = JSON.parse(localStorage.getItem('Sacola')) || [];
                const totalItens = sacola.filter(item => item.idUsuario === usuarioLogado.id)
                    .reduce((acc, item) => acc + item.quantidade, 0);
                const contador = document.getElementById('cartCount');
                
                if (contador) {
                    if (totalItens > 0) {
                        contador.textContent = totalItens > 99 ? '99+' : totalItens;
                        contador.classList.add('visible');
                    } else {
                        contador.classList.remove('visible');
                    }
                }
            };

            // Atualizar contador inicialmente
            atualizarContadorSacola();
            
            // Ouvir mudanças no localStorage
            window.addEventListener('storage', (e) => {
                if (e.key === 'Sacola') {
                    atualizarContadorSacola();
                }
            });
        }
    }

    // Aplicar footer
    if (footerContainer) {
        footerContainer.innerHTML = footerTemplate;
    }

    // ===== FUNCIONALIDADES DO HEADER =====
    
    // Inicializar menu mobile
    function initMobileMenu() {
        const mobileMenuToggle = document.getElementById('mobileMenuToggle');
        const mobileMenu = document.getElementById('mobileMenu');
        
        if (mobileMenuToggle && mobileMenu) {
            mobileMenuToggle.addEventListener('click', () => {
                const isActive = mobileMenu.classList.contains('active');
                
                if (isActive) {
                    mobileMenu.classList.remove('active');
                    mobileMenuToggle.innerHTML = '<i class="fas fa-bars"></i>';
                } else {
                    mobileMenu.classList.add('active');
                    mobileMenuToggle.innerHTML = '<i class="fas fa-times"></i>';
                }
            });

            // Fechar menu ao clicar em um link
            mobileMenu.querySelectorAll('.mobile-nav-link').forEach(link => {
                link.addEventListener('click', () => {
                    mobileMenu.classList.remove('active');
                    mobileMenuToggle.innerHTML = '<i class="fas fa-bars"></i>';
                });
            });
        }
    }

    // Destacar link ativo
    function highlightActiveLink() {
        const currentPage = window.location.pathname.split('/').pop();
        
        // Destacar links do header
        document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
            const linkHref = link.getAttribute('href');
            if (linkHref && (linkHref === currentPage || linkHref.endsWith(currentPage))) {
                link.classList.add('active');
            }
        });

        // Destacar links do footer
        document.querySelectorAll('.footer-link').forEach(link => {
            const linkHref = link.getAttribute('href');
            if (linkHref && (linkHref === currentPage || linkHref.endsWith(currentPage))) {
                link.style.fontWeight = '700';
                link.style.color = '#78350f';
            }
        });
    }

    // Header hide/show no scroll
    function initScrollBehavior() {
        let lastScroll = 0;
        const header = document.querySelector('.melfy-header');
        
        if (!header) return;

        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;
            
            if (currentScroll <= 100 || currentScroll < lastScroll) {
                // Scroll para cima ou no topo
                header.style.transform = 'translateY(0)';
            } else {
                // Scroll para baixo
                header.style.transform = 'translateY(-100%)';
            }
            
            lastScroll = currentScroll;
        });
    }

    // ===== INICIALIZAR TUDO =====
    initMobileMenu();
    highlightActiveLink();
    initScrollBehavior();

    // Re-inicializar quando componentes forem atualizados (SPA)
    const observer = new MutationObserver(() => {
        initMobileMenu();
        highlightActiveLink();
    });

    if (headerContainer) {
        observer.observe(headerContainer, { childList: true, subtree: true });
    }

    // Exportar funções globais se necessário
    window.melfyComponents = {
        atualizarContadorSacola: window.atualizarContadorSacola,
        highlightActiveLink,
        initMobileMenu
    };
});

// ===== POLYFILLS PARA COMPATIBILIDADE =====
if (!Element.prototype.matches) {
    Element.prototype.matches = Element.prototype.msMatchesSelector || 
                                Element.prototype.webkitMatchesSelector;
}

if (!NodeList.prototype.forEach) {
    NodeList.prototype.forEach = Array.prototype.forEach;
}