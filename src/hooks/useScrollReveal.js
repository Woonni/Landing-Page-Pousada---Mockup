import { useEffect, useRef, useState } from "react";

// Hook customizado que detecta quando um elemento entra na tela durante o
// scroll, usando a API nativa IntersectionObserver (sem depender de nenhuma
// biblioteca externa de animação).
//
// Uso: const [ref, visivel] = useScrollReveal();
// depois: <div ref={ref} className={`reveal ${visivel ? "visivel" : ""}`}>
export function useScrollReveal(limiar = 0.15) {
  const elementoRef = useRef(null);
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const elemento = elementoRef.current;
    if (!elemento) return;

    // Observa quando o elemento cruza o limiar de visibilidade da tela
    const observer = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          setVisivel(true);
          observer.unobserve(elemento); // anima apenas uma vez
        }
      },
      { threshold: limiar }
    );

    observer.observe(elemento);

    return () => observer.disconnect();
  }, [limiar]);

  return [elementoRef, visivel];
}
