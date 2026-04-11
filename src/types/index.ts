export interface Product {
    id_produto: number | string;
    nome: string;
    descricao?: string;
    subtitulo?: string;
    valor_uni?: string | number;
    preco?: string | number;
    categorias?: string[];
    categoria?: string;
    nome_confeiteira?: string;
    loja_nome?: string;
    id_loja?: number | string;
    foto?: string;
    pfp?: string;
    peso?: string;
    midia?: {
        imagens?: { path: string }[];
    };
}

export interface Baker {
    id_loja?: number | string;
    idLoja?: number | string;
    nomeLoja?: string;
    loja_nome?: string;
    nome: string;
    descricao?: string;
    pfp: string;
    fotoPerfil?: string;
    cidade?: string;
    estado?: string;
    nota?: number;
    avaliacoes?: number;
    status?: string;
}

export interface Category {
    id_categoria: number;
    nome: string;
    icone: string;
}
