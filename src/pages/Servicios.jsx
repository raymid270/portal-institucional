
import {
  Monitor,
  BookOpen,
  GraduationCap,
  FileText,
  ExternalLink,
  Users
} from "lucide-react";

const servicios = [
  {
    icono: BookOpen,
    titulo: "Biblioteca institucional",
    descripcion: "Espacio de consulta y recursos para apoyar el aprendizaje."
  },
  {
    icono: Monitor,
    titulo: "Aula virtual",
    descripcion: "Herramientas digitales de apoyo a las actividades académicas."
  },
  {
    icono: GraduationCap,
    titulo: "Información académica",
    descripcion: "Orientación sobre programas y actividades de formación."
  },
  {
    icono: FileText,
    titulo: "Trámites documentarios",
    descripcion: "Información sobre solicitudes y documentos institucionales."
  },
  {
    icono: Users,
    titulo: "Atención al estudiante",
    descripcion: "Orientación para los integrantes de nuestra comunidad educativa."
  },
  {
    icono: ExternalLink,
    titulo: "Plataformas digitales",
    descripcion: "Acceso a herramientas y recursos institucionales."
  }
];

function Servicios() {
  return (
    <main className="pagina-interior">
      <section className="pagina-interior-banner">
        <span>IESTP PAUCAR DEL SARASARA</span>
        <h1>Servicios institucionales</h1>
        <p>
          Conoce los servicios y recursos disponibles
          para nuestra comunidad educativa.
        </p>
      </section>

      <section className="pagina-interior-contenido">
        <div className="nosotros-introduccion">
          <GraduationCap size={48} />
          <h2>Servicios para nuestros estudiantes</h2>
          <p>
            Trabajamos para brindar orientación y recursos
            que acompañen tu formación profesional.
          </p>
        </div>

        <div className="nosotros-tarjetas">
          {servicios.map((servicio, index) => {
            const Icono = servicio.icono;

            return (
              <article className="nosotros-tarjeta" key={index}>
                <Icono size={35} />
                <h2>{servicio.titulo}</h2>
                <p>{servicio.descripcion}</p>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}

export default Servicios;
