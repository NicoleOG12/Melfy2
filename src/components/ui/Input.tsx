import React, { forwardRef } from 'react';
import { cn } from '../../lib/utils';
import Spinner from './Spinner';

// ─── Shared base styles ───────────────────────────────────────────────────────

const inputBase =
    'w-full px-4 py-3 rounded-xl text-sm bg-white border-2 ' +
    'transition-all duration-200 placeholder:text-cosy-brown-300 ' +
    'focus:outline-none text-cosy-brown-700 font-medium';

const inputNormal =
    'border-mellow-yellow-200 focus:border-sweet-pink focus:ring-2 focus:ring-sweet-pink/10';

const inputError =
    'border-red-300 focus:border-red-400 focus:ring-2 focus:ring-red-100';

const inputReadOnly =
    'bg-mellow-yellow-50 cursor-default';

// ─── Label ────────────────────────────────────────────────────────────────────

const Label: React.FC<{ htmlFor?: string; children: React.ReactNode; className?: string }> = ({
    htmlFor,
    children,
    className,
}) => (
    <label
        htmlFor={htmlFor}
        className={cn(
            'block text-cosy-brown-600 text-xs font-bold mb-1 tracking-wide uppercase',
            className
        )}
    >
        {children}
    </label>
);

// ─── Error message ────────────────────────────────────────────────────────────

const ErrorMessage: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <p className="text-red-400 text-xs mt-1">{children}</p>
);

// ─── Input ────────────────────────────────────────────────────────────────────

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    hint?: React.ReactNode;
    /** Slot renderizado à direita dentro do input (toggle senha, ícone, etc.) */
    rightSlot?: React.ReactNode;
    /** Se true, mostra spinner de loading no slot direito (sobrescreve rightSlot) */
    loading?: boolean;
    /** Forçar estado de erro */
    hasError?: boolean;
    wrapperClassName?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
    (
        {
            label,
            error,
            rightSlot,
            loading = false,
            hasError,
            hint,
            readOnly,
            id,
            className,
            wrapperClassName,
            ...rest
        },
        ref
    ) => {
        const isErrored = hasError || !!error;

        return (
            <div className={cn('w-full', wrapperClassName)}>
                {label && <Label htmlFor={id}>{label}</Label>}
                <div className="relative">
                    <input
                        ref={ref}
                        id={id}
                        readOnly={readOnly}
                        className={cn(
                            inputBase,
                            isErrored ? inputError : inputNormal,
                            readOnly && inputReadOnly,
                            (rightSlot || loading) && 'pr-12',
                            className
                        )}
                        {...rest}
                    />
                    {/* Right slot */}
                    {(loading || rightSlot) && (
                        <div className="absolute right-3 top-1/2 -translate-y-1/2">
                            {loading ? <Spinner size="sm" color="pink" /> : rightSlot}
                        </div>
                    )}
                </div>
                {error ? (
                    <ErrorMessage>{error}</ErrorMessage>
                ) : (
                    hint && <p className="text-cosy-brown-400 text-[10px] mt-1 ml-1 font-medium italic">{hint}</p>
                )}
            </div>
        );
    }
);
Input.displayName = 'Input';

// ─── Select ───────────────────────────────────────────────────────────────────

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
    label?: string;
    error?: string;
    wrapperClassName?: string;
    children: React.ReactNode;
}

const Select = forwardRef<HTMLSelectElement, SelectProps>(
    ({ label, error, id, className, wrapperClassName, children, ...rest }, ref) => {
        const isErrored = !!error;
        return (
            <div className={cn('w-full', wrapperClassName)}>
                {label && <Label htmlFor={id}>{label}</Label>}
                <select
                    ref={ref}
                    id={id}
                    className={cn(
                        inputBase,
                        'cursor-pointer appearance-none',
                        isErrored ? inputError : inputNormal,
                        className
                    )}
                    {...rest}
                >
                    {children}
                </select>
                {error && <ErrorMessage>{error}</ErrorMessage>}
            </div>
        );
    }
);
Select.displayName = 'Select';

// ─── Textarea ─────────────────────────────────────────────────────────────────

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    label?: string;
    error?: string;
    wrapperClassName?: string;
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
    ({ label, error, id, className, wrapperClassName, ...rest }, ref) => {
        const isErrored = !!error;
        return (
            <div className={cn('w-full', wrapperClassName)}>
                {label && <Label htmlFor={id}>{label}</Label>}
                <textarea
                    ref={ref}
                    id={id}
                    className={cn(
                        inputBase,
                        'resize-none',
                        isErrored ? inputError : inputNormal,
                        className
                    )}
                    {...rest}
                />
                {error && <ErrorMessage>{error}</ErrorMessage>}
            </div>
        );
    }
);
Textarea.displayName = 'Textarea';

export { Input, Select, Textarea, Label, ErrorMessage };
export default Input;
