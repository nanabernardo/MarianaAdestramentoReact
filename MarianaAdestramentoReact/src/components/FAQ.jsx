// Perguntas frequentes: cada pergunta abre e fecha a sua resposta,
// e várias podem ficar abertas. Quem guarda quais estão abertas é o
// React: uma lista com as posições (ex.: [0, 3] = 1ª e 4ª abertas).
import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQ = ({
  items, // lista de { pergunta, resposta }
  className = "max-w-3xl mx-auto", // largura; quem usa pode trocar
}) => {
  // começa vazia: nenhuma pergunta aberta
  const [openIndexes, setOpenIndexes] = useState([]);

  const toggle = (index) => {
    if (openIndexes.includes(index)) {
      // já estava aberta: filter cria uma lista NOVA com todas, menos ela
      setOpenIndexes(openIndexes.filter((i) => i !== index));
    } else {
      // estava fechada: lista NOVA com as que já estavam + ela no fim
      setOpenIndexes([...openIndexes, index]);
    }
  };

  return (
    <ul className={`flex flex-col gap-4 ${className}`}>
      {/* chaves e return: antes de desenhar, calculamos o isOpen (como na 13-4) */}
      {items.map((item, index) => {
        // a posição desta pergunta está na lista? então está aberta
        const isOpen = openIndexes.includes(index);

        return (
          <li
            key={item.pergunta}
            className="bg-lilac text-primary-dark rounded-2xl shadow-card"
          >
            {/* h3: abaixo do h2 "Perguntas frequentes"; quem usa leitor de tela pode pular de pergunta em pergunta pelos títulos */}
            <h3>
              <button
                type="button"
                onClick={() => toggle(index)}
                aria-expanded={isOpen}
                className="w-full flex items-center justify-between gap-4 p-5 text-left cursor-pointer rounded-2xl font-display text-lg font-semibold focus-visible:outline-2 focus-visible:outline-highlight"
              >
                {item.pergunta}
                {/* ternário: aberta → rotate-180; fechada → nenhuma classe */}
                <ChevronDown
                  aria-hidden="true"
                  className={`shrink-0 transition-transform motion-reduce:transition-none ${isOpen ? "rotate-180" : ""}`}
                />
              </button>
            </h3>

            {/* dois && seguidos: só desenha se estiver aberta E tiver resposta */}
            {isOpen && item.resposta && (
              <p className="px-5 pb-5">{item.resposta}</p>
            )}
          </li>
        );
      })}
    </ul>
  );
};
export default FAQ;
