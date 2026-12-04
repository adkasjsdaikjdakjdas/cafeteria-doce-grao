import React from "react";
import logo from "../assets/logo-doce-grao.svg";

function Header({ quantidade }) {
  return (
    <header className="header">
      <a className="logo" href="#inicio" aria-label="Doce Grão início">
        <img src={logo} alt="Logo Doce Grão" className="logo-image" />
        <span><strong>Doce</strong> Grão</span>
      </a>
      <nav>
        <a href="#inicio">Início</a>
        <a href="#cardapio">Cardápio</a>
        <a href="#sobre">Sobre nós</a>
        <a href="#contato">Contato</a>
      </nav>
      <a className="cart-button" href="#pedido">🛒 <span>{quantidade}</span></a>
    </header>
  );
}

export default Header;
