export interface Product {
    id_produto: string;
    nome: string;
    descricao?: string;
    valor_uni?: string;
    categorias?: string[];
    nome_confeiteira?: string;
    midia?: {
        imagens?: { path: string }[];
    };
}

export interface Baker {
    nome: string;
    descricao?: string;
    pfp: string;
    cidade?: string;
    estado?: string;
}
