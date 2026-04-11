import React from 'react';
import { cn } from '../../lib/utils';

// ─── Types ────────────────────────────────────────────────────────────────────

type BadgeVariant = 'category' | 'status' | 'rating' | 'default' | 'pink' | 'yellow' | 'green';

interface BadgeProps {
    variant?: BadgeVariant;
    /** Texto do badge */
    label: string;
    /** Para variant="status": cor do dot. Default: green */
    dotColor?: 'green' | 'yellow' | 'pink' | 'blue';
    /** Para variant="status": se o dot deve piscar */
    pulse?: boolean;
    /** Leading slot: ícone/elemento antes do texto */
    icon?: React.ReactNode;
    className?: string;
}

// ─── Base + Variants ──────────────────────────────────────────────────────────

const variantClasses: Record<BadgeVariant, string> = {
    default:
        'bg-white/95 backdrop-blur-sm text-cosy-brown-700 shadow-sm',
    category:
        'bg-white/95 backdrop-blur-sm text-cosy-brown-700 shadow-sm ' +
        'uppercase tracking-widest',
    status:
        'bg-white/95 backdrop-blur-sm text-cosy-brown-700 shadow-lg',
    rating:
        'bg-white/90 backdrop-blur-sm text-cosy-brown-600',
    pink:
        'bg-sweet-pink text-white',
    yellow:
        'bg-mellow-yellow-400 text-cosy-brown-800',
    green:
        'bg-green-100 text-green-700',
};

const dotColorClasses = {
    green: 'bg-green-500',
    yellow: 'bg-mellow-yellow-500',
    pink: 'bg-sweet-pink',
    blue: 'bg-blue-500',
};

// ─── Component ────────────────────────────────────────────────────────────────

const Badge: React.FC<BadgeProps> = ({
    variant = 'default',
    label,
    dotColor = 'green',
    pulse = false,
    icon,
    className,
}) => {
    return (
        <span
            className={cn(
                'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black',
                variantClasses[variant],
                className
            )}
        >
            {/* Status dot */}
            {variant === 'status' && (
                <span
                    className={cn(
                        'w-2 h-2 rounded-full shrink-0',
                        dotColorClasses[dotColor],
                        pulse && 'animate-pulse'
                    )}
                />
            )}

            {/* Category pulsing dot */}
            {variant === 'category' && (
                <span className="w-1.5 h-1.5 rounded-full bg-mellow-yellow-500 animate-pulse shrink-0" />
            )}

            {/* Custom icon */}
            {icon && variant !== 'status' && variant !== 'category' && (
                <span className="shrink-0">{icon}</span>
            )}

            {label}
        </span>
    );
};

export default Badge;
