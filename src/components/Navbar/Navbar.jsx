import { useState } from "react";
import "./Navbar.css";

// Links do menu — o "href" aponta para o id da seção correspondente em App.jsx.
const LINKS = [
  { href: "#home", label: "Home" },
  { href: "#sobre", label: "Sobre" },
  { href: "#acomodacoes", label: "Acomodações" },
  { href: "#fotos", label: "Fotos" },
  { href: "#contato", label: "Contato" },
];

// Menu fixo no topo da página com fundo branco permanente.
export function Navbar() {
  const [menuAberto, setMenuAberto] = useState(false);

  // Fecha o menu mobile automaticamente ao clicar em um link
  function aoClicarLink() {
    setMenuAberto(false);
  }

  return (
    <header className="navbar">
      <div className="container navbar__conteudo">
        <a href="#home" className="navbar__logo" aria-label="Canto do Capri">
          <span>Canto do Capri</span>
        </a>

        <nav className={`navbar__links ${menuAberto ? "navbar__links--aberto" : ""}`}>
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={aoClicarLink}>
              {link.label}
            </a>
          ))}
        </nav>

        {/* Botão hambúrguer, visível apenas em telas pequenas */}
        <button
          className="navbar__toggle"
          aria-label="Abrir menu"
          onClick={() => setMenuAberto((valor) => !valor)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
