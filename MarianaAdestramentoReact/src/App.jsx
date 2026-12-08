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
      <ScrollToTop />
      <Navbar />
      <main className="flex-1 bg-primary">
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
