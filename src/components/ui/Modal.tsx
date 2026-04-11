import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X, AlertTriangle, Info, CheckCircle } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useModal } from '../../context/ModalContext';
import Button from './Button';

// ─── Types ─────────────────────────────────────────────────────────────────

export interface ModalProps {
    /** Whether the modal is visible */
    open: boolean;
    /** Called when backdrop or X is clicked */
    onClose: () => void;
    /** Modal title */
    title?: React.ReactNode;
    /** Modal content */
    children?: React.ReactNode;
    /** Width constraint — default 'md' */
    size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
    /** Remove default padding for fully custom layouts */
    noPadding?: boolean;
    /** Hide the X close button */
    noClose?: boolean;
    /** Extra className on the dialog panel */
    className?: string;
}

export interface ConfirmModalProps {
    open: boolean;
    onClose: () => void;
    onConfirm: () => void;
    title: string;
    message?: React.ReactNode;
    confirmLabel?: string;
    cancelLabel?: string;
    variant?: 'danger' | 'warning' | 'info' | 'success';
    loading?: boolean;
}

// ─── Size map ──────────────────────────────────────────────────────────────

const SIZE: Record<NonNullable<ModalProps['size']>, string> = {
    sm: 'max-w-sm',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
    full: 'max-w-[95vw]',
};

// ─── Base Modal ────────────────────────────────────────────────────────────

export const Modal: React.FC<ModalProps> = ({
    open,
    onClose,
    title,
    children,
    size = 'md',
    noPadding = false,
    noClose = false,
    className,
}) => {
    const { pushModal, popModal } = useModal();
    const mounted = useRef(false);

    // Register/unregister with global context so Header knows to blur
    useEffect(() => {
        if (open && !mounted.current) {
            pushModal();
            mounted.current = true;
        } else if (!open && mounted.current) {
            popModal();
            mounted.current = false;
        }
        return () => {
            if (mounted.current) {
                popModal();
                mounted.current = false;
            }
        };
    }, [open]);

    // Body scroll lock
    useEffect(() => {
        if (open) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => { document.body.style.overflow = ''; };
    }, [open]);

    // Close on Escape
    useEffect(() => {
        const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
        if (open) window.addEventListener('keydown', handler);
        return () => window.removeEventListener('keydown', handler);
    }, [open, onClose]);

    if (!open) return null;

    return createPortal(
        <div
            className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
        >
            {/* Backdrop — covers header too */}
            <div
                className="absolute inset-0 bg-cosy-brown-900/50 backdrop-blur-md transition-opacity duration-300"
                onClick={onClose}
                aria-hidden="true"
            />

            {/* Panel */}
            <div
                className={cn(
                    'relative w-full bg-white rounded-[2.5rem] shadow-2xl',
                    'animate-in fade-in zoom-in-95 duration-200',
                    'max-h-[90vh] flex flex-col overflow-hidden',
                    SIZE[size],
                    className,
                )}
            >
                {/* Header row */}
                {(title || !noClose) && (
                    <div className="flex items-center justify-between px-8 pt-7 pb-4 shrink-0">
                        {title && (
                            <h2 className="text-xl font-black text-cosy-brown-700 font-delius leading-tight">
                                {title}
                            </h2>
                        )}
                        {!noClose && (
                            <button
                                onClick={onClose}
                                className="ml-auto p-2 rounded-full hover:bg-mellow-yellow-50 text-cosy-brown-400 hover:text-cosy-brown-700 transition-colors"
                                aria-label="Fechar"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        )}
                    </div>
                )}

                {/* Scrollable body */}
                <div className={cn('overflow-y-auto flex-1', !noPadding && 'px-8 pb-8')}>
                    {children}
                </div>
            </div>
        </div>,
        document.body,
    );
};

// ─── Confirm Modal ─────────────────────────────────────────────────────────

const CONFIRM_ICONS = {
    danger: <AlertTriangle className="w-8 h-8 text-red-500" />,
    warning: <AlertTriangle className="w-8 h-8 text-yellow-500" />,
    info: <Info className="w-8 h-8 text-blue-500" />,
    success: <CheckCircle className="w-8 h-8 text-green-500" />,
};

const CONFIRM_BTN: Record<string, React.ComponentProps<typeof Button>['variant']> = {
    danger: 'pink',
    warning: 'pink',
    info: 'primary',
    success: 'primary',
};

export const ConfirmModal: React.FC<ConfirmModalProps> = ({
    open,
    onClose,
    onConfirm,
    title,
    message,
    confirmLabel = 'Confirmar',
    cancelLabel = 'Cancelar',
    variant = 'danger',
    loading = false,
}) => (
    <Modal open={open} onClose={onClose} size="sm" title={undefined}>
        <div className="flex flex-col items-center text-center gap-4 py-4">
            <div className="w-16 h-16 rounded-full bg-mellow-yellow-50 flex items-center justify-center">
                {CONFIRM_ICONS[variant]}
            </div>
            <div>
                <h2 className="text-lg font-black text-cosy-brown-700 font-delius mb-1">{title}</h2>
                {message && <p className="text-sm text-cosy-brown-400">{message}</p>}
            </div>
            <div className="flex gap-3 w-full mt-2">
                <Button variant="secondary" className="flex-1" onClick={onClose}>{cancelLabel}</Button>
                <Button variant={CONFIRM_BTN[variant]} className="flex-1" onClick={onConfirm} loading={loading}>
                    {confirmLabel}
                </Button>
            </div>
        </div>
    </Modal>
);

export default Modal;
