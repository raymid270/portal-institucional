
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";
import WhatsApp from "./components/WhatsApp";

import Inicio from "./pages/Inicio";
import Nosotros from "./pages/Nosotros";
import Programas from "./pages/Programas";
import Admision from "./pages/Admision";
import Servicios from "./pages/Servicios";
import Licenciamiento from "./pages/Licenciamiento";
import Transparencia from "./pages/Transparencia";
import Noticias from "./pages/Noticias";
import Contacto from "./pages/Contacto";

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/nosotros" element={<Nosotros />} />
        <Route path="/programas" element={<Programas />} />
        <Route path="/admision" element={<Admision />} />
        <Route path="/servicios" element={<Servicios />} />
        <Route path="/licenciamiento" element={<Licenciamiento />} />
        <Route path="/transparencia" element={<Transparencia />} />
        <Route path="/noticias" element={<Noticias />} />
        <Route path="/contacto" element={<Contacto />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <Footer />
      <WhatsApp />
    </BrowserRouter>
  );
}

export default App;
