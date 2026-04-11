import React, { createContext, useContext, useState, useCallback } from 'react';
import type { ReactNode } from 'react';



interface AuthUser {
    nome?: string;
    email?: string;
    pfp?: string;
    role?: 'cliente' | 'confeiteira' | 'entregador';
    [key: string]: unknown;
}

interface AuthContextType {
    user: AuthUser | null;
    token: string | null;
    isLoggedIn: boolean;
    activeOrders: number;
    login: (token: string, user: AuthUser) => void;
    logout: () => void;
    addActiveOrder: () => void;
    clearActiveOrders: () => void;
}



const AuthContext = createContext<AuthContextType | undefined>(undefined);



const TOKEN_KEY = 'melfy_token';
const USER_KEY = 'melfy_user';
const ORDERS_KEY = 'melfy_active_orders';

const readStorage = (): { token: string | null; user: AuthUser | null; activeOrders: number } => {
    try {
        const token = localStorage.getItem(TOKEN_KEY);
        const raw = localStorage.getItem(USER_KEY);
        const user = raw ? (JSON.parse(raw) as AuthUser) : null;
        const orders = Number(localStorage.getItem(ORDERS_KEY) ?? 0);
        return { token, user, activeOrders: orders };
    } catch {
        return { token: null, user: null, activeOrders: 0 };
    }
};



export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const initial = readStorage();
    const [token, setToken] = useState<string | null>(initial.token);
    const [user, setUser] = useState<AuthUser | null>(initial.user);
    const [activeOrders, setActiveOrdersState] = useState<number>(initial.activeOrders);

    const login = useCallback((newToken: string, newUser: AuthUser) => {
        localStorage.setItem(TOKEN_KEY, newToken);
        localStorage.setItem(USER_KEY, JSON.stringify(newUser));
        setToken(newToken);
        setUser(newUser);
    }, []);

    const logout = useCallback(() => {
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(USER_KEY);
        localStorage.removeItem(ORDERS_KEY);
        setToken(null);
        setUser(null);
        setActiveOrdersState(0);
    }, []);

    const addActiveOrder = useCallback(() => {
        setActiveOrdersState(n => {
            const next = n + 1;
            localStorage.setItem(ORDERS_KEY, String(next));
            return next;
        });
    }, []);

    const clearActiveOrders = useCallback(() => {
        localStorage.removeItem(ORDERS_KEY);
        setActiveOrdersState(0);
    }, []);

    return (
        <AuthContext.Provider value={{ user, token, isLoggedIn: !!token, activeOrders, login, logout, addActiveOrder, clearActiveOrders }}>
            {children}
        </AuthContext.Provider>
    );
};



export const useAuth = () => {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
    return ctx;
};
