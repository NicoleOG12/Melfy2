import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import CategoryHexagon from './CategoryHexagon';

export interface DoceQueridinho {
  nome: string;
  img: string;
  style?: React.CSSProperties;
}

export interface DocesQueridinhosProps {
    title: React.ReactNode;
    doces: DoceQueridinho[];
}

const DocesQueridinhos: React.FC<DocesQueridinhosProps> = ({ title, doces }) => {
    const scrollHorizontal = (id: string, distance: number) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollBy({ left: distance, behavior: 'smooth' });
        }
    };

    return (
        <section className="relative overflow-hidden pt-48 pb-20 bg-[#FFF9E6]">
            <img src="/assets/img/Home/chocolate-wave-2.svg" alt="chocolate wave" className="absolute top-0 left-0 w-full pointer-events-none" />

            <div className="container mx-auto px-5 relative z-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
                    <div className="text-cosy-brown-900">
                        <span className="text-cosy-brown-600 font-black uppercase tracking-[0.3em] text-[10px] block mb-4">Descubra seu favorito</span>
                        <h2 className="text-4xl md:text-6xl font-black font-delius leading-tight">
                            {title}
                        </h2>
                    </div>
                    <div className="flex gap-4">
                        <button
                            onClick={() => scrollHorizontal('home-category-scroll', -300)}
                            className="w-14 h-14 bg-white flex items-center justify-center rounded-2xl text-cosy-brown-800 hover:bg-mellow-yellow-400 transition-all shadow-sm active:scale-90"
                        >
                            <ChevronLeft className="w-8 h-8" />
                        </button>
                        <button
                            onClick={() => scrollHorizontal('home-category-scroll', 300)}
                            className="w-14 h-14 bg-white flex items-center justify-center rounded-2xl text-cosy-brown-800 hover:bg-mellow-yellow-400 transition-all shadow-sm active:scale-90"
                        >
                            <ChevronRight className="w-8 h-8" />
                        </button>
                    </div>
                </div>

                <div
                    id="home-category-scroll"
                    className="flex gap-14 overflow-x-auto pb-8 scrollbar-hide snap-x cursor-grab active:cursor-grabbing"
                >
                    {doces.map((doce, i) => (
                        <Link key={i} to={`/doces?category=${encodeURIComponent(doce.nome)}`} className="snap-start shrink-0">
                            <CategoryHexagon
                                nome={doce.nome}
                                icone={`/assets/img/Categorias/${doce.img}`}
                                style={doce.style}
                            />
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default DocesQueridinhos;
