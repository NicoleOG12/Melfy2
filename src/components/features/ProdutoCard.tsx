import type { Produto } from '../../types/doce';
import { formatarPreco } from '../../lib/formatters';
import { useCart } from '../../context/CartContext';

interface ProdutoCardProps {
  produto: Produto;
  onLojaClick?: (idLoja?: number) => void;
  onCardClick?: (produto: Produto) => void;
}

export default function ProdutoCard({ produto, onLojaClick, onCardClick }: ProdutoCardProps) {
  const { addToCart } = useCart();
  const limitarDescricao = (texto?: string, limite = 45) => {
    if (!texto) return "";
    const clean = texto.normalize("NFC");
    if (clean.length > limite) {
      return (
        <span>
          {clean.substring(0, limite)}... <strong>ver mais</strong>
        </span>
      );
    }
    return clean;
  };

  return (
    <div className="card" onClick={() => onCardClick?.(produto)}>
      <div className="headerNovidade">
        <img
          src={produto.pfp || ""}
          alt="Logo da Loja"
          className="logoLoja"
          onClick={(e) => {
            e.stopPropagation();
            if (onLojaClick) onLojaClick(produto.id_loja);
          }}
        />
      </div>

      <div className="border-card">
        <img
          src={produto.midia?.imagens?.[0]?.path || produto.foto}
          alt={produto.nome}
          className="imagem-produto"
        />

        <div className="descricao">
          <h3>{produto.nome}</h3>
          <p>{limitarDescricao(produto.descricao || produto.subtitulo)}</p>
        </div>

        <div className="footerNovidades">
          <div className="preco">
            <span className="icone-preco">R$</span>
            <span className="valor">
              {formatarPreco(produto.valor_uni || produto.preco).replace('R$', '').trim()}
            </span>
          </div>
        </div>

        <button
          className="btn-carrinho add-carrinho-btn"
          onClick={(e) => {
            e.stopPropagation();
            addToCart(produto, 1);
          }}
        >
          <span>Adicionar ao carrinho</span>
          <i className="fas fa-shopping-bag"></i>
        </button>
      </div>
    </div>
  );
}
