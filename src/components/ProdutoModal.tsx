import { useState, useEffect } from 'react';
import type { Produto, Loja } from '../types/doce';
import { formatarPreco } from '../utils/formatters';

interface ProdutoModalProps {
  isOpen: boolean;
  onClose: () => void;
  produto: Produto;
  loja: Loja | null;
  onAddCarrinho: (quantidade: number) => void;
}

export default function ProdutoModal({ isOpen, onClose, produto, loja, onAddCarrinho }: ProdutoModalProps) {
  const [quantidade, setQuantidade] = useState(1);

  // Reset quantidade quando abrir o modal novamente
  useEffect(() => {
    if (isOpen) {
      setQuantidade(1);
    }
  }, [isOpen, produto]);

  if (!isOpen) return null;

  return (
    <section className="modal-overlay flex">
      <div className="modal-content">
        <button className="modal-close" onClick={onClose}>×</button>
        <img src={produto.midia?.imagens?.[0]?.path || produto.foto} alt={produto.nome} className="modal-img" />
        
        <div className="modal-info">
          <div className="modal-header">
            <div className="modal-loja">
              <img src={loja?.pfp || loja?.fotoPerfil || ""} alt="Logo da loja" className="modal-logo" />
              <span className="modal-nome-loja">{loja?.nomeLoja || loja?.nome || "Confeitaria"}</span>
              <span className="modal-avaliacoes">★ 4.8</span>
            </div>
          </div>
    
          <h2 className="modal-title">{produto.nome}</h2>
          <p className="modal-subtitulo">{produto.subtitulo}</p>
          <p className="modal-description">{produto.descricao}</p>
          <p className="modal-peso"></p>
          <p className="modal-price">R$ {formatarPreco(produto.valor_uni || produto.preco)}</p>
    
          <div className="modal-actions">
            <div className="modal-quantity">
              <button onClick={() => setQuantidade(Math.max(1, quantidade - 1))} className="qtd-btn">-</button>
              <span>{quantidade}</span>
              <button onClick={() => setQuantidade(quantidade + 1)} className="qtd-btn">+</button>
            </div>
            <button className="btn-add" onClick={() => onAddCarrinho(quantidade)}>Adicionar</button>
          </div>
        </div>
      </div>
    </section>
  );
}
