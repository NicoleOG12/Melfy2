import React from 'react';
import { cn } from '../../lib/utils';

// ─── Types ────────────────────────────────────────────────────────────────────

type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

interface AvatarProps {
    src?: string;
    alt?: string;
    /** Nome usado para gerar o fallback via ui-avatars.com quando não há src */
    name?: string;
    size?: AvatarSize;
    /** Mostra o indicador de online (ponto verde) */
    online?: boolean;
    /** Classe extra para o wrapper */
    className?: string;
    /** Classe extra para a imagem */
    imgClassName?: string;
}

// ─── Sizes ────────────────────────────────────────────────────────────────────

const sizeClasses: Record<AvatarSize, string> = {
    xs: 'w-6 h-6',
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-14 h-14',
    xl: 'w-20 h-20',
};

const dotSizeClasses: Record<AvatarSize, string> = {
    xs: 'w-2 h-2 border',
    sm: 'w-2.5 h-2.5 border',
    md: 'w-3 h-3 border-2',
    lg: 'w-3.5 h-3.5 border-2',
    xl: 'w-4 h-4 border-2',
};

// ─── Component ────────────────────────────────────────────────────────────────

const Avatar: React.FC<AvatarProps> = ({
    src,
    alt,
    name = 'Melfy',
    size = 'md',
    online = false,
    className,
    imgClassName,
}) => {
    const fallback = `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=FFD166&color=4A2014`;

    return (
        <div className={cn('relative shrink-0 inline-flex', className)}>
            <img
                src={src || fallback}
                alt={alt || name}
                className={cn(
                    'rounded-full object-cover border-2 border-white shadow-sm',
                    sizeClasses[size],
                    imgClassName
                )}
                loading="lazy"
            />
            {online && (
                <span
                    className={cn(
                        'absolute -bottom-0.5 -right-0.5 rounded-full bg-green-500 border-white shadow-sm',
                        dotSizeClasses[size]
                    )}
                    aria-label="Online"
                />
            )}
        </div>
    );
};

export default Avatar;
