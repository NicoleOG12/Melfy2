import React from 'react';
import { cn } from '../../lib/utils';

type SpinnerSize = 'sm' | 'md' | 'lg' | 'xl';
type SpinnerColor = 'pink' | 'yellow' | 'brown' | 'white';

interface SpinnerProps {
    size?: SpinnerSize;
    color?: SpinnerColor;
    className?: string;
}

const sizeClasses: Record<SpinnerSize, string> = {
    sm: 'w-4 h-4 border-2',
    md: 'w-6 h-6 border-2',
    lg: 'w-10 h-10 border-3',
    xl: 'w-14 h-14 border-4',
};

const colorClasses: Record<SpinnerColor, string> = {
    pink: 'border-sweet-pink border-t-transparent',
    yellow: 'border-mellow-yellow-500 border-t-transparent',
    brown: 'border-cosy-brown-500 border-t-transparent',
    white: 'border-white border-t-transparent',
};

const Spinner: React.FC<SpinnerProps> = ({
    size = 'md',
    color = 'pink',
    className,
}) => {
    return (
        <div
            className={cn(
                'rounded-full animate-spin',
                sizeClasses[size],
                colorClasses[color],
                className
            )}
            role="status"
            aria-label="Carregando..."
        />
    );
};

export default Spinner;
