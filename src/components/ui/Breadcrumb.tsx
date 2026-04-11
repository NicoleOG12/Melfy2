import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import { cn } from '../../lib/utils';

// ─── Types ─────────────────────────────────────────────────────────────────

export interface BreadcrumbItem {
    label: string;
    href?: string;
}

interface BreadcrumbProps {
    items: BreadcrumbItem[];
    className?: string;
}

// ─── Component ─────────────────────────────────────────────────────────────

const Breadcrumb: React.FC<BreadcrumbProps> = ({ items, className }) => {
    return (
        <nav
            aria-label="Breadcrumb"
            className={cn('flex items-center gap-1.5 text-sm', className)}
        >
            {/* Home icon */}
            <Link
                to="/"
                className="flex items-center text-cosy-brown-400 hover:text-cosy-brown-700 transition-colors duration-200"
                aria-label="Início"
            >
                <Home className="w-3.5 h-3.5" />
            </Link>

            {items.map((item, i) => {
                const isLast = i === items.length - 1;
                return (
                    <React.Fragment key={i}>
                        <ChevronRight className="w-3.5 h-3.5 text-cosy-brown-300 shrink-0" aria-hidden="true" />
                        {isLast || !item.href ? (
                            <span
                                className={cn(
                                    'font-bold truncate max-w-[200px]',
                                    isLast
                                        ? 'text-cosy-brown-700'
                                        : 'text-cosy-brown-400 hover:text-cosy-brown-700 transition-colors duration-200',
                                )}
                                aria-current={isLast ? 'page' : undefined}
                            >
                                {item.label}
                            </span>
                        ) : (
                            <Link
                                to={item.href}
                                className="font-bold text-cosy-brown-400 hover:text-cosy-brown-700 transition-colors duration-200 truncate max-w-[200px]"
                            >
                                {item.label}
                            </Link>
                        )}
                    </React.Fragment>
                );
            })}
        </nav>
    );
};

export default Breadcrumb;
