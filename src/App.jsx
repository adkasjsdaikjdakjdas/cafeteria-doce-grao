
import React, { useEffect, useMemo, useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Cardapio from "./components/Cardapio";
import Sobre from "./components/Sobre";
import Pedido from "./components/Pedido";
import Footer from "./components/Footer";
import "./style.css";

const categorias = ["Todos", "Cafés", "Lanches", "Doces", "Bebidas"];

function App() {
  const [produtos, setProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  const [categoria, setCategoria] = useState("Todos");
  const [busca, setBusca] = useState("");
  const [carrinho, setCarrinho] = useState([]);
  const [mensagem, setMensagem] = useState("");

  // Busca os produtos do arquivo JSON
  useEffect(() => {
    fetch("/produtos.json")
      .then((resposta) => {
        if (!resposta.ok) {
          throw new Error("Não foi possível carregar os produtos.");
        }
        return resposta.json();
      })
      .then((dados) => {
        setProdutos(dados);
        setCarregando(false);
      })
      .catch(() => {
        setErro("Erro ao carregar o cardápio.");
        setCarregando(false);
      });
  }, []);

  // Pesquisa e filtro dos produtos
  const produtosFiltrados = useMemo(() => {
    return produtos.filter((produto) => {
      const categoriaOk =
        categoria === "Todos" || produto.categoria === categoria;

      const buscaOk = `${produto.nome} ${produto.descricao}`
        .toLowerCase()
        .includes(busca.toLowerCase());

      return categoriaOk && buscaOk;
    });
  }, [produtos, categoria, busca]);

  const quantidade = carrinho.reduce(
    (total, item) => total + item.quantidade,
    0
  );

  const total = carrinho.reduce(
    (soma, item) => soma + item.preco * item.quantidade,
    0
  );

  function mostrarMensagem(texto, tempo = 2200) {
    setMensagem(texto);
    setTimeout(() => setMensagem(""), tempo);
  }

  function adicionar(produto) {
    setCarrinho((atual) => {
      const existente = atual.find((item) => item.id === produto.id);

      if (existente) {
        return atual.map((item) =>
          item.id === produto.id
            ? { ...item, quantidade: item.quantidade + 1 }
            : item
        );
      }

      return [...atual, { ...produto, quantidade: 1 }];
    });

    mostrarMensagem(`${produto.nome} foi adicionado ao pedido!`);
  }

  function alterarQuantidade(id, delta) {
    setCarrinho((atual) =>
      atual
        .map((item) =>
          item.id === id
            ? { ...item, quantidade: item.quantidade + delta }
            : item
        )
        .filter((item) => item.quantidade > 0)
    );
  }

  function finalizarPedido() {
    if (!carrinho.length) {
      mostrarMensagem("Adicione pelo menos um item ao pedido.");
      return;
    }

    mostrarMensagem(
      "Pedido recebido! Obrigado por escolher a Doce Grão ☕",
      3000
    );

    setCarrinho([]);
  }

  return (
    <div className="app">
      <Header quantidade={quantidade} />

      {mensagem && <div className="toast">{mensagem}</div>}

      <main>
        <Hero />

        {carregando ? (
          <p>Carregando cardápio...</p>
        ) : erro ? (
          <p>{erro}</p>
        ) : (
          <Cardapio
            produtos={produtosFiltrados}
            categorias={categorias}
            categoria={categoria}
            setCategoria={setCategoria}
            busca={busca}
            setBusca={setBusca}
            adicionar={adicionar}
          />
        )}

        <Sobre />

        <Pedido
          carrinho={carrinho}
          total={total}
          alterarQuantidade={alterarQuantidade}
          finalizarPedido={finalizarPedido}
        />
      </main>

      <Footer />
    </div>
  );
}

export default App;
