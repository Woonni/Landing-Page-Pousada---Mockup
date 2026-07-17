import { useScrollReveal } from "../../hooks/useScrollReveal";
import "./Sobre.css";

// Seção "Sobre a pousada" — texto institucional ao lado de uma imagem.
// Usa o hook useScrollReveal para animar a entrada do conteúdo ao rolar a página.
export function Sobre() {
  const [refTexto, textoVisivel] = useScrollReveal();
  const [refImagem, imagemVisivel] = useScrollReveal();

  return (
    <section id="sobre" className="secao sobre">
      <div className="container sobre__grid">
        <div
          ref={refImagem}
          className={`sobre__imagem reveal ${imagemVisivel ? "visivel" : ""}`}
        >
          <img
            src="https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=900&q=80"
            alt="Deck da pousada com vista para o mar ao pôr do sol"
          />
        </div>

        <div
          ref={refTexto}
          className={`sobre__texto reveal ${textoVisivel ? "visivel" : ""}`}
        >
          <span>Sobre nós</span>
          <h2>Um refúgio à beira-mar</h2>
          <p>
            Há mais de 15 anos recebendo hóspedes com carinho, a Pousada
            Canto do Capri nasceu do sonho de oferecer um lugar simples,
            acolhedor e conectado com a natureza. Aqui, cada detalhe foi
            pensado para que você desacelere e aproveite o melhor da vida
            litorânea.
          </p>
          <p>
            Nossa equipe está sempre pronta para tornar sua estadia
            inesquecível, seja em uma escapada romântica, em família ou
            entre amigos.
          </p>

          <ul className="sobre__lista">
            <li>Café da manhã regional incluso</li>
            <li>A 200 metros da praia</li>
            <li>Piscina e área de lazer</li>
            <li>Wi-Fi grátis em toda a propriedade</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
