import { useEffect } from "react";

const NOME_DO_SITE = "Mariana Bernardo Adestramento";

// Troca o título da aba. Sem argumento, usa só o nome do site (Home).
const usePageTitle = (titulo) => {
  useEffect(() => {
    document.title = titulo ? `${titulo} | ${NOME_DO_SITE}` : NOME_DO_SITE;
  }, [titulo]);
};

export default usePageTitle;
