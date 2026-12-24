
import {
  Monitor,
  HeartPulse,
  GraduationCap,
  Clock,
  ArrowRight
} from "lucide-react";

import { Link } from "react-router-dom";

const programas = [
  {
    nombre: "Desarrollo de Sistemas de Información",
    imagen:
      "https://iestpsarasara.edu.pe/wp-content/uploads/2026/08/dsi-804x1024.png",
    alt: "Estudiantes trabajando en el laboratorio de cómputo",
    descripcion:
      "Aprende a analizar procesos, desarrollar programas y diseñar soluciones tecnológicas para las organizaciones.",
    duracion: "3 años (6 semestres)",
    Icono: Monitor
  },
  {
    nombre: "Enfermería Técnica",
    imagen:
      "https://iestpsarasara.edu.pe/wp-content/uploads/2026/08/710745911_911426135313931_7209934853971078358_n-1024x768.jpg",
    alt: "Actividad académica institucional de estudiantes",
    descripcion:
      "Fórmate para brindar cuidados integrales, promover la salud y apoyar la prevención de enfermedades.",
    duracion: "3 años",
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
            Dos programas de estudio con una duración de tres años,
            orientados a la formación de profesionales técnicos.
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
      </section>
    </main>
  );
}

export default Programas;
