import { FaWhatsapp } from "react-icons/fa";
import { useLocation } from "react-router-dom";
import {
  linkWhatsapp,
  mensagemPadrao,
  mensagemPorPagina,
} from "../data/contato";

// Botão redondo preso no canto da tela, igual em todas as páginas.
// É um <a> (e não um <button>) porque abrir o WhatsApp é ir para OUTRO site.
const WhatsAppButton = () => {
  // NOVO: o endereço atual. Usar o useLocation faz o botão redesenhar
  // a cada troca de página (sem ele, ficaria com a mensagem da 1ª página).
  const { pathname } = useLocation();

  // NOVO: procura a frase da página pela chave; se não achar (undefined),
  // o ?? usa a mensagem padrão. Valor calculado, sem estado.
  const mensagem = mensagemPorPagina[pathname] ?? mensagemPadrao;

  return (
    <a
      href={linkWhatsapp(mensagem)} // NOVO: mensagem no lugar de mensagemPadrao
      target="_blank"
      rel="noopener noreferrer"
      // não há texto visível: o aria-label é o nome que o leitor de tela anuncia
      aria-label="Conversar no WhatsApp"
      // fixed: preso à janela, não à página
      // z-30: acima do conteúdo, mas ABAIXO do véu do menu (z-40) e do Lightbox (z-50)
      // md:right: no computador, o botão fica na margem, fora do conteúdo.
      // 82rem = 72rem (max-w-6xl do conteúdo) + 2 × 5rem (3.5rem do botão + 1.5rem de folga).
      // Quando a margem é menor que isso, o max() garante 1.5rem da borda.
      className="fixed bottom-4 right-4 md:bottom-6 md:right-[max(1.5rem,calc((100vw_-_82rem)/2))] z-30 flex size-14 items-center justify-center rounded-full bg-highlight text-ink shadow-card hover:bg-hoverbtn focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-highlight"
    >
      {/*  o ícone é só enfeite: quem nomeia o link é o aria-label */}
      <FaWhatsapp aria-hidden="true" className="size-7" />
    </a>
  );
};

export default WhatsAppButton;
