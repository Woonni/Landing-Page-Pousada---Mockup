import { acomodacoes } from "../../data/acomodacoes";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import { AcomodacaoCard } from "./AcomodacaoCard";
import "./Acomodacoes.css";

// Seção "Acomodações" — grid com os cards de cada tipo de quarto/suíte,
// vindos de src/data/acomodacoes.js.
export function Acomodacoes() {
  const [ref, visivel] = useScrollReveal();

  return (
    <section id="acomodacoes" className="secao acomodacoes">
      <div className="container">
        <div className="secao-titulo">
          <span>Onde ficar</span>
          <h2>Nossas acomodações</h2>
          <p>
            Escolha o espaço ideal para a sua estadia. Passe o mouse sobre
            cada foto para ver as comodidades incluídas.
          </p>
        </div>

        <div
          ref={ref}
          className={`acomodacoes__grid reveal ${visivel ? "visivel" : ""}`}
        >
          {acomodacoes.map((acomodacao) => (
            <AcomodacaoCard key={acomodacao.id} acomodacao={acomodacao} />
          ))}
        </div>
      </div>
    </section>
  );
}
