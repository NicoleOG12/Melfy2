import React from 'react';
import { cn } from '../../lib/utils';

// ─── Types ────────────────────────────────────────────────────────────────────

type CardVariant =
    | 'default'   // bg-white, rounded-2.5rem, soft shadow, hover lift
    | 'flat'      // sem shadow, borda mais evidente
    | 'glass'     // bg-white/95 backdrop-blur (overlays, tooltips)
    | 'info';     // painel interno pequeno (ex: localização no BakerCard)

interface CardProps {
    variant?: CardVariant;
    /** Se true, aplica o efeito hover lift (-translate-y-2 + shadow elevada) */
    hoverable?: boolean;
    className?: string;
    children: React.ReactNode;
    onClick?: React.MouseEventHandler<HTMLDivElement>;
    /** Acessibilidade: aria-label */
    'aria-label'?: string;
}

// ─── Variant styles ───────────────────────────────────────────────────────────

const variantClasses: Record<CardVariant, string> = {
    default:
        'bg-white rounded-[2.5rem] ' +
        'shadow-[0_10px_30px_-15px_rgba(74,32,20,0.1)] ' +
        'border border-cosy-brown-100/50',
    flat:
        'bg-white rounded-[2.5rem] ' +
        'border border-cosy-brown-100',
    glass:
        'bg-white/95 backdrop-blur-sm rounded-2xl ' +
        'shadow-xl',
    info:
        'bg-white rounded-2xl ' +
        'border border-cosy-brown-50 shadow-sm ' +
        'transition-all',
};

const hoverClasses =
    'hover:shadow-[0_20px_40px_-15px_rgba(74,32,20,0.15)] ' +
    'hover:-translate-y-2 ' +
    'transition-all duration-500';

// ─── Component ────────────────────────────────────────────────────────────────

const Card: React.FC<CardProps> = ({
    variant = 'default',
    hoverable = false,
    className,
    children,
    onClick,
    'aria-label': ariaLabel,
}) => (
    <div
        onClick={onClick}
        aria-label={ariaLabel}
        className={cn(
            'overflow-hidden',
            variantClasses[variant],
            hoverable && hoverClasses,
            onClick && 'cursor-pointer',
            className
        )}
    >
        {children}
    </div>
);

export default Card;
