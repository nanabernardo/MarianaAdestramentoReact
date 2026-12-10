import Button from "../components/Button";
import SectionHeader from "../components/SectionHeader";
import { links } from "../data/contato";
import { FaWhatsapp } from "react-icons/fa";
import emailjs from "@emailjs/browser";
import { useState } from "react";
import SocialMediaIcons from "../components/SocialMediaIcons";
import CaoEmail from "../assets/caoEmail.webp";

const Contato = () => {
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    mensagem: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    emailjs
      .send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          user_name: formData.nome,
          user_email: formData.email,
          message: formData.mensagem,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      )
      .then((response) => {
        alert("Mensagem enviada com sucesso!");
        setFormData({ nome: "", email: "", mensagem: "" });
        console.log("Success", response.status, response.text);
      })
      .catch((error) => {
        alert("Erro ao enviar mensagem. Tente novamente.");
        console.log("failed", error);
      });
  };

  return (
    <section className="p-6 py-16 text-white">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          as="h1"
          title="Vamos conversar?"
          subtitle="Escolha o jeito mais fácil para você."
          className="mb-10"
        />

        {/* celular: uma coluna; md: duas. auto_1fr: a sobra de altura fica na 2ª linha */}
        <div className="grid md:grid-cols-2 md:grid-rows-[auto_1fr] gap-8 items-start">
          {/* card do WhatsApp */}
          <div className="bg-primary-dark rounded-3xl p-8 flex flex-col items-center gap-4 text-center shadow-card">
            <img
              src={CaoEmail}
              alt="Ilustração de um cachorro de fones de ouvido digitando no computador"
              className="w-48 h-48 rounded-full object-cover"
            />
            <h2 className="font-display text-2xl font-semibold text-highlight">
              "Prefere o WhatsApp?
            </h2>
            <Button href={links.whatsapp}>
              <FaWhatsapp aria-hidden="true" />
              Chamar no WhatsApp
            </Button>
          </div>

          {/* formulário: no md, ocupa as duas linhas da 2º coluna */}
          <form
            onSubmit={handleSubmit}
            className="md:row-span-2 flex flex-col gap-4 "
          >
            <input
              type="text"
              name="nome"
              value={formData.nome}
              onChange={handleChange}
              placeholder="Seu nome"
              required
              className="p-2 rounded-xl border text-white"
            ></input>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Seu e-mail"
              required
              className="p-2 rounded-xl border text-white"
            ></input>
            <textarea
              name="mensagem"
              value={formData.mensagem}
              onChange={handleChange}
              placeholder="Sua mensagem"
              className="p-2 rounded-xl text-white border"
            />
            <Button type="submit">Enviar</Button>
          </form>

          {/* Icones de redes sociais fixos */}
          <SocialMediaIcons className="justify-center" />
        </div>
      </div>
    </section>
  );
};

export default Contato;
