import React from 'react';
import { cn } from '../../lib/utils';

// ─── Types ────────────────────────────────────────────────────────────────────

type ButtonVariant =
    | 'primary'   // cosy-brown → hover sweet-pink  (ex: add to cart)
    | 'secondary' // mellow-yellow-100 (ex: voltar)
    | 'pink'      // sweet-pink → hover pink-400      (ex: próximo, entrar)
    | 'dark'      // cosy-brown-800 → hover sweet-pink (ex: arrow button)
    | 'ghost'     // sem fundo, só texto
    | 'outline'   // borda cosy-brown, sem fundo
    | 'danger';   // red

type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant;
    size?: ButtonSize;
    /** Deixa o botão totalmente arredondado (pill shape) */
    pill?: boolean;
    /** Botão apenas com ícone quadrado/arredondado */
    icon?: boolean;
    /** Mostra spinner de loading e desabilita o botão */
    loading?: boolean;
    children?: React.ReactNode;
}

// ─── Variant styles ───────────────────────────────────────────────────────────

const variantClasses: Record<ButtonVariant, string> = {
    primary:
        'bg-[#6B3F2A] text-white shadow-lg ' +
        'hover:bg-[#FFB6C1] hover:shadow-[#FFB6C1]/30 ' +
        'active:scale-90',
    secondary:
        'bg-[#FFF3E0] text-[#6B3F2A] ' +
        'hover:bg-[#FFE0B2] ' +
        'active:scale-95',
    pink:
        'bg-[#FFB6C1] text-white shadow-md shadow-[#FFB6C1]/30 ' +
        'hover:bg-[#FF8A9A] hover:-translate-y-0.5 ' +
        'active:scale-95',
    dark:
        'bg-[#4A2014] text-white shadow-lg ' +
        'hover:bg-[#FFB6C1] hover:rotate-6 ' +
        'active:scale-90',
    ghost:
        'bg-transparent text-[#FFB6C1] ' +
        'hover:underline ' +
        'active:opacity-70',
    outline:
        'bg-transparent border-2 border-[#C9A06A] text-[#6B3F2A] ' +
        'hover:border-[#6B3F2A] hover:bg-[#FFF9F1] ' +
        'active:scale-95',
    danger:
        'bg-red-500 text-white shadow-md shadow-red-200 ' +
        'hover:bg-red-600 ' +
        'active:scale-95',
};

const sizeClasses: Record<ButtonSize, string> = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
};

const iconSizeClasses: Record<ButtonSize, string> = {
    sm: 'w-8 h-8',
    md: 'w-11 h-11',
    lg: 'w-14 h-14',
};

// ─── Spinner ── (local, leve) ─────────────────────────────────────────────────

const InlineSpinner = ({ className }: { className?: string }) => (
    <span
        className={cn(
            'inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin',
            className
        )}
        aria-hidden
    />
);

// ─── Component ────────────────────────────────────────────────────────────────

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    (
        {
            variant = 'primary',
            size = 'md',
            pill = false,
            icon = false,
            loading = false,
            disabled,
            className,
            children,
            ...rest
        },
        ref
    ) => {
        const isDisabled = disabled || loading;

        return (
            <button
                ref={ref}
                disabled={isDisabled}
                className={cn(
                    // base
                    'inline-flex items-center justify-center gap-2',
                    'font-bold transition-all duration-200 cursor-pointer',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB6C1]/50',
                    'select-none',
                    // shape
                    icon
                        ? cn(iconSizeClasses[size], pill ? 'rounded-full' : 'rounded-2xl')
                        : cn(sizeClasses[size], pill ? 'rounded-full' : 'rounded-xl'),
                    // variant
                    variantClasses[variant],
                    // disabled / loading
                    isDisabled && 'opacity-60 cursor-not-allowed pointer-events-none',
                    className
                )}
                {...rest}
            >
                {loading ? (
                    <>
                        <InlineSpinner />
                        {!icon && <span>Aguarde...</span>}
                    </>
                ) : (
                    children
                )}
            </button>
        );
    }
);

Button.displayName = 'Button';

export default Button;
