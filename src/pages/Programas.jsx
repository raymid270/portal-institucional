
import {
  Monitor,
  HeartPulse,
  BookOpen,
  GraduationCap,
  Clock,
  ArrowRight
} from "lucide-react";

import { Link } from "react-router-dom";

const programas = [
  {
    nombre: "Desarrollo de Sistemas de Información",
    imagen:
      "https://iestpsarasara.edu.pe/wp-content/uploads/2026/08/710745911_911426135313931_7209934853971078358_n-1024x768.jpg",
    alt: "Grupo de estudiantes del programa de Desarrollo de Sistemas de Información",
    descripcion:
      "Aprende programación, desarrollo de aplicaciones, bases de datos y creación de soluciones tecnológicas.",
    duracion: "Formación profesional técnica",
    Icono: Monitor
  },
  {
    nombre: "Enfermería Técnica",
    imagen:
      "https://iestpsarasara.edu.pe/wp-content/uploads/2026/08/dsi-804x1024.png",
    alt: "Estudiantes realizando una práctica de atención en salud",
    descripcion:
      "Desarrolla conocimientos y habilidades para brindar atención integral y apoyar los servicios de salud.",
    duracion: "Formación profesional técnica",
    Icono: HeartPulse
  }
];

function Programas() {
  return (
    <main className="pagina-interior">
      <section className="pagina-interior-banner">
        <span>FORMACIÓN PROFESIONAL</span>
        <h1>Programas de estudio</h1>
        <p>
          Conoce nuestra oferta académica y prepárate
          para construir tu futuro profesional.
        </p>
      </section>

      <section className="pagina-interior-contenido">
        <div className="nosotros-introduccion">
          <GraduationCap size={48} />
          <h2>Nuestra oferta académica</h2>
          <p>
            Conoce nuestros programas de formación tecnológica
            y desarrolla competencias para el mundo laboral.
          </p>
        </div>

        <div className="programas-inicio-grid">
          {programas.map((programa) => {
            const Icono = programa.Icono;

            return (
              <article
                className="programa-inicio-card"
                key={programa.nombre}
              >
                <img
                  className="programa-inicio-imagen"
                  src={programa.imagen}
                  alt={programa.alt}
                  loading="lazy"
                />

                <div className="programa-inicio-contenido">
                  <div className="programa-icono">
                    <Icono size={38} />
                  </div>

                  <span>PROGRAMA DE ESTUDIO</span>

                  <h2>{programa.nombre}</h2>

                  <p>{programa.descripcion}</p>

                  <div className="programa-detalle">
                    <Clock size={18} />
                    <span>{programa.duracion}</span>
                  </div>

                  <Link to="/admision" className="boton-dorado">
                    Información de admisión
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        <div className="nosotros-valores">
          <BookOpen size={38} />
          <h2>Aprende y desarrolla tu talento</h2>
          <p>
            Nuestra propuesta busca fortalecer los conocimientos,
            habilidades prácticas y valores de los estudiantes.
          </p>
        </div>
      </section>
    </main>
  );
}

export default Programas;
