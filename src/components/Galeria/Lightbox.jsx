import { useEffect } from "react";
import "./Galeria.css";

// Modal em tela cheia exibido ao clicar em uma foto da galeria.
// Recebe a imagem atual e funções para navegar (anterior/próxima) e fechar.
export function Lightbox({ imagem, aoFechar, aoAnterior, aoProxima }) {
  // Permite navegar/fechar o lightbox também pelo teclado (setas e Esc)
  useEffect(() => {
    function aoPressionarTecla(evento) {
      if (evento.key === "Escape") aoFechar();
      if (evento.key === "ArrowLeft") aoAnterior();
      if (evento.key === "ArrowRight") aoProxima();
    }
    window.addEventListener("keydown", aoPressionarTecla);
    return () => window.removeEventListener("keydown", aoPressionarTecla);
  }, [aoFechar, aoAnterior, aoProxima]);

  return (
    <div className="lightbox" onClick={aoFechar}>
      <button className="lightbox__fechar" aria-label="Fechar" onClick={aoFechar}>
        ✕
      </button>

      <button
        className="lightbox__seta lightbox__seta--esquerda"
        aria-label="Foto anterior"
        onClick={(e) => {
          e.stopPropagation();
          aoAnterior();
        }}
      >
        ‹
      </button>

      {/* stopPropagation evita que o clique na imagem feche o modal */}
      <figure className="lightbox__conteudo" onClick={(e) => e.stopPropagation()}>
        <img src={imagem.url} alt={imagem.legenda} />
        <figcaption>{imagem.legenda}</figcaption>
      </figure>

      <button
        className="lightbox__seta lightbox__seta--direita"
        aria-label="Próxima foto"
        onClick={(e) => {
          e.stopPropagation();
          aoProxima();
        }}
      >
        ›
      </button>
    </div>
  );
}
