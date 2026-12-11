import { useState } from "react";
import { Quote } from "lucide-react";
import BelaDora from "../assets/Bela_Dora_2011.webp";
import EuDoraBela from "../assets/eu_Dora_Bela.webp";
import { FaWhatsapp } from "react-icons/fa";
import PageHero from "../components/PageHero";
import Button from "../components/Button";
import SectionHeader from "../components/SectionHeader";
import FAQ from "../components/FAQ";
import DifferentialsBar from "../components/DifferentialsBar";
import ServiceCard from "../components/ServiceCard";
import CTASection from "../components/CTASection";
import { links } from "../data/contato";
import { perguntasFrequentes } from "../data/faq";
import { historia, resumoHistoria } from "../data/historia";
import { diferenciais } from "../data/diferenciais";
import { servicosHome } from "../data/servicos";
import { depoimentos } from "../data/depoimentos";
import usePageTitle from "../hooks/usePageTitle";

const Home = () => {
usePageTitle();

  // a história completa começa fechada; o botão alterna entre aberta e fechada
  const [historiaAberta, setHistoriaAberta] = useState(false);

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

      {/* =====Como posso ajudar===== */}
      <section className="px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            title="Como posso ajudar?"
            subtitle="Escolha o que combina com seu cão."
            className="mb-10"
          />
          {/* ul/li: são 4 itens de uma lista; 1, 2 e 4 colunas */}
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {servicosHome.map((servico) => (
              <li key={servico.caminho}>
                {/* h-full: todos os cards da linha ficam da mesma altura */}

                <ServiceCard
                  title={servico.titulo}
                  description={servico.descricao}
                  icon={servico.icone}
                  to={servico.caminho}
                  className="h-full"
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* =======Sobre mim====== */}
      <section className="px-6 py-16">
        <div className="max-w-5xl mx-auto">
          {/* no celular, uma coluna (foto em cima); do md para cima, foto à esquerda e texto à direita */}
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <img
              src={EuDoraBela}
              alt="Mariana sorrindo, abraçada com a Bela e a Dora, suas duas cachorras de pelo preto"
              //a foto é deitada (1600x899): o 4/3 corta pouco
              className="w-full aspect-4/3 object-cover rounded-3xl shadow-card"
            />
            <div className="flex flex-col items-center md:items-start gap-6 text-lg text-white">
              {/* md:text-left vence o text-center do SectionHeader a partir do md0 */}
              <SectionHeader
                title="Prazer, sou a Mariana"
                className="md:text-left"
              />
              <p className="leading-relaxed text-center md:text-left">
                {resumoHistoria}
              </p>
              <Button
                variant="outline"
                onClick={() => setHistoriaAberta(!historiaAberta)}
                aria-expanded={historiaAberta}
              >
                {historiaAberta ? "Fechar" : "Ler minha história"}
              </Button>
            </div>
          </div>

          {/* Só desenha história completa quando historiaAberta é true */}
          {historiaAberta && (
            <div className="max-w-3xl mx-auto mt-12 flex flex-col gap-4 text-lg text-white">
              {historia.map((paragrafo) => (
                <p key={paragrafo} className="leading-relaxed">
                  {paragrafo}
                </p>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* =======Depoimentos: só aparece se a lista tiver itens====== */}
      {depoimentos.length > 0 && (
        <section className="px-6 py-16">
          <div className="max-w-6xl mx-auto">
            <SectionHeader title="O que dizem os tutores" className="mb-10" />
            {/* 1, 2, e 3 colunas */}
            <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {depoimentos.map((depoimento) => (
                // o texto é único: dois depoimentos nunca são iguais (o mesmo tutor pode ter dois)
                <li key={depoimento.texto}>
                  {/* figure: uma citação (blockquote) com a legenda de quem disse (figcaption) */}
                  <figure className="h-full bg-primary-dark text-white p-6 rounded-2xl shadow-card flex flex-col gap-4">
                    <Quote
                      size={32}
                      className="text-highlight"
                      aria-hidden="true"
                    />
                    <blockquote className="text-lg leading-relaxed">
                      {depoimento.texto}
                    </blockquote>
                    {/* mt-auto: a legenda fica no pé do card, mesmo com textos de tamanhos diferentes */}
                    <figcaption className="mt-auto font-semibold text-hoverbtn">
                      {depoimento.tutor}
                      {depoimento.cao && ` e ${depoimento.cao}`}
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* =======Perguntas frequentes======= */}
      <section className="px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <SectionHeader title="Perguntas frequentes" className="mb-10" />
          <FAQ items={perguntasFrequentes} />
          {/* chamada final: os textos padrão do CTASection servem aqui */}
          <CTASection />
        </div>
      </section>
    </>
  );
};

export default Home;
