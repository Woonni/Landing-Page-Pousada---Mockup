import "./Acomodacoes.css";

// Card individual de acomodação. Ao passar o mouse (hover), uma camada
// com as comodidades desliza por cima da imagem — tudo feito com CSS puro
// (transform/opacity), sem necessidade de estado em JS.
export function AcomodacaoCard({ acomodacao }) {
  const { nome, preco, imagem, descricao, comodidades } = acomodacao;

  return (
    <article className="acomodacao-card">
      <div className="acomodacao-card__imagem-wrapper">
        <img src={imagem} alt={nome} />

        {/* Camada que aparece no hover, com a lista de comodidades */}
        <div className="acomodacao-card__hover">
          <h4>Comodidades</h4>
          <ul>
            {comodidades.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="acomodacao-card__info">
        <div className="acomodacao-card__cabecalho">
          <h3>{nome}</h3>
          <span className="acomodacao-card__preco">{preco}</span>
        </div>
        <p>{descricao}</p>
      </div>
    </article>
  );
}
