import React from 'react';

interface CategoryHexagonProps {
    nome: string;
    icone: string;
    onClick?: () => void;
    isActive?: boolean;
    style?: React.CSSProperties;
}

const CategoryHexagon: React.FC<CategoryHexagonProps> = ({ nome, icone, onClick, isActive, style }) => {
    // True hexagon clip path (flat top)
    const hexagonClip = "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)";

    return (
        <div
            className="flex flex-col items-center gap-4 cursor-pointer group select-none relative"
            onClick={onClick}
        >
            <div className={`relative w-24 h-24 transition-all duration-500 ease-out transform ${isActive ? 'scale-110' : 'group-hover:scale-105 group-hover:-translate-y-1 group-hover:rotate-[5deg]'}`}>
                {/* Hexagon Outer (Shadow/Border) */}
                <div
                    className={`absolute inset-0 bg-mellow-yellow-400 transition-all duration-500 active:scale-95 group-hover:bg-sweet-pink/30 ${isActive ? 'bg-sweet-pink shadow-[0_0_20px_rgba(255,107,157,0.4)]' : ''}`}
                    style={{ clipPath: hexagonClip }}
                >
                    {/* Hexagon Inner */}
                    <div
                        className="absolute inset-[3px] bg-white flex items-center justify-center overflow-hidden transition-all duration-500 group-hover:bg-mellow-yellow-50"
                        style={{ clipPath: hexagonClip }}
                    >
                        <img
                            src={icone}
                            alt={nome}
                            style={style}
                            className={`w-12 h-12 object-contain z-20 transition-all duration-500 ${isActive ? 'scale-110 drop-shadow-sm' : 'grayscale group-hover:grayscale-0 opacity-70 group-hover:opacity-100 group-hover:rotate-6'}`}
                        />
                    </div>
                </div>
            </div>
            <p className={`text-[13px] text-center uppercase tracking-[0.15em] transition-all duration-300 ${isActive ? 'text-cosy-brown-800 font-black' : 'text-cosy-brown-400 font-black group-hover:text-sweet-pink'}`}>
                {nome}
            </p>
            {isActive && (
                <div className="absolute -bottom-2 w-1.5 h-1.5 bg-sweet-pink rounded-full shadow-[0_0_8px_rgba(255,107,157,1)] animate-pulse" />
            )}
        </div>
    );
};

export default CategoryHexagon;
