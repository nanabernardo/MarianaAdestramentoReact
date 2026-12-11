import Button from "../components/Button";
import SectionHeader from "../components/SectionHeader";
import { links } from "../data/contato";
import { FaWhatsapp } from "react-icons/fa";
import emailjs from "@emailjs/browser";
import { useState } from "react";
import SocialMediaIcons from "../components/SocialMediaIcons";
import CaoEmail from "../assets/caoEmail.webp";
import usePageTitle from "../hooks/usePageTitle";

// Devolve um objeto só com os campos que têm erro: { nome: "...", email: "..."}
// Objeto vazio = tudo certo.
const validate = (dados) => {
  const erros = {};

  if (!dados.nome.trim()) erros.nome = "Digite o seu nome";

  if (!dados.email.trim()) {
    erros.email = "Digite seu email";
  } else if (!/^\S+@\S+\.\S+$/.test(dados.email)) {
    erros.email = "Digite um e-maill válido, como nome@email.com";
  }

  if (!dados.mensagem.trim()) erros.mensagem = "Escreva a sua mensagem";

  return erros;
};

const Contato = () => {
  usePageTitle("Contato");
  
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    mensagem: "",
  });
  const [errors, setErrors] = useState({});
  // "idle" | "enviando" | "sucesso" | "erro"
  const [status, setStatus] = useState("idle");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: "" }); // o erro do campo some quando a pessoa volta a digitar
    if (status === "sucesso" || status === "erro") setStatus("idle");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const novosErros = validate(formData);
    setErrors(novosErros);

    const camposComErro = Object.keys(novosErros);
    if (camposComErro.length > 0) {
      // as chaves (nome, email, mensagem) são iguais aos ids dos campos
      document.getElementById(camposComErro[0])?.focus();
      return;
    }

    setStatus("enviando");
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
      .then(() => {
        setStatus("sucesso");
        setFormData({ nome: "", email: "", mensagem: "" });
      })
      .catch(() => {
        setStatus("erro");
      });
  };

  // classe do campo: borda vermelha e mais grossa quando há erro
  const classeCampo = (campo) =>
    `p-3 rounded-xl bg-white text-ink border ${errors[campo] ? "border-danger border-2" : "border-primary-dark"}`;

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
              Prefere o WhatsApp?
            </h2>
            <Button href={links.whatsapp}>
              <FaWhatsapp aria-hidden="true" />
              Chamar no WhatsApp
            </Button>
          </div>

          {/* formulário: no md, ocupa as duas linhas da 2º coluna */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="md:row-span-2 bg-lilac text-primary-dark rounded-3xl p-8 flex flex-col gap-4 shadow-card"
          >
            <h2 className="font-display text-2xl font-semibold">
              Enviar mensagem
            </h2>
            <div className="flex flex-col gap-1">
              <label htmlFor="nome" className="font-semibold">
                Nome
              </label>
              <input
                id="nome"
                type="text"
                name="nome"
                value={formData.nome}
                onChange={handleChange}
                aria-invalid={Boolean(errors.nome)}
                aria-describedby={errors.nome ? "nome-erro" : undefined}
                className={classeCampo("nome")}
              />
              {errors.nome && (
                <p id="nome-erro" className="text-danger font-semibold">
                  {errors.nome}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="email" className="font-semibold">
                E-mail
              </label>
              <input
                id="email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "email-erro" : undefined}
                className={classeCampo("email")}
              />
              {errors.email && (
                <p id="email-erro" className="text-danger font-semibold">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="mensagem" className="font-semibold">
                Mensagem
              </label>
              <textarea
                id="mensagem"
                name="mensagem"
                rows={5}
                value={formData.mensagem}
                onChange={handleChange}
                aria-invalid={Boolean(errors.mensagem)}
                aria-describedby={errors.mensagem ? "mensagem-erro" : undefined}
                className={classeCampo("mensagem")}
              />
              {errors.mensagem && (
                <p id="mensagem-erro" className="text-danger font-semibold">
                  {errors.mensagem}
                </p>
              )}
            </div>

            <Button
              type="submit"
              disabled={status === "enviando"}
              className="border-2 border-transparent hover:border-primary-dark disabled:opacity-60"
            >
              {status === "enviando" ? "Enviando..." : "Enviar"}
            </Button>

            {/* a região fica sempre na tela; o leitor de tela anuncia o texto quando ele entra */}
            <div aria-live="polite">
              {status === "sucesso" && (
                <p className="font-semibold">Mensagem enviada com sucesso!</p>
              )}
              {status === "erro" && (
                <p className="text-danger font-semibold">
                  Não foi possível enviar. Tente de novo ou chame no WhatsApp.
                </p>
              )}
            </div>
          </form>

          {/* Icones de redes sociais fixos */}
          <SocialMediaIcons className="justify-center" />
        </div>
      </div>
    </section>
  );
};

export default Contato;
