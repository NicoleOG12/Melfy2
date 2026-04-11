import React, { createContext, useContext, useState, useCallback } from 'react';
import type { ReactNode } from 'react';

interface ModalContextType {
    modalCount: number;
    pushModal: () => void;
    popModal: () => void;
}

const ModalContext = createContext<ModalContextType>({
    modalCount: 0,
    pushModal: () => { },
    popModal: () => { },
});

export const ModalProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [modalCount, setModalCount] = useState(0);
    const pushModal = useCallback(() => setModalCount(n => n + 1), []);
    const popModal = useCallback(() => setModalCount(n => Math.max(0, n - 1)), []);
    return (
        <ModalContext.Provider value={{ modalCount, pushModal, popModal }}>
            {children}
        </ModalContext.Provider>
    );
};

export const useModal = () => useContext(ModalContext);
