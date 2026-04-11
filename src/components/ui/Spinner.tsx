import React from 'react';
import { cn } from '../../lib/utils';

type SpinnerSize = 'xs' | 'sm' | 'md' | 'lg';
type SpinnerColor = 'pink' | 'brown' | 'white' | 'yellow';

interface SpinnerProps {
    size?: SpinnerSize;
    color?: SpinnerColor;
    className?: string;
}

const sizeClasses: Record<SpinnerSize, string> = {
    xs: 'w-3 h-3 border-[1.5px]',
    sm: 'w-4 h-4 border-2',
    md: 'w-6 h-6 border-2',
    lg: 'w-8 h-8 border-[3px]',
};

const colorClasses: Record<SpinnerColor, string> = {
    pink: 'border-sweet-pink border-t-transparent',
    brown: 'border-cosy-brown-500 border-t-transparent',
    white: 'border-white border-t-transparent',
    yellow: 'border-mellow-yellow-500 border-t-transparent',
};

const Spinner: React.FC<SpinnerProps> = ({
    size = 'md',
    color = 'pink',
    className,
}) => (
    <span
        role="status"
        aria-label="Carregando..."
        className={cn(
            'inline-block rounded-full animate-spin',
            sizeClasses[size],
            colorClasses[color],
            className
        )}
    />
);

export default Spinner;
