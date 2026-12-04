// Perguntas frequentes: cada pergunta abre e fecha a sua resposta.
// Nesta versão quem abre e fecha é o próprio HTML (<details>), sem estado.
import { ChevronDown } from "lucide-react";

const FAQ = ({
  items, // lista de { pergunta, resposta }
  className = "max-w-3xl mx-auto", // largura; quem usa pode trocar
}) => {
  return (
    <div className={`flex flex-col gap-4 ${className}`}>
      {items.map((item) => (
        // details: a caixa que abre e fecha sozinha.
        // group: deixa os filhos reagirem ao estado dele (group-open:)
        <details
          key={item.pergunta}
          className="group bg-lilac text-primary-dark rounded-2xl shadow-card"
        >
          {/* summary: a parte sempre visível. list-none e o
              [&::-webkit-details-marker]:hidden tiram o triângulo
              padrão do navegador, porque a seta é nossa */}
          <summary className="flex items-center justify-between gap-4 p-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden rounded-2xl font-display text-lg font-semibold focus-visible:outline-2 focus-visible:outline-highlight">
            {item.pergunta}
            {/* group-open: com o details aberto, a seta vira para cima.
                motion-reduce: quem pediu "reduzir movimento" vê a troca sem giro */}
            <ChevronDown
              aria-hidden="true"
              className="shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none"
            />
          </summary>
          {item.resposta && <p className="px-5 pb-5">{item.resposta}</p>}
        </details>
      ))}
    </div>
  );
};
export default FAQ;
