export interface Produto {
  id_produto: number;
  nome: string;
  descricao?: string;
  subtitulo?: string;
  valor_uni?: number;
  preco?: number;
  foto?: string;
  midia?: { imagens?: { path: string }[] };
  id_loja?: number;
  loja_nome?: string;
  pfp?: string;
  datahora?: string;
  peso?: string;
}

export interface Loja {
  idLoja?: number;
  id_loja?: number;
  nomeLoja?: string;
  loja_nome?: string;
  nome?: string;
  pfp?: string;
  fotoPerfil?: string;
  descricao?: string;
  cidade?: string;
  estado?: string;
  nota?: number;
  avaliacoes?: number;
  status?: string;
}
