import React from "react";

function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-text">
        <p className="eyebrow">CAFÉ • SABOR • MOMENTOS</p>
        <h1>Seu momento merece um café especial.</h1>
        <p>Na Doce Grão você encontra cafés preparados na hora, doces artesanais e lanches para deixar seu dia mais gostoso.</p>
        <a className="primary" href="#cardapio">Ver cardápio</a>
      </div>
      <div className="hero-cup" aria-hidden="true">☕</div>
    </section>
  );
}

export default Hero;
