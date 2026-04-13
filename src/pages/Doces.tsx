import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/doces.css';
import type { Produto, Loja } from '../types/doce';
import SearchBar from '../components/features/SearchBar';
import ProdutoCard from '../components/features/ProdutoCard';
import ProdutoModal from '../components/features/ProdutoModal';

const QUERIDINHOS = [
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

const CATEGORIAS = [
  { nome: "Alfajor", img: "Alfajor.svg" },
  { nome: "Banoffe", img: "Banoffe.svg", style: { width: "40px" } },
  { nome: "Bolo", img: "Bolo.svg" },
  { nome: "Bombons", img: "Bombons.svg", style: { width: "44px" } },
  { nome: "Cheescake", img: "Cheescake.svg", style: { width: "40px" } },
  { nome: "Cookies", img: "Cookies.svg", style: { width: "58px" } },
  { nome: "Croissant Recheado", img: "Croissant Recheado.svg", style: { width: "44px" } },
  { nome: "Cupcakes", img: "Cupcake.svg" },
  { nome: "Donuts", img: "Donuts.svg" },
  { nome: "Éclair", img: "Éclair.svg" },
  { nome: "Macarons", img: "Macarons.svg" },
  { nome: "Mousse", img: "Mousse.svg" },
  { nome: "Palha Italiana", img: "Palha Italiana.svg" },
  { nome: "Pavê", img: "Pavê.svg", style: { width: "38px" } },
  { nome: "Petit Gateu", img: "Petit Gateu.svg" },
  { nome: "Pudim", img: "Pudim.svg" },
  { nome: "Rocambole", img: "Romcabole.svg" },
  { nome: "Sonho", img: "Sonho.svg" },
  { nome: "Tiramisu", img: "Tiramisu.svg" },
  { nome: "Torta", img: "Torta.svg" }
];

export default function Doces() {
  const navigate = useNavigate();
  const [produtosOriginal, setProdutosOriginal] = useState<Produto[]>([]);
  const [produtosRendered, setProdutosRendered] = useState<Produto[]>([]);
  const [lojas, setLojas] = useState<Loja[]>([]);
  const [searchText, setSearchText] = useState("");
  const [loading, setLoading] = useState(true);
  
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProduto, setSelectedProduto] = useState<Produto | null>(null);
  const [selectedLoja, setSelectedLoja] = useState<Loja | null>(null);
  const [showCartAnim, setShowCartAnim] = useState(false);

  useEffect(() => {
    async function fetchData() {
      try {
        const API_URL= 'https://melfy-backend-production.up.railway.app'
        const [resProd, resLojas] = await Promise.all([
          fetch(`${API_URL}/produtos`),
          fetch(`${API_URL}/lojas/fetchAll`)
        ]);
        const dataProd = await resProd.json();
        const dataLojas = await resLojas.json();
        
        const prod = dataProd.result || [];
        const funcLojas = dataLojas.result || [];
        
        prod.sort((a: Produto, b: Produto) => new Date(a.datahora || "").getTime() - new Date(b.datahora || "").getTime());
        const maisAntigos = prod.slice(0, 45);
        const restantes = prod.slice(45);
        const antigosAleatorios = maisAntigos.sort(() => 0.5 - Math.random());
        restantes.sort((a: Produto, b: Produto) => new Date(b.datahora || "").getTime() - new Date(a.datahora || "").getTime());
        
        const ordenados = [...antigosAleatorios, ...restantes];

        setProdutosOriginal(ordenados);
        setProdutosRendered(ordenados);
        setLojas(funcLojas);
      } catch (err) {
        console.error("Erro ao carregar doces:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const handleSearch = () => {
    const text = searchText.toLowerCase();
    const filtrados = produtosOriginal.filter(p => 
      (p.nome && p.nome.toLowerCase().includes(text)) || 
      (p.descricao && p.descricao.toLowerCase().includes(text))
    );
    setProdutosRendered(filtrados);
  };

  const handleCategoriaClick = async (nomeCat: string) => {
     try {
       const resp = await fetch(`/api/produtos?categoria=${encodeURIComponent(nomeCat)}`);
       if (resp.status === 204) {
         setProdutosRendered([]);
         return;
       }
       const dataCat = await resp.json();
       const produtosCat = Array.isArray(dataCat.result) ? dataCat.result : [];
       setProdutosRendered(produtosCat);
     } catch (e) {
       console.error("Erro busca cat", e);
     }
  };

  const openProductModal = (prod: Produto) => {
    const idLoja = prod.id_loja;
    const lojaRef = lojas.find(l => l.idLoja === idLoja || l.id_loja === idLoja);
    setSelectedProduto(prod);
    setSelectedLoja(lojaRef || null);
    setModalOpen(true);
  };

  const adicionarNaSacola = async (qtdModal: number) => {
    if (!selectedProduto) return;
    try {
      const res = await fetch(`/api/carrinho?id=${selectedProduto.id_produto}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + localStorage.getItem("tokenCliente"),
        },
        body: JSON.stringify({ qtd: qtdModal }),
      });
      if (res.ok) {
        setModalOpen(false);
        setShowCartAnim(true);
        setTimeout(() => setShowCartAnim(false), 3000);
      } else {
        alert("Para adicionar produtos ao carrinho, faça login primeiro.");
      }
    } catch (e) {
      alert("Faça login para adicionar.");
    }
  };

  const useDraggableScroll = () => {
    const ref = useRef<HTMLDivElement>(null);
    let isDown = false;
    let startX = 0;
    let scrollLeft = 0;

    const dragStart = (e: any) => {
      isDown = true;
      if (!ref.current) return;
      ref.current.classList.add("active");
      startX = (e.pageX || e.touches?.[0]?.pageX) - ref.current.offsetLeft;
      scrollLeft = ref.current.scrollLeft;
    };
    const dragEnd = () => {
      isDown = false;
      ref.current?.classList.remove("active");
    };
    const dragMove = (e: any) => {
      if (!isDown || !ref.current) return;
      e.preventDefault();
      const x = (e.pageX || e.touches?.[0]?.pageX) - ref.current.offsetLeft;
      const walk = (x - startX) * 2;
      ref.current.scrollLeft = scrollLeft - walk;
    };

    return { ref, onMouseDown: dragStart, onMouseLeave: dragEnd, onMouseUp: dragEnd, onMouseMove: dragMove, onTouchStart: dragStart, onTouchEnd: dragEnd, onTouchMove: dragMove };
  };

  const dragQueridinhos = useDraggableScroll();
  const dragCategorias = useDraggableScroll();
  const dragLojas = useDraggableScroll();

  const handleArrowScroll = (refNode: any, dir: -1 | 1) => {
    if (refNode.current) refNode.current.scrollBy({ left: 300 * dir, behavior: 'smooth' });
  };

  return (
    <div className="doces-page">
      <div className="header-bg"></div>
      
      <main className="max-w-[1200px] mx-auto px-6">
        <div className="flex justify-center w-full pt-4 pb-8">
          <SearchBar 
            value={searchText} 
            onChange={setSearchText} 
            onSearch={handleSearch} 
          />
        </div>

        <section className="carrossel-container">
          <h3>Doces Queridinhos</h3>
          <div className="carrossel">
            <button className="arrow left" onClick={() => handleArrowScroll(dragQueridinhos.ref, -1)}>
                <img src="/assets/img/Geral/seta esquerda.svg" alt="" />
            </button>
            <div className="doces" {...dragQueridinhos}>
              {QUERIDINHOS.map((doce, i) => (
                <div key={i} className="doce" onClick={() => handleCategoriaClick(doce.nome)}>
                  <div className="hex-externo">
                    <div className="hex-interno">
                      <div className="hex-img">
                        <img src={`/assets/img/Categorias/${doce.img}`} alt={doce.nome} style={doce.style} />
                      </div>
                    </div>
                  </div>
                  <p>{doce.nome}</p>
                </div>
              ))}
            </div>
            <button className="arrow right" onClick={() => handleArrowScroll(dragQueridinhos.ref, 1)}>
                <img src="/assets/img/Geral/seta direita.svg" alt="" />
            </button>
          </div>
        </section>
      
        <div className="carrossel-container">
          <h3>Categoria</h3>
          <div className="carrossel">
            <button className="arrow left" onClick={() => handleArrowScroll(dragCategorias.ref, -1)}>
                <img src="/assets/img/Geral/seta esquerda.svg" alt="" />
            </button>
            <div className="categorias" {...dragCategorias}>
              {CATEGORIAS.map((cat, i) => (
                <div key={i} className="categoria" onClick={() => handleCategoriaClick(cat.nome)}>
                  <div className="hex-externo">
                    <div className="hex-interno">
                      <div className="hex-img">
                        <img src={`/assets/img/Categorias/${cat.img}`} alt={cat.nome} style={cat.style} />
                      </div>
                    </div>
                  </div>
                  <p>{cat.nome}</p>
                </div>
              ))}
            </div>
            <button className="arrow right" onClick={() => handleArrowScroll(dragCategorias.ref, 1)}>
                <img src="/assets/img/Geral/seta direita.svg" alt="" />
            </button>
          </div>
        </div>
      
        <section className="lojas-proximas">
          <div className="lojas-scroll" {...dragLojas}>
            {[...lojas].reverse().map(loja => (
              <div key={loja.idLoja || loja.id_loja} className="loja-card">
                <img src={loja.pfp || loja.fotoPerfil} alt={loja.nomeLoja || loja.loja_nome || loja.nome} className="logo-loja" />
                <div className="info-loja">
                  <h3>{loja.nomeLoja || loja.loja_nome || loja.nome}</h3>
                  <p>{loja.descricao || "Confeitaria artesanal"}</p>
                  <button className="btn-loja" onClick={() => navigate(`/loja?id=${loja.idLoja || loja.id_loja}`)}>Ver loja</button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="cards-wrapper">
          {loading ? (
             <p style={{textAlign: 'center', width: '100%', padding: '20px'}}>Carregando doces maravilhosos...</p>
          ) : produtosRendered.length === 0 ? (
             <p style={{textAlign: 'center', width: '100%', padding: '20px'}}>Nenhum produto encontrado.</p>
          ) : (
            [...produtosRendered].reverse().map(prod => (
              <ProdutoCard
                key={prod.id_produto}
                produto={prod}
                onLojaClick={(id?: number) => navigate(`/loja?id=${id}`)}
                onCardClick={openProductModal}
              />
            ))
          )}
        </section>

        {selectedProduto && (
          <ProdutoModal
            isOpen={modalOpen}
            onClose={() => setModalOpen(false)}
            produto={selectedProduto}
            loja={selectedLoja}
            onAddCarrinho={adicionarNaSacola}
          />
        )}

        {showCartAnim && selectedProduto && (
          <div className="animacao-carrinho" style={{display: 'flex'}}>
            <div className="animacao-conteudo">
              <i className="fas fa-shopping-bag icone-sacola"></i>
              <img className="img-doce-sacola" src={selectedProduto.midia?.imagens?.[0]?.path || selectedProduto.foto} alt="Doce" />
              <p className="mensagem-sacola">Produto adicionado à sacola!</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
