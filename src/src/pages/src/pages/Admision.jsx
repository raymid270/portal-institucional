
import {
  GraduationCap,
  FileText,
  CalendarDays,
  ClipboardCheck,
  ArrowRight
} from "lucide-react";

import { Link } from "react-router-dom";

function Admision() {
  return (
    <main className="pagina-interior">
      <section className="pagina-interior-banner">
        <span>IESTP PAUCAR DEL SARASARA</span>
        <h1>Admisión 2027</h1>
        <p>
          Da el primer paso hacia tu futuro profesional.
          Forma parte de nuestra comunidad educativa.
        </p>
      </section>

      <section className="pagina-interior-contenido">
        <div className="nosotros-introduccion">
          <GraduationCap size={48} />
          <h2>¡Tu futuro comienza aquí!</h2>
          <p>
            Conoce nuestros programas de estudio y prepárate
            para desarrollar tus habilidades profesionales.
          </p>
        </div>

        <div className="nosotros-tarjetas">
          <article className="nosotros-tarjeta">
            <FileText size={35} />
            <h2>Requisitos</h2>
            <p>
              Consulta los documentos y requisitos oficiales
              establecidos para el proceso de admisión.
            </p>
          </article>

          <article className="nosotros-tarjeta">
            <CalendarDays size={35} />
            <h2>Cronograma</h2>
            <p>
              Revisa las fechas oficiales de inscripción,
              evaluación y publicación de resultados.
            </p>
          </article>

          <article className="nosotros-tarjeta">
            <ClipboardCheck size={35} />
            <h2>Inscripción</h2>
            <p>
              Infórmate sobre el procedimiento oficial
              para participar en el proceso de admisión.
            </p>
          </article>
        </div>

        <div className="nosotros-valores">
          <h2>Conoce nuestros programas de estudio</h2>
          <p>
            Descubre las oportunidades de formación profesional
            que ofrece nuestra institución.
          </p>
          <Link to="/programas" className="boton-dorado">
            Ver programas de estudio <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
    );
}

export default Admision;
