import React from "react";

function Sobre() {
  return (
    <section className="about" id="sobre">
      <div className="about-icon">🌿</div>
      <div>
        <p className="eyebrow">SOBRE A DOCE GRÃO</p>
        <h2>Um lugar para desacelerar.</h2>
        <p>Somos uma cafeteria criada para transformar uma pausa simples em um momento especial. Trabalhamos com ingredientes selecionados e preparo cuidadoso em cada pedido.</p>
      </div>
      <div className="features">
        <div><b>☕</b><span>Café fresco</span></div>
        <div><b>🥐</b><span>Produtos artesanais</span></div>
        <div><b>💛</b><span>Atendimento acolhedor</span></div>
      </div>
    </section>
  );
}

export default Sobre;
