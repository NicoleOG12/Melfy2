import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import { cn } from '../../lib/utils';

interface BreadcrumbItem {
    label: string;
    path?: string;
}

interface BreadcrumbsProps {
    items: BreadcrumbItem[];
    className?: string;
}

const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items, className }) => {
    return (
        <nav
            aria-label="Breadcrumb"
            className={cn(
                "sticky top-[64px] md:top-[80px] z-[40] w-full bg-[#fef3c7]/80 border-b border-[#fef3c7] backdrop-blur-md py-3",
                className
            )}
        >
            <div className="container mx-auto px-5 flex items-center gap-2 text-sm font-medium">
                <Link
                    to="/"
                    className="text-[#92400e]/60 hover:text-[#4A2014] transition-colors flex items-center gap-1 group"
                >
                    <Home className="w-4 h-4 group-hover:scale-110 transition-transform" />
                    <span className="sr-only">Início</span>
                </Link>

                {items.map((item, index) => (
                    <div key={index} className="flex items-center gap-2">
                        <ChevronRight className="w-4 h-4 text-[#92400e]/30 shrink-0" />
                        {item.path ? (
                            <Link
                                to={item.path}
                                className="text-[#92400e]/60 hover:text-[#4A2014] transition-colors whitespace-nowrap"
                            >
                                {item.label}
                            </Link>
                        ) : (
                            <span className="text-[#4A2014] font-bold truncate max-w-[200px]" aria-current="page">
                                {item.label}
                            </span>
                        )}
                    </div>
                ))}
            </div>
        </nav>
    );
};

export default Breadcrumbs;
