
import {
  GraduationCap,
  Target,
  Eye,
  Heart,
  Users,
  BookOpen,
  Award
} from "lucide-react";

function Nosotros() {
  return (
    <main className="pagina-interior">

      <section className="pagina-interior-banner">
        <span>IESTP PAUCAR DEL SARASARA</span>
        <h1>Conócenos</h1>
        <p>
          Formamos profesionales técnicos comprometidos con
          el desarrollo de nuestra provincia y de Ayacucho.
        </p>
      </section>

      <section className="pagina-interior-contenido">

        <div className="nosotros-introduccion">
          <GraduationCap size={48} />
          <h2>¿Quiénes somos?</h2>
          <p>
            Somos una institución de educación superior tecnológica
            orientada a brindar formación profesional técnica,
            promoviendo el aprendizaje, la innovación y el desarrollo
            de capacidades para el mundo laboral.
          </p>
        </div>

        <div className="nosotros-tarjetas">

          <article className="nosotros-tarjeta">
            <Target size={35} />
            <h2>Nuestra misión</h2>
            <p>
              Brindar formación profesional técnica de calidad,
              basada en valores y competencias que contribuyan
              al desarrollo de nuestra sociedad.
            </p>
          </article>

          <article className="nosotros-tarjeta">
            <Eye size={35} />
            <h2>Nuestra visión</h2>
            <p>
              Ser una institución reconocida por su formación
              tecnológica, calidad educativa y compromiso
              con nuestra comunidad.
            </p>
          </article>

        </div>

        <div className="nosotros-valores">
          <h2>Nuestros valores</h2>

          <div className="valores-grid">
            <div>
              <Heart size={28} />
              <h3>Respeto</h3>
            </div>

            <div>
              <Users size={28} />
              <h3>Responsabilidad</h3>
            </div>

            <div>
              <BookOpen size={28} />
              <h3>Compromiso</h3>
            </div>

            <div>
              <Award size={28} />
              <h3>Excelencia</h3>
            </div>
          </div>
        </div>

      </section>
    </main>
  );
}

export default Nosotros;
