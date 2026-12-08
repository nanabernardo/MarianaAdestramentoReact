import { Link } from "react-router-dom";

// Card de um serviço: ícone, título e descrição.
// O desenho fica aqui; os textos e o ícone vêm de src/data/servicos.js.
// Com "to", o card inteiro vira um link para outra página (usado na Home).

const ServiceCard = ({
  title,
  description,
  icon: Icon,
  as = "h3", // nivel do título, quem usa escolhe
  to, // caminho da página; sem ele, o card não é link
  className = "",
}) => {
  const Tag = as;

  // A mesma ideia do Tag: a variável guarda QUAL elemento desenhar.
  // Link é um componente (importado, sem aspas); "article" é uma tag do HTML (texto, com aspas).
  const Card = to ? Link : "article";

  // classes que só fazem sentido quando o card é clicável
  const linkClasses = to ? "transition-colors hover:bg-white" : "";
  return (
    // sem "to", o React nem escreve o atributo to no <article> (undefined não aparece)
    <Card
      to={to}
      className={`bg-lilac text-primary-dark p-6 rounded-2xl shadow-card flex flex-col gap-3 ${linkClasses} ${className}`}
    >
      {/* && : sem ícone, o quadrado laranja nem aparece */}
      {Icon && (
        <div className="size-12 rounded-xl bg-highlight flex items-center justify-center">
          {/* sem classe de cor: o ícone usa a cor do texto (ink), que vem do Card */}
          <Icon size={24} aria-hidden="true" />
        </div>
      )}
      <Tag className="font-display text-xl font-semibold">{title}</Tag>
      <p className="leading-relaxed">{description}</p>

      {/* só os cards que são link; mt-auto empurra para o fim do card */}
      {to && (
        <span className="mt-auto font-semibold">
          Saiba mais <span aria-hidden="true">→</span>
        </span>
      )}
    </Card>
  );
};

export default ServiceCard;
