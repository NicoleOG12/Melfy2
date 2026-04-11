import { useState, useEffect } from 'react';
import { CategoryService } from '../api/api.service';
import type { Category } from '../types';
import { MOCK_CATEGORIES } from '../data/mockData';

export const useCategoriesController = () => {
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetch = async () => {
            try {
                const data = await CategoryService.getAll();
                setCategories(data.result || []);
            } catch (err) {
                console.error('API Error, falling back to mock categories:', err);
                setCategories(MOCK_CATEGORIES);
                setError(null);
            } finally {
                setLoading(false);
            }
        };
        fetch();
    }, []);

    return { categories, loading, error };
};
