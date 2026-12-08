// Dados de contato da Mariana, num lugar só.
// São informações PÚBLICAS (já aparecem no site), então ficam no código
// normalmente. O .env é só para chaves e segredos, como o EmailJS

// Número no formato internacional, só dígitos: 55(Brasil)+11(DDD)+número
export const whatsappNumero = "5511976978597";

export const links = {
  whatsapp: `https://wa.me/${whatsappNumero}`,
  facebook: "https://www.facebook.com/marianabernardo.adestradora",
  instagram: "https://www.instagram.com/mariana.adestradora/",
};

// Link do WhatsApp com uma mensagem já escrita.
// Recebe o texto e devolve o endereço pronto para um href.
// encodeURIComponent troca espaços, acentos e sinais por códigos que
// cabem num endereço (espaço vira %20, "ã" vira %C3%A3...).
export const linkWhatsapp = (mensagem) =>
  `https://wa.me/${whatsappNumero}?text=${encodeURIComponent(mensagem)}`;

// Mensagem do botão flutuante (etapa 17-1).
// Na 17-2, cada página vai ganhar a sua; esta fica como reserva.
export const mensagemPadrao =
  "Olá, Mariana! Vim pelo site e gostaria de mais informações.";

// Mensagem do botão flutuante em cada página (etapa 17-2).
// Chave = o endereço da página (pathname); valor = a frase.
// As chaves vão entre aspas porque têm "/", que não pode aparecer num nome solto.
// Página que não está aqui (Home, Contato, 404) usa a mensagemPadrao.
export const mensagemPorPagina = {
  "/adestramento":
    "Olá, Mariana! Vim pela página de Adestramento e gostaria de saber mais sobre as aulas.",
  "/socializacao":
    "Olá, Mariana! Vim pela página de Socialização e gostaria de saber mais.",
  "/consulta":
    "Olá, Mariana! Vim pela página de Consulta Comportamental e gostaria de saber mais.",
  "/pacotes":
    "Olá, Mariana! Vim pela página de Pacotes de Aulas e gostaria de saber mais sobre as aulas.",
};
