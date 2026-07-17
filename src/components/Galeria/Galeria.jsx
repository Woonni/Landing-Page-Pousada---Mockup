import { useEffect, useState } from "react";
import { galeria } from "../../data/galeria";
import { Lightbox } from "./Lightbox";
import "./Galeria.css";

// Seção "Fotos" — carrossel principal com avanço automático + miniaturas
// clicáveis que abrem o Lightbox (visualização em tela cheia).
export function Galeria() {
  const [indiceAtual, setIndiceAtual] = useState(0);
  const [lightboxAberto, setLightboxAberto] = useState(false);

  const total = galeria.length;

  function irParaAnterior() {
    setIndiceAtual((i) => (i - 1 + total) % total);
  }

  function irParaProxima() {
    setIndiceAtual((i) => (i + 1) % total);
  }

  // Avança o carrossel automaticamente a cada 5 segundos, pausando
  // enquanto o lightbox estiver aberto.
  useEffect(() => {
    if (lightboxAberto) return;
    const intervalo = setInterval(irParaProxima, 5000);
    return () => clearInterval(intervalo);
  }, [lightboxAberto]);

  const imagemAtual = galeria[indiceAtual];

  return (
    <section id="fotos" className="secao galeria">
      <div className="container">
        <div className="secao-titulo">
          <span>Galeria</span>
          <h2>Conheça a pousada em fotos</h2>
          <p>Clique em qualquer imagem para visualizar em tela cheia.</p>
        </div>

        {/* --- Carrossel principal --- */}
        <div className="galeria__carrossel">
          <button
            className="galeria__seta galeria__seta--esquerda"
            aria-label="Foto anterior"
            onClick={irParaAnterior}
          >
            ‹
          </button>

          <div
            className="galeria__imagem-principal"
            onClick={() => setLightboxAberto(true)}
          >
            <img src={imagemAtual.url} alt={imagemAtual.legenda} />
            <span className="galeria__legenda">{imagemAtual.legenda}</span>
          </div>

          <button
            className="galeria__seta galeria__seta--direita"
            aria-label="Próxima foto"
            onClick={irParaProxima}
          >
            ›
          </button>
        </div>

        {/* --- Miniaturas --- */}
        <div className="galeria__miniaturas">
          {galeria.map((imagem, indice) => (
            <button
              key={imagem.id}
              className={`galeria__miniatura ${
                indice === indiceAtual ? "galeria__miniatura--ativa" : ""
              }`}
              onClick={() => setIndiceAtual(indice)}
              aria-label={`Ver foto: ${imagem.legenda}`}
            >
              <img src={imagem.url} alt={imagem.legenda} />
            </button>
          ))}
        </div>
      </div>

      {lightboxAberto && (
        <Lightbox
          imagem={imagemAtual}
          aoFechar={() => setLightboxAberto(false)}
          aoAnterior={irParaAnterior}
          aoProxima={irParaProxima}
        />
      )}
    </section>
  );
}
