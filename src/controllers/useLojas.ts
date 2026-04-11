import { useState, useEffect } from 'react';
import { LojaService } from '../api/api.service';
import type { Baker as Loja } from '../types';
import { MOCK_BAKERS } from '../data/mockData';


let LOJAS_CACHE: { data: Loja[]; timestamp: number } | null = null;
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

export const useLojasController = (limit?: number) => {
    const [lojas, setLojas] = useState<Loja[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetch = async () => {
            // Se houver cache válido
            if (LOJAS_CACHE && Date.now() - LOJAS_CACHE.timestamp < CACHE_TTL) {
                let result = LOJAS_CACHE.data;
                if (limit) result = result.slice(0, limit);
                setLojas(result);
                setLoading(false);
                return;
            }

            try {
                const data = await LojaService.getAll();
                const result = data.result || [];

                LOJAS_CACHE = { data: result, timestamp: Date.now() };

                setLojas(limit ? result.slice(0, limit) : result);
            } catch (err) {
                console.error('API Error, falling back to mock lojas:', err);
                const fallback = MOCK_BAKERS as Loja[];
                LOJAS_CACHE = { data: fallback, timestamp: Date.now() };

                setLojas(limit ? fallback.slice(0, limit) : fallback);
                setError(null);
            } finally {
                setLoading(false);
            }
        };
        fetch();
    }, [limit]);

    return { lojas, loading, error };
};
export const useSingleLojaController = (id?: string | number) => {
    const [loja, setLoja] = useState<Loja | null>(() => {
        if (!id) return null;

        // Busca no cache global primeiro
        if (LOJAS_CACHE && LOJAS_CACHE.data) {
            const found = LOJAS_CACHE.data.find(b => String(b.id_loja || b.idLoja) === String(id));
            if (found) return found;
        }

        return (MOCK_BAKERS.find(b => String(b.id_loja || b.idLoja) === String(id)) as Loja) || null;
    });
    const [loading, setLoading] = useState(!loja);

    const fetchLoja = async (lojaId: string | number) => {
        if (!loja) setLoading(true);
        try {
            const data = await LojaService.getById(lojaId);
            if (data.result) setLoja(data.result);
        } catch (err) {
            console.error('API Error:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (id) fetchLoja(id);
    }, [id]);

    return { loja, loading, fetchLoja };
};

export { useLojasController as useLojas };
