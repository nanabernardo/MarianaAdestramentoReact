// Faixa escura com os diferenciais: um ícone e uma frase curta em cada item.
// O desenho fica aqui; a lista vem de quem usa (src/data/diferenciais.js).
const DifferentialsBar = ({ items, className = "" }) => {
  return (
    <section className={`bg-primary-dark px-6 py-8 ${className}`}>
      {/* 1 coluna no celular, 3 a partir de md */}
      <ul className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* icone: Icone → renomeia ao desestruturar: o JSX só trata como
            componente o que começa com letra maiúscula */}
        {items.map(({ texto, icone: Icone }) => (
          <li key={texto} className="flex items-center gap-4 text-white">
            {/* shrink-0: o ícone não amassa quando o texto quebra em duas linhas */}
            <Icone
              size={32}
              aria-hidden="true"
              className="shrink-0 text-highlight"
            />
            <span className="text-lg font-semibold">{texto}</span>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default DifferentialsBar;
