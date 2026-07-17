import "./Hero.css";

// Seção "Home" — primeira coisa que o visitante vê. Imagem grande de fundo,
// título de impacto e botão de chamada para ação (CTA) que leva até
// a seção de Acomodações.
export function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__overlay" />
      <div className="container hero__conteudo">
        <span className="hero__selo">Bem-vindo à</span>
        <h1 className="hero__titulo">Pousada Canto do Capri</h1>
        <p className="hero__subtitulo">
          Conforto, tranquilidade e vista para o mar. O refúgio perfeito para
          desconectar e aproveitar momentos inesquecíveis.
        </p>
        <a href="#acomodacoes" className="botao">
          Ver acomodações
        </a>
      </div>
    </section>
  );
}
