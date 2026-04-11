const BASE_URL = 'https://melfy-backend-production.up.railway.app';

export const ApiService = {
    get: async <T>(endpoint: string): Promise<T> => {
        const response = await fetch(`${BASE_URL}${endpoint}`);
        if (!response.ok) {
            throw new Error(`API error: ${response.statusText}`);
        }
        return await response.json();
    },
    post: async <T>(endpoint: string, body: any): Promise<T> => {
        const response = await fetch(`${BASE_URL}${endpoint}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
        });
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.message || `API error: ${response.statusText}`);
        }
        return await response.json();
    },
};



const MOCK_USERS: Record<string, { senha: string; token: string; user: Record<string, unknown> }> = {
    'cliente@melfy.com': {
        senha: 'melfy123',
        token: 'mock_token_cliente',
        user: {
            id: 1,
            nome: 'Ana Cliente',
            email: 'cliente@melfy.com',
            role: 'cliente',
            pfp: 'https://ui-avatars.com/api/?name=Ana+Cliente&background=FFD166&color=4A2014',
        },
    },
    'confeiteira@melfy.com': {
        senha: 'melfy123',
        token: 'mock_token_confeiteira',
        user: {
            id: 2,
            nome: 'Maria Confeiteira',
            email: 'confeiteira@melfy.com',
            role: 'confeiteira',
            pfp: 'https://ui-avatars.com/api/?name=Maria+Confeiteira&background=FFB6C1&color=4A2014',
            id_loja: 1,
        },
    },
    'entregador@melfy.com': {
        senha: 'melfy123',
        token: 'mock_token_entregador',
        user: {
            id: 3,
            nome: 'Carlos Entregador',
            email: 'entregador@melfy.com',
            role: 'entregador',
            pfp: 'https://ui-avatars.com/api/?name=Carlos+Entregador&background=D9BB95&color=4A2014',
        },
    },
};

export const AuthService = {
    login: async (credentials: { email: string; senha: string }) => {
        // Verifica usuário mock primeiro
        const mock = MOCK_USERS[credentials.email.toLowerCase()];
        if (mock && mock.senha === credentials.senha) {
            return { token: mock.token, user: mock.user };
        }
        // Fallback para API real
        return ApiService.post<{ token: string; user: any }>('/login', credentials);
    },
    registerCliente: (data: any) => ApiService.post('/clientes', data),
    registerConfeiteira: (data: any) => ApiService.post('/confeiteiras', data),
    registerEntregador: (data: any) => ApiService.post('/entregadores', data),
};

export const CEPService = {
    fetchAddress: async (cep: string) => {
        const cleanCep = cep.replace(/\D/g, '');
        if (cleanCep.length !== 8) return null;
        const response = await fetch(`https://viacep.com.br/ws/${cleanCep}/json/`);
        if (!response.ok) return null;
        const data = await response.json();
        if (data.erro) return null;
        return {
            logradouro: data.logradouro,
            bairro: data.bairro,
            localidade: data.localidade,
            uf: data.uf,
        };
    }
};

export const ProductService = {
    getAll: () => ApiService.get<{ result: any[] }>('/produtos'),
    getByCategory: (categoryId: number | string) =>
        ApiService.get<{ result: any[] }>(`/produtos?categoria=${categoryId}`),
    getByLoja: (lojaId: number | string) =>
        ApiService.get<{ result: any[] }>(`/produtos?loja=${lojaId}`),
    getById: (id: number | string) =>
        ApiService.get<{ result: any }>(`/produtos/${id}`),
    create: (data: any) => ApiService.post('/produtos', data),
    update: (id: number | string, data: any) => ApiService.post(`/produtos/update/${id}`, data),
    delete: (id: number | string) => ApiService.post(`/produtos/delete/${id}`, {}),
};

export const LojaService = {
    getAll: () => ApiService.get<{ result: any[] }>('/lojas/fetchAll'),
    getById: (id: number | string) => ApiService.get<{ result: any }>(`/lojas/fetchById?id=${id}`),
};

export const CategoryService = {
    getAll: () => ApiService.get<{ result: any[] }>('/categorias'),
};

export const OrderService = {
    getByLoja: (lojaId: number | string) => ApiService.get<{ result: any[] }>(`/pedidos/loja/${lojaId}`),
    updateStatus: (pedidoId: number | string, status: string) =>
        ApiService.post(`/pedidos/${pedidoId}/status`, { status }),
};
