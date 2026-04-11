import React, { useRef, useState, useCallback, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../../lib/utils';



interface CarouselProps {
    children: React.ReactNode;
    /**
     * Quando true, o carrossel só ativa no mobile (< lg).
     * No desktop os itens são dispostos em grade normal.
     * Quando false (padrão), é sempre carrossel.
     */
    mobileOnly?: boolean;
    /**
     * Colunas da grade no desktop quando mobileOnly=true.
     * Ex: 3 → "lg:grid-cols-3"
     */
    desktopCols?: 2 | 3 | 4 | 5;
    /** Gap entre os itens do grid desktop */
    desktopGap?: string;
    /** Largura fixa de cada slide no carrossel. Ex: "w-72", "w-80" */
    slideWidth?: string;
    /** Mostra botões de navegação prev/next */
    showArrows?: boolean;
    /** Mostra os dots de paginação */
    showDots?: boolean;
    /** Título da seção (opcional, renderizado acima com as setas) */
    title?: React.ReactNode;
    className?: string;
    trackClassName?: string;
}



const desktopColsMap: Record<number, string> = {
    2: 'lg:grid-cols-2',
    3: 'lg:grid-cols-3',
    4: 'lg:grid-cols-4',
    5: 'lg:grid-cols-5',
};



const Carousel: React.FC<CarouselProps> = ({
    children,
    mobileOnly = false,
    desktopCols = 3,
    desktopGap = 'lg:gap-10',
    slideWidth = 'w-[80vw] sm:w-[60vw] md:w-[42vw]',
    showArrows = true,
    showDots = false,
    title,
    className,
    trackClassName,
}) => {
    const trackRef = useRef<HTMLDivElement>(null);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(true);
    const [activeIndex, setActiveIndex] = useState(0);

    const items = React.Children.toArray(children);



    const updateScrollState = useCallback(() => {
        const el = trackRef.current;
        if (!el) return;
        setCanScrollLeft(el.scrollLeft > 4);
        setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
        // estimativa do dot ativo
        const slideW = el.scrollWidth / items.length;
        setActiveIndex(Math.round(el.scrollLeft / slideW));
    }, [items.length]);

    useEffect(() => {
        const el = trackRef.current;
        if (!el) return;
        updateScrollState();
        el.addEventListener('scroll', updateScrollState, { passive: true });
        return () => el.removeEventListener('scroll', updateScrollState);
    }, [updateScrollState]);



    const scroll = (dir: 'left' | 'right') => {
        const el = trackRef.current;
        if (!el) return;
        const slideW = el.querySelector('[data-slide]')?.clientWidth ?? 320;
        el.scrollBy({ left: dir === 'left' ? -(slideW + 24) : slideW + 24, behavior: 'smooth' });
    };



    const dragStart = useRef<number | null>(null);
    const dragScrollLeft = useRef(0);

    const onMouseDown = (e: React.MouseEvent) => {
        if (!trackRef.current) return;
        dragStart.current = e.pageX;
        dragScrollLeft.current = trackRef.current.scrollLeft;
        trackRef.current.style.cursor = 'grabbing';
    };

    const onMouseMove = (e: React.MouseEvent) => {
        if (dragStart.current === null || !trackRef.current) return;
        const dx = e.pageX - dragStart.current;
        trackRef.current.scrollLeft = dragScrollLeft.current - dx;
    };

    const stopDrag = () => {
        dragStart.current = null;
        if (trackRef.current) trackRef.current.style.cursor = 'grab';
    };



    const ArrowBtn = ({ dir }: { dir: 'left' | 'right' }) => {
        const disabled = dir === 'left' ? !canScrollLeft : !canScrollRight;
        return (
            <button
                onClick={() => scroll(dir)}
                disabled={disabled}
                aria-label={dir === 'left' ? 'Anterior' : 'Próximo'}
                className={cn(
                    'w-11 h-11 rounded-2xl flex items-center justify-center transition-all duration-200 shrink-0',
                    'bg-white text-cosy-brown-800 shadow-sm',
                    'hover:bg-mellow-yellow-400 active:scale-90',
                    disabled && 'opacity-30 pointer-events-none'
                )}
            >
                {dir === 'left' ? <ChevronLeft className="w-6 h-6" /> : <ChevronRight className="w-6 h-6" />}
            </button>
        );
    };



    if (mobileOnly) {
        return (
            <div className={className}>
                {/* Title (desktop: com setas apenas quando há overflow) */}
                {title && (
                    <div className="flex items-end justify-between mb-8 gap-4">
                        <div className="flex-1">{title}</div>
                        {showArrows && (
                            <div className="hidden lg:flex gap-3">
                                <ArrowBtn dir="left" />
                                <ArrowBtn dir="right" />
                            </div>
                        )}
                        {/* Mobile arrows */}
                        {showArrows && (
                            <div className="flex lg:hidden gap-2">
                                <ArrowBtn dir="left" />
                                <ArrowBtn dir="right" />
                            </div>
                        )}
                    </div>
                )}

                {/* Mobile: carrossel */}
                <div
                    ref={trackRef}
                    className={cn(
                        'flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory',
                        'scrollbar-hide cursor-grab select-none',
                        'lg:hidden',
                        trackClassName
                    )}
                    onMouseDown={onMouseDown}
                    onMouseMove={onMouseMove}
                    onMouseUp={stopDrag}
                    onMouseLeave={stopDrag}
                >
                    {items.map((child, i) => (
                        <div
                            key={i}
                            data-slide=""
                            className={cn('snap-start shrink-0', slideWidth)}
                        >
                            {child}
                        </div>
                    ))}
                </div>

                {/* Desktop: grid normal */}
                <div className={cn(
                    'hidden lg:grid gap-10',
                    desktopColsMap[desktopCols],
                    desktopGap
                )}>
                    {items}
                </div>

                {/* Dots (mobile only) */}
                {showDots && items.length > 1 && (
                    <div className="flex justify-center gap-1.5 mt-4 lg:hidden">
                        {items.map((_, i) => (
                            <span
                                key={i}
                                className={cn(
                                    'rounded-full transition-all duration-300',
                                    i === activeIndex
                                        ? 'w-5 h-1.5 bg-cosy-brown-600'
                                        : 'w-1.5 h-1.5 bg-cosy-brown-200'
                                )}
                            />
                        ))}
                    </div>
                )}
            </div>
        );
    }



    return (
        <div className={className}>
            {title && (
                <div className="flex items-end justify-between mb-8 gap-4">
                    <div className="flex-1">{title}</div>
                    {showArrows && (
                        <div className="flex gap-3">
                            <ArrowBtn dir="left" />
                            <ArrowBtn dir="right" />
                        </div>
                    )}
                </div>
            )}

            <div
                ref={trackRef}
                className={cn(
                    'flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory',
                    'scrollbar-hide cursor-grab select-none',
                    trackClassName
                )}
                onMouseDown={onMouseDown}
                onMouseMove={onMouseMove}
                onMouseUp={stopDrag}
                onMouseLeave={stopDrag}
            >
                {items.map((child, i) => (
                    <div
                        key={i}
                        data-slide=""
                        className={cn('snap-start shrink-0', slideWidth)}
                    >
                        {child}
                    </div>
                ))}
            </div>

            {showDots && items.length > 1 && (
                <div className="flex justify-center gap-1.5 mt-4">
                    {items.map((_, i) => (
                        <span
                            key={i}
                            className={cn(
                                'rounded-full transition-all duration-300',
                                i === activeIndex
                                    ? 'w-5 h-1.5 bg-cosy-brown-600'
                                    : 'w-1.5 h-1.5 bg-cosy-brown-200'
                            )}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default Carousel;
