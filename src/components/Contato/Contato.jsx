import { useState } from "react";
import "./Contato.css";

// Estado inicial do formulário — reaproveitado ao resetar após o envio.
const FORMULARIO_VAZIO = { nome: "", email: "", mensagem: "" };

// Seção "Contato" — formulário controlado (sem backend real, apenas
// simulação de envio) e informações de contato da pousada.
export function Contato() {
  const [dados, setDados] = useState(FORMULARIO_VAZIO);
  const [erros, setErros] = useState({});
  const [enviado, setEnviado] = useState(false);

  function aoMudarCampo(evento) {
    const { name, value } = evento.target;
    setDados((atual) => ({ ...atual, [name]: value }));
  }

  // Validação simples: campos obrigatórios e formato básico de e-mail
  function validar() {
    const novosErros = {};
    if (!dados.nome.trim()) novosErros.nome = "Informe seu nome.";
    if (!/^\S+@\S+\.\S+$/.test(dados.email)) novosErros.email = "Informe um e-mail válido.";
    if (!dados.mensagem.trim()) novosErros.mensagem = "Escreva uma mensagem.";
    return novosErros;
  }

  function aoEnviar(evento) {
    evento.preventDefault();
    const novosErros = validar();
    setErros(novosErros);

    if (Object.keys(novosErros).length === 0) {
      // Aqui entraria a chamada para uma API real de envio de e-mail/formulário.
      setEnviado(true);
      setDados(FORMULARIO_VAZIO);
      setTimeout(() => setEnviado(false), 4000);
    }
  }

  return (
    <section id="contato" className="secao contato">
      <div className="container">
        <div className="secao-titulo">
          <span>Fale conosco</span>
          <h2>Vamos planejar sua estadia</h2>
          <p>Envie sua mensagem ou entre em contato pelos canais abaixo.</p>
        </div>

        <div className="contato__grid">
          {/* --- Formulário --- */}
          <form className="contato__form" onSubmit={aoEnviar} noValidate>
            <div className="contato__campo">
              <label htmlFor="nome">Nome</label>
              <input
                id="nome"
                name="nome"
                type="text"
                value={dados.nome}
                onChange={aoMudarCampo}
                placeholder="Seu nome completo"
              />
              {erros.nome && <span className="contato__erro">{erros.nome}</span>}
            </div>

            <div className="contato__campo">
              <label htmlFor="email">E-mail</label>
              <input
                id="email"
                name="email"
                type="email"
                value={dados.email}
                onChange={aoMudarCampo}
                placeholder="seu@email.com"
              />
              {erros.email && <span className="contato__erro">{erros.email}</span>}
            </div>

            <div className="contato__campo">
              <label htmlFor="mensagem">Mensagem</label>
              <textarea
                id="mensagem"
                name="mensagem"
                rows="4"
                value={dados.mensagem}
                onChange={aoMudarCampo}
                placeholder="Conte um pouco sobre sua viagem..."
              />
              {erros.mensagem && <span className="contato__erro">{erros.mensagem}</span>}
            </div>

            <button type="submit" className="botao">
              Enviar mensagem
            </button>

            {enviado && (
              <p className="contato__sucesso">
                Mensagem enviada com sucesso! Em breve entraremos em contato.
              </p>
            )}
          </form>

          {/* --- Informações de contato --- */}
          <div className="contato__info">
            <div className="contato__item">
              <strong>Endereço</strong>
              <p>Praia do Capri, s/n — Litoral Sul</p>
            </div>
            <div className="contato__item">
              <strong>Telefone</strong>
              <p>(11) 4444-5555</p>
            </div>
            <div className="contato__item">
              <strong>E-mail</strong>
              <p>contato@cantodocapri.com.br</p>
            </div>
            <div className="contato__item">
              <strong>Horário de atendimento</strong>
              <p>Todos os dias, das 8h às 20h</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
