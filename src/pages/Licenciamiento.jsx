
import {
  Award,
  FileCheck,
  ShieldCheck,
  BookOpen,
  GraduationCap
} from "lucide-react";

function Licenciamiento() {
  return (
    <main className="pagina-interior">
      <section className="pagina-interior-banner">
        <span>IESTP PAUCAR DEL SARASARA</span>
        <h1>Licenciamiento institucional</h1>
        <p>
          Información sobre calidad educativa,
          condiciones básicas y gestión institucional.
        </p>
      </section>

      <section className="pagina-interior-contenido">
        <div className="nosotros-introduccion">
          <Award size={48} />
          <h2>Compromiso con la calidad educativa</h2>
          <p>
            La calidad educativa requiere compromiso,
            organización y mejora continua de los servicios
            de formación profesional.
          </p>
        </div>

        <div className="nosotros-tarjetas">
          <article className="nosotros-tarjeta">
            <FileCheck size={35} />
            <h2>Documentación</h2>
            <p>
              Consulta los documentos institucionales
              relacionados con los procesos de calidad.
            </p>
          </article>

          <article className="nosotros-tarjeta">
            <ShieldCheck size={35} />
            <h2>Condiciones de calidad</h2>
            <p>
              Información sobre las condiciones básicas
              de calidad de la educación superior tecnológica.
            </p>
          </article>

          <article className="nosotros-tarjeta">
            <BookOpen size={35} />
            <h2>Mejora continua</h2>
            <p>
              Acciones orientadas al fortalecimiento
              de los servicios educativos.
            </p>
          </article>
        </div>

        <div className="nosotros-valores">
          <GraduationCap size={38} />
          <h2>Formación con calidad y compromiso</h2>
          <p>
            Nuestro objetivo es contribuir a una formación
            profesional técnica pertinente y de calidad.
          </p>
        </div>
      </section>
    </main>
  );
}

export default Licenciamiento;
