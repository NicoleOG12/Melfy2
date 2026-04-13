import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Produto, Loja } from '../../types/doce';
import { formatarPreco } from '../../lib/formatters';
import { useCart } from '../../context/CartContext';

interface ProdutoModalProps {
  isOpen: boolean;
  onClose: () => void;
  produto: Produto;
  loja: Loja | null;
  onAddCarrinho: (quantidade: number) => void;
}

export default function ProdutoModal({ isOpen, onClose, produto, loja, onAddCarrinho }: ProdutoModalProps) {
  const [quantidade, setQuantidade] = useState(1);
  const navigate = useNavigate();
  const { addToCart } = useCart();

  // Reset quantidade quando abrir o modal novamente
  useEffect(() => {
    if (isOpen) {
      setQuantidade(1);
    }
  }, [isOpen, produto]);

  if (!isOpen) return null;

  const handleOverlayClick = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).classList.contains('modal-overlay')) {
      onClose();
    }
  };

  const precoUnitario = produto.valor_uni || produto.preco || 0;
  const precoTotal = precoUnitario * quantidade;

  const handleLojaClick = () => {
    if (loja?.id_loja) {
      onClose();
      navigate(`/confeitaria/${loja.id_loja}`);
    }
  };

  return (
    <section className="modal-overlay flex" onClick={handleOverlayClick}>
      <div className="modal-content">
        <button className="modal-close" onClick={onClose}>×</button>
        <img src={produto.midia?.imagens?.[0]?.path || produto.foto} alt={produto.nome} className="modal-img" />
        
        <div className="modal-info">
          <div className="modal-header">
            <div className="modal-loja" onClick={handleLojaClick} style={{ cursor: 'pointer' }}>
              <img src={loja?.pfp || loja?.fotoPerfil || ""} alt="Logo da loja" className="modal-logo" />
              <div className="flex flex-col">
                <span className="modal-nome-loja">{loja?.nomeLoja || loja?.nome || "Confeitaria"}</span>
                <span className="modal-avaliacoes text-xs">★ 4.8</span>
              </div>
            </div>
          </div>
    
          <h2 className="modal-title">{produto.nome}</h2>
          {produto.subtitulo && <p className="modal-subtitulo">{produto.subtitulo}</p>}
          <p className="modal-description">{produto.descricao}</p>
          <p className="modal-peso">{produto.peso}</p>
          <p className="modal-price">{formatarPreco(precoTotal)}</p>
    
          <div className="modal-actions">
            <div className="modal-quantity">
              <button 
                onClick={(e) => { e.stopPropagation(); setQuantidade(Math.max(1, quantidade - 1)); }} 
                className="qtd-btn"
                disabled={quantidade <= 1}
              >
                -
              </button>
              <span>{quantidade}</span>
              <button 
                onClick={(e) => { e.stopPropagation(); setQuantidade(quantidade + 1); }} 
                className="qtd-btn"
              >+</button>
            </div>
            <button className="btn-add" onClick={() => {
              addToCart(produto, quantidade);
              onAddCarrinho(quantidade);
              onClose();
            }}>
              Adicionar
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
