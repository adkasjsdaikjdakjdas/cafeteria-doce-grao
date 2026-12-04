import React from "react";

function Pedido({ carrinho, total, alterarQuantidade, finalizarPedido }) {
  return (
    <section className="order section" id="pedido">
      <div className="section-heading">
        <div>
          <p className="eyebrow">SEU PEDIDO</p>
          <h2>Confira sua seleção</h2>
        </div>
        <strong className="total">Total: R$ {total.toFixed(2).replace(".", ",")}</strong>
      </div>
      {carrinho.length ? (
        <div className="order-box">
          {carrinho.map((item) => (
            <div className="order-item" key={item.id}>
              <span className="mini-emoji">{item.emoji}</span>
              <div><strong>{item.nome}</strong><small>R$ {item.preco.toFixed(2).replace(".", ",")} cada</small></div>
              <div className="quantity">
                <button onClick={() => alterarQuantidade(item.id, -1)}>−</button>
                <span>{item.quantidade}</span>
                <button onClick={() => alterarQuantidade(item.id, 1)}>+</button>
              </div>
              <b>R$ {(item.preco * item.quantidade).toFixed(2).replace(".", ",")}</b>
            </div>
          ))}
          <button className="finish" onClick={finalizarPedido}>Finalizar pedido</button>
        </div>
      ) : (
        <div className="empty order-empty">Seu carrinho está vazio. Escolha um produto no cardápio para começar.</div>
      )}
    </section>
  );
}

export default Pedido;
