import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Adestramento from "./pages/Adestramento";
import Socializacao from "./pages/Socializacao";
import Consulta from "./pages/Consulta";
import Contato from "./pages/Contato";
import Pacotes from "./pages/Pacotes";
import ScrollToTop from "./components/ScrollToTop";
import NotFound from "./pages/NotFound";
import WhatsAppButton from "./components/WhatsAppButton";

function App() {
  return (
    <div className="min-h-screen bg-primary flex flex-col">
      {/* Novo: primeiro elemento do site, aparece só quando recebe foco pelo Tab */}
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-xl focus:bg-highlight focus:px-4 focus:py-2 focus:font-semibold focus:text-ink"
      >
        Pular para o conteúdo
      </a>

      <ScrollToTop />
      <Navbar />
      {/* NOVO: id e tabIndex (o resto das classes continua igual) */}
      <main id="conteudo" tabIndex={-1} className="flex-1 bg-primary">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/adestramento" element={<Adestramento />} />
          <Route path="/socializacao" element={<Socializacao />} />
          <Route path="/consulta" element={<Consulta />} />
          <Route path="/pacotes" element={<Pacotes />} />
          <Route path="/contato" element={<Contato />} />
          {/* curinga: qualquer endereço que não combinou com as rotas acima */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      {/* Fica fora do <main>: é igual em todas as páginas, como o Navbar e o Footer */}
      <WhatsAppButton />
    </div>
  );
}

export default App;
