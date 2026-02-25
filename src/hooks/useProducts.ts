import { useState, useEffect } from 'react';
import type { Product } from '../types';

export const useProducts = (limit?: number) => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await fetch('https://melfy-backend-production.up.railway.app/produtos');
                if (!res.ok) throw new Error('Falha ao carregar produtos');
                const data = await res.json();
                const result = limit ? data.result.slice(0, limit) : data.result;
                setProducts(result);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Erro desconhecido');
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, [limit]);

    return { products, loading, error };
};
