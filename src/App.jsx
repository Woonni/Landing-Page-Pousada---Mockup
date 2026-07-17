import { Navbar } from "./components/Navbar/Navbar";
import { Hero } from "./components/Hero/Hero";
import { Sobre } from "./components/Sobre/Sobre";
import { Acomodacoes } from "./components/Acomodacoes/Acomodacoes";
import { Galeria } from "./components/Galeria/Galeria";
import { Contato } from "./components/Contato/Contato";
import { Footer } from "./components/Footer/Footer";

// Componente raiz da landing page: apenas organiza as seções na ordem
// em que devem aparecer na página (Home, Sobre, Acomodações, Fotos, Contato).
function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Sobre />
      <Acomodacoes />
      <Galeria />
      <Contato />
      <Footer />
    </>
  );
}

export default App;
