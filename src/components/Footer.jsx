
import {
  MapPin,
  Mail,
  GraduationCap,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-contenido">
        <div className="footer-institucion">
          <div className="footer-logo">
            <GraduationCap size={35} />

            <div>
              <strong>IESTP PAUCAR DEL SARASARA</strong>
              <small>
                Instituto de Educación Superior Tecnológico Público
              </small>
            </div>
          </div>

          <p>
            Formando profesionales técnicos comprometidos con el desarrollo
            de nuestra provincia y de la región Ayacucho.
          </p>
        </div>

        <div className="footer-enlaces">
          <h3>Enlaces institucionales</h3>
          <Link to="/nosotros">Nosotros</Link>
          <Link to="/programas">Programas de estudio</Link>
          <Link to="/admision">Admisión</Link>
          <Link to="/licenciamiento">Licenciamiento</Link>
          <Link to="/transparencia">Transparencia</Link>
          <Link to="/noticias">Noticias</Link>
        </div>

        <div className="footer-contacto">
          <h3>Contáctanos</h3>

          <p>
            <MapPin size={17} />
            Jr. Cáceres N.º 985, Pausa, Ayacucho
          </p>

          <p>
            <Mail size={17} />
            iestpsarasara@gmail.com
          </p>
        </div>
      </div>

      <div className="footer-inferior">
        <p>
          © 2026 IESTP Paucar del Sarasara. Todos los derechos reservados.
        </p>

        <Link to="/">
          Volver al inicio <ArrowRight size={15} />
        </Link>
      </div>
    </footer>
  );
}

export default Footer;
