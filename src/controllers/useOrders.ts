import { useState, useEffect, useCallback } from 'react';
import { OrderService } from '../api/api.service';

export interface Order {
    id_pedido: number | string;
    id_cliente: number;
    nome_cliente: string;
    itens: { nome: string; quantidade: number; valor_unitario: number }[] | string;
    valor_total: number | string;
    status: 'aberto' | 'preparo' | 'entrega' | 'concluido' | string;
    created_at: string;
    observacao?: string;
}

export const useOrdersController = (lojaId?: number | string) => {
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchOrders = useCallback(async () => {
        if (!lojaId) return;
        setLoading(true);
        try {
            const data = await OrderService.getByLoja(lojaId);
            setOrders(data.result || []);
            setError(null);
        } catch (err) {
            console.error('Fetch orders error:', err);
            setError('Falha ao carregar pedidos.');
        } finally {
            setLoading(false);
        }
    }, [lojaId]);

    const updateOrderStatus = async (orderId: number | string, newStatus: string) => {
        try {
            await OrderService.updateStatus(orderId, newStatus);
            setOrders(prev => prev.map(o => o.id_pedido === orderId ? { ...o, status: newStatus } : o));
            return true;
        } catch (err) {
            console.error('Update order status error:', err);
            return false;
        }
    };

    useEffect(() => {
        fetchOrders();
    }, [fetchOrders]);

    return { orders, loading, error, fetchOrders, updateOrderStatus };
};
