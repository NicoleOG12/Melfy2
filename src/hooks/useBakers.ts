import { useState, useEffect } from 'react';
import type { Baker } from '../types';

export const useBakers = (limit?: number) => {
    const [bakers, setBakers] = useState<Baker[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchBakers = async () => {
            try {
                const res = await fetch('https://melfy-backend-production.up.railway.app/lojas/fetchAll');
                if (!res.ok) throw new Error('Falha ao carregar confeitarias');
                const data = await res.json();
                const result = limit ? data.result.slice(0, limit) : data.result;
                setBakers(result);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Erro desconhecido');
            } finally {
                setLoading(false);
            }
        };

        fetchBakers();
    }, [limit]);

    return { bakers, loading, error };
};
