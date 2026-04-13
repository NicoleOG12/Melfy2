import React from 'react';

const MiniFooter: React.FC = () => {
    return (
        <footer className="py-4 border-t border-[#ebd9c1]/30 bg-mellow-yellow-50 backdrop-blur-sm">
            <div className="max-w-[1200px] mx-auto px-5 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4">
                <img src="/assets/img/Logo/logo-melfy-dark.svg" alt="Melfy" className="h-5 w-auto opacity-40 grayscale" />
                <span className="hidden sm:block text-[#ebd9c1]">•</span>
                <p className="text-[10px] text-[#BA8540] font-bold uppercase tracking-[0.2em] text-center">
                    © {new Date().getFullYear()} Melfy Tecnologia LTDA. Todos os direitos reservados.
                </p>
            </div>
        </footer>
    );
};

export default MiniFooter;
