import { useState, useEffect } from 'react';
import { ProductService } from '../api/api.service';
import type { Product } from '../types';
import { MOCK_PRODUCTS } from '../data/mockData';


const PRODUCTS_CACHE: Record<string, { data: Product[]; timestamp: number }> = {};
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

export const useProductsController = (limit?: number) => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchProducts = async (categoryName?: string) => {
        const cacheKey = categoryName || 'ALL';
        const cached = PRODUCTS_CACHE[cacheKey];

        // Se houver cache válido, evita o estado de carregamento agressivo
        if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
            let result = cached.data;
            if (limit) result = result.slice(0, limit);
            setProducts(result);
            setLoading(false);
            return;
        }

        setLoading(true);
        try {
            const data = categoryName
                ? await ProductService.getByCategory(categoryName)
                : await ProductService.getAll();

            let result = data.result || [];

            // Salva no cache antes do limite
            PRODUCTS_CACHE[cacheKey] = { data: result, timestamp: Date.now() };

            if (limit) result = result.slice(0, limit);

            setProducts(result);
        } catch (err) {
            console.error('API Error, falling back to mock data:', err);
            // Lógica de fallback para filtragem por categoria no mock
            let fallbackData = [...MOCK_PRODUCTS];
            if (categoryName) {
                fallbackData = fallbackData.filter(p =>
                    (p.categorias && p.categorias.includes(categoryName)) ||
                    (p.categoria === categoryName)
                );
            }

            // Salva o erro no cache como fallback
            PRODUCTS_CACHE[cacheKey] = { data: fallbackData, timestamp: Date.now() };

            if (limit) fallbackData = fallbackData.slice(0, limit);
            setProducts(fallbackData);
            setError(null); // Clear error since we have a fallback
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    return { products, loading, error, fetchProducts };
};

export const useSingleProductController = (id?: string | number) => {
    const [product, setProduct] = useState<Product | null>(() => {
        // Estado inicial dos dados mock para feedback imediato
        if (!id) return null;

        // Busca no cache global primeiro
        const allCached = PRODUCTS_CACHE['ALL'];
        if (allCached && allCached.data) {
            const found = allCached.data.find(p => String(p.id_produto) === String(id));
            if (found) return found;
        }

        return MOCK_PRODUCTS.find(p => String(p.id_produto) === String(id)) || null;
    });
    const [loading, setLoading] = useState(!product); // Carrega apenas se não for encontrado

    const fetchProduct = async (productId: string | number) => {
        // Se já existir no cache/mock, não bloqueia a tela
        if (!product) setLoading(true);

        try {
            const data = await ProductService.getById(productId);
            if (data.result) {
                setProduct(data.result);
            }
        } catch (err) {
            console.error('API Error:', err);
            // O fallback para dados mock já está no estado inicial
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (id) fetchProduct(id);
    }, [id]);

    return { product, loading, fetchProduct };
};

export const useBakerProductsController = (bakerId?: string | number) => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchBakerProducts = async (id: string | number) => {
        setLoading(true);
        try {
            const data = await ProductService.getByLoja(id);
            setProducts(data.result || []);
        } catch (err) {
            console.error('API Error, falling back to mock data:', err);
            const fallback = MOCK_PRODUCTS.filter(p =>
                String(p.id_loja) === String(id) ||
                p.loja_nome === id // Alguns dados mock podem usar nomes
            );
            setProducts(fallback);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (bakerId) fetchBakerProducts(bakerId);
    }, [bakerId]);

    return { products, loading, fetchBakerProducts };
};
