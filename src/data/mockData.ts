import type { Product, Baker, Category } from '../types';

export const MOCK_QUERIDINHOS = [
    { nome: "Morango do Amor", img: "Morango do Amor.svg", style: { width: "38px" } },
    { nome: "Chocolate de Dubai", img: "Chocolate de Dubai.svg", style: { width: "45px" } },
    { nome: "Bomba de Morango", img: "Bomba de Morango.svg", style: { width: "35px" } },
    { nome: "Cake Pop", img: "Cake Pop.svg" },
    { nome: "Brigadeiro", img: "Brigadeiro.svg" },
    { nome: "Beijinho", img: "Beijinho.svg" },
    { nome: "Quindim", img: "Quindim.svg" },
    { nome: "Bolo de Pote", img: "Bolo de Pote.svg" },
    { nome: "Brownie", img: "Brownie.svg" },
    { nome: "Churros", img: "Churros.svg" },
    { nome: "Açaí", img: "Açai.svg" },
    { nome: "Donuts", img: "Donuts.svg" },
    { nome: "Cone Recheado", img: "Cone.svg" },
];

export const MOCK_BAKERS: Baker[] = [
    {
        id_loja: 1,
        nome: "Melfy Doçuras",
        descricao: "Especialista em brigadeiros gourmet e doces tradicionais brasileiros com um toque de amor.",
        pfp: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=150&h=150&q=80",
        cidade: "São Paulo",
        estado: "SP",
        nota: 4.9,
        avaliacoes: 82,
        status: "Ativa agora"
    },
    {
        id_loja: 2,
        nome: "Doce Encanto",
        descricao: "Bolos artísticos e tortas delicadas para celebrar os momentos mais especiais da vida.",
        pfp: "https://images.unsplash.com/photo-1581299894007-aaa50297cf16?auto=format&fit=crop&w=150&h=150&q=80",
        cidade: "Rio de Janeiro",
        estado: "RJ",
        nota: 4.8,
        avaliacoes: 145,
        status: "Ativa agora"
    },
    {
        id_loja: 3,
        nome: "Doces da Vovó",
        descricao: "Receitas de família que atravessam gerações. O verdadeiro sabor do doce caseiro.",
        pfp: "https://images.unsplash.com/photo-1484980972926-edee96e0960d?auto=format&fit=crop&w=150&h=150&q=80",
        cidade: "Belo Horizonte",
        estado: "MG",
        nota: 4.9,
        avaliacoes: 210,
        status: "Ativa agora"
    },
];

export const MOCK_CATEGORIES: Category[] = [
    { id_categoria: 1, nome: "Docinhos", icone: "Brigadeiro.svg" },
    { id_categoria: 2, nome: "Bolos", icone: "Bolo de Pote.svg" },
    { id_categoria: 3, nome: "Gelados", icone: "Açai.svg" },
    { id_categoria: 4, nome: "Biscoitos", icone: "Brownie.svg" },
    { id_categoria: 5, nome: "Fit", icone: "Morango do Amor.svg" },
    { id_categoria: 6, nome: "Salgados", icone: "Cone.svg" }
];

export const MOCK_PRODUCTS: Product[] = [
    {
        id_produto: 1,
        nome: "Brigadeiro Gourmet Belga",
        descricao: "Delicioso brigadeiro feito com o autêntico chocolate belga Callebaut 54% cacau.",
        valor_uni: 4.50,
        categorias: ["Docinhos", "Chocolates"],
        id_loja: 1,
        loja_nome: "Melfy Doçuras",
        foto: "https://images.unsplash.com/photo-1541783245831-57d690a4d335?auto=format&fit=crop&w=800&q=80",
        peso: "25g",
        pfp: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=150&h=150&q=80"
    },
    {
        id_produto: 2,
        nome: "Bolo Red Velvet Supreme",
        descricao: "Massa aveludada com recheio cremoso de cream cheese frost e geleia de frutas vermelhas.",
        valor_uni: 120.00,
        categorias: ["Bolos"],
        id_loja: 2,
        loja_nome: "Doce Encanto",
        foto: "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?auto=format&fit=crop&w=800&q=80",
        peso: "1.5kg",
        pfp: "https://images.unsplash.com/photo-1581299894007-aaa50297cf16?auto=format&fit=crop&w=150&h=150&q=80"
    },
    {
        id_produto: 3,
        nome: "Donut de Pistache",
        descricao: "Massa leve e fofinha com cobertura de creme de pistache iraniano e pedaços crocantes.",
        valor_uni: 15.90,
        categorias: ["Donuts"],
        id_loja: 3,
        loja_nome: "Atelier do Açúcar",
        foto: "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=800&q=80",
        peso: "100g",
        pfp: "https://images.unsplash.com/photo-1595475038784-bbe4766e9afa?auto=format&fit=crop&w=150&h=150&q=80"
    },
    {
        id_produto: 4,
        nome: "Torta de Limão Siciliano",
        descricao: "Base crocante de biscoito, creme de limão siciliano levemente ácido e merengue suíço.",
        valor_uni: 85.00,
        categorias: ["Tortas"],
        id_loja: 1,
        loja_nome: "Melfy Doçuras",
        foto: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=800&q=80",
        peso: "1.2kg",
        pfp: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=150&h=150&q=80"
    },
    {
        id_produto: 5,
        nome: "Brownie Double Chocolate",
        descricao: "Brownie úmido e denso com pedaços generosos de chocolate meio amargo e nozes.",
        valor_uni: 12.00,
        categorias: ["Chocolates"],
        id_loja: 2,
        loja_nome: "Doce Encanto",
        foto: "https://images.unsplash.com/photo-1464305795204-6f5bdee7351a?auto=format&fit=crop&w=800&q=80",
        peso: "80g",
        pfp: "https://images.unsplash.com/photo-1581299894007-aaa50297cf16?auto=format&fit=crop&w=150&h=150&q=80"
    },
    {
        id_produto: 6,
        nome: "Macarons Sortidos (6 unidades)",
        descricao: "Caixa com 6 macarons artesanais nos sabores: baunilha, morango, limão, pistache, chocolate e caramelo salgado.",
        valor_uni: 42.00,
        categorias: ["Docinhos"],
        id_loja: 3,
        loja_nome: "Atelier do Açúcar",
        foto: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=800&q=80",
        peso: "150g",
        pfp: "https://images.unsplash.com/photo-1595475038784-bbe4766e9afa?auto=format&fit=crop&w=150&h=150&q=80"
    },
    {
        id_produto: 7,
        nome: "Cookie de Nutella",
        descricao: "Cookie artesanal com massa amanteigada e um coração generoso de Nutella.",
        valor_uni: 14.50,
        categorias: ["Cookies", "Chocolates"],
        id_loja: 5,
        loja_nome: "Cookie Lab",
        foto: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=800&q=80",
        peso: "110g",
        pfp: "https://images.unsplash.com/photo-1559737558-2f5a35f4520b?auto=format&fit=crop&w=150&h=150&q=80"
    },
    {
        id_produto: 8,
        nome: "Torta Holandesa",
        descricao: "Creme leve de baunilha com cobertura de ganache de chocolate e borda de biscoitos calipso.",
        valor_uni: 12.90,
        categorias: ["Tortas", "Chocolates"],
        id_loja: 1,
        loja_nome: "Melfy Doçuras",
        foto: "https://images.unsplash.com/photo-1519340241574-2dec524ca60f?auto=format&fit=crop&w=800&q=80",
        peso: "150g",
        pfp: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=150&h=150&q=80"
    },
    {
        id_produto: 9,
        nome: "Gelato de Doce de Leite",
        descricao: "Gelato artesanal de doce de leite argentino com pedaços de castanha-do-pará.",
        valor_uni: 18.00,
        categorias: ["Gelados"],
        id_loja: 6,
        loja_nome: "Gelato & Co.",
        foto: "https://images.unsplash.com/photo-1534706936160-d5ee6773397b?auto=format&fit=crop&w=800&q=80",
        peso: "200ml",
        pfp: "https://images.unsplash.com/photo-1567206563066-ec162985d882?auto=format&fit=crop&w=150&h=150&q=80"
    },
    {
        id_produto: 10,
        nome: "Bolo de Cenoura com Brigadeiro",
        descricao: "Fatia generosa de bolo de cenoura fofinho com uma camada espessa de brigadeiro artesanal.",
        valor_uni: 16.00,
        categorias: ["Bolos", "Chocolates"],
        id_loja: 4,
        loja_nome: "Doces da Vovó",
        foto: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=800&q=80",
        peso: "220g",
        pfp: "https://images.unsplash.com/photo-1484980972926-edee96e0960d?auto=format&fit=crop&w=150&h=150&q=80"
    },
    {
        id_produto: 11,
        nome: "Donut Glaceado Clássico",
        descricao: "Donut aerado com cobertura de açúcar e um toque de canilha. Simples e perfeito.",
        valor_uni: 9.90,
        categorias: ["Donuts"],
        id_loja: 3,
        loja_nome: "Atelier do Açúcar",
        foto: "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=800&q=80",
        peso: "90g",
        pfp: "https://images.unsplash.com/photo-1595475038784-bbe4766e9afa?auto=format&fit=crop&w=150&h=150&q=80"
    },
    {
        id_produto: 12,
        nome: "Pudim de Leite Condensado",
        descricao: "Pudim de leite condensado extremamente cremoso e sem furinhos, com calda de caramelo dourada.",
        valor_uni: 10.00,
        categorias: ["Docinhos"],
        id_loja: 4,
        loja_nome: "Doces da Vovó",
        foto: "https://images.unsplash.com/photo-1528975612579-246df1630985?auto=format&fit=crop&w=800&q=80",
        peso: "180g",
        pfp: "https://images.unsplash.com/photo-1484980972926-edee96e0960d?auto=format&fit=crop&w=150&h=150&q=80"
    }
];
