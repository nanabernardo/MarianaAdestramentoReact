import BelaDora from "../assets/Bela_Dora_2011.webp";
import { FaWhatsapp } from "react-icons/fa";
import PageHero from "../components/PageHero";
import Button from "../components/Button";
import SectionHeader from "../components/SectionHeader";
import FAQ from "../components/FAQ";
import DifferentialsBar from "../components/DifferentialsBar";
import { links } from "../data/contato";
import { perguntasFrequentes } from "../data/faq";
import { historia } from "../data/historia";
import { diferenciais } from "../data/diferenciais";

const Home = () => {
  return (
    <>
      {/* abertura: o mesmo PageHero das outras páginas */}
      <PageHero
        eyebrow="Mariana Bernardo Adestramento"
        title="Seu melhor amigo com mais qualidade de vida"
        text="Adestramento, socialização e consulta comportamental para você e seu cão viverem melhor juntos"
        image={BelaDora}
        imageAlt="Mariana sentada na grama do parque entre a Bela e a Dora, duas cadelas pretas de porte grande"
        imageAspect="aspect-square" // a foto é deitada: no 4/5 as cadelas das pontas seriam cortadas
      >
        <Button to="/contato">Agendar visita</Button>
        <Button href={links.whatsapp} variant="outline">
          <FaWhatsapp aria-hidden="true" />
          Chamar no WhatsApp
        </Button>
      </PageHero>

      {/* =====Diferenciais===== */}
      <DifferentialsBar items={diferenciais} />

      {/* =======Minha história (provisório: vira o "Sobre mim" na 18d)====== */}
      <section className="px-6 py-16">
        <div className="max-w-3xl mx-auto flex flex-col gap-4 text-lg text-white">
          <SectionHeader title="Minha história" className="mb-6" />
          {/* um <p> para cada parágrado da lista */}
          {historia.map((paragrafo) => (
            <p key={paragrafo} className="leading-relaxed">
              {paragrafo}
            </p>
          ))}
        </div>
      </section>

      {/* =======Perguntas frequentes======= */}
      <section className="px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <SectionHeader title="Perguntas frequentes" className="mb-10" />
          <FAQ items={perguntasFrequentes} />
        </div>
      </section>
    </>
  );
};

export default Home;
