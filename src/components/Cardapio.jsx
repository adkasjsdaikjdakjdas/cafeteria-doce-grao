import React from "react";

function Cardapio({ produtos, categorias, categoria, setCategoria, busca, setBusca, adicionar }) {
  return (
    <section className="section" id="cardapio">
      <div className="section-heading">
        <div>
          <p className="eyebrow">NOSSO CARDÁPIO</p>
          <h2>Escolha seu favorito</h2>
        </div>
        <div className="search-box">
          <span>⌕</span>
          <input value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Buscar produto..." />
        </div>
      </div>

      <div className="categories">
        {categorias.map((item) => (
          <button key={item} className={categoria === item ? "active" : ""} onClick={() => setCategoria(item)}>{item}</button>
        ))}
      </div>

      <div className="products-grid">
        {produtos.map((produto) => (
          <article className="product-card" key={produto.id}>
            <div className="product-image">{produto.emoji}</div>
            <div className="product-info">
              <span className="tag">{produto.categoria}</span>
              <h3>{produto.nome}</h3>
              <p>{produto.descricao}</p>
              <div className="product-footer">
                <strong>R$ {produto.preco.toFixed(2).replace(".", ",")}</strong>
                <button onClick={() => adicionar(produto)}>Adicionar</button>
              </div>
            </div>
          </article>
        ))}
      </div>
      {!produtos.length && <div className="empty">Nenhum produto encontrado.</div>}
    </section>
  );
}

export default Cardapio;
