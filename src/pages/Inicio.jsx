
import {
  ArrowRight,
 
  GraduationCap,
  Monitor,
  HeartPulse,

  FileText,
  Library,
  Users,
  Laptop,
  Award,
  CalendarDays,
  ClipboardCheck,
  MapPin,
  Clock,
  Mail,
  ChevronRight
} from "lucide-react";

import { Link } from "react-router-dom";

const imagenes = {
  estudiantes:
    "https://iestpsarasara.edu.pe/wp-content/uploads/2026/08/596106713_754567897666423_1383744753031404768_n-1024x577.jpg",
  sistemas:
    "https://iestpsarasara.edu.pe/wp-content/uploads/2026/08/710745911_911426135313931_7209934853971078358_n-1024x768.jpg"
};

const plataformas = [
  {
    nombre: "Plataforma 365",
    descripcion: "Correo y herramientas digitales",
    icono: Laptop,
    enlace: "https://www.microsoft365.com/"
  },
  {
    nombre: "Biblioteca",
    descripcion: "Recursos de consulta académica",
    icono: Library,
    enlace: "https://iestpsarasara.edu.pe/biblioteca/"
  },
  {
    nombre: "Estudiante",
    descripcion: "Acceso al sistema académico",
    icono: GraduationCap,
    enlace: "https://intranet.iestpsarasara.edu.pe/"
  },
  {
    nombre: "Docente",
    descripcion: "Acceso para docentes",
    icono: Users,
    enlace: "https://intranet.iestpsarasara.edu.pe/"
  }
];

const informacionAcademica = [
  {
    nombre: "Cronograma",
    descripcion: "Consulta las fechas y actividades del periodo académico.",
    icono: CalendarDays,
    enlace: "https://iestpsarasara.edu.pe/calendario-academico/"
  },
  {
    nombre: "TUPA",
    descripcion: "Consulta los procedimientos y derechos administrativos.",
    icono: FileText,
    enlace: "https://iestpsarasara.edu.pe/tupa/"
  },
  {
    nombre: "Requisitos",
    descripcion: "Conoce los documentos para tus trámites.",
    icono: ClipboardCheck,
    enlace: "https://iestpsarasara.edu.pe/admision-2025/"
  }
];

function Inicio() {
  return (
    <main className="pagina-inicio">

      {/* PORTADA PRINCIPAL */}
      <section className="hero-institucional">
        <div className="hero-fondo"></div>

        <div className="hero-contenido">
          <span className="hero-etiqueta">
            INSTITUTO DE EDUCACIÓN SUPERIOR LICENCIADO
          </span>

          <h1>
            Construye tu futuro
            <br />
            profesional con nosotros
          </h1>

          <p>
            En solo tres años, obtén tu título profesional y prepárate
            para destacar en el mundo laboral.
          </p>

          <div className="hero-botones">
            <Link to="/nosotros" className="boton-dorado">
              Conoce el instituto <ArrowRight size={18} />
            </Link>

            <Link to="/admision" className="boton-transparente">
              Postula ahora
            </Link>
          </div>
        </div>
      </section>

      {/* AVISO DE ADMISIÓN */}
      <section className="admision-destacada">
        <div className="admision-texto">
          <span>PROCESO ABIERTO</span>
          <h2>Admisión 2027</h2>
          <p>
            Da el primer paso hacia tu futuro profesional.
            Estudia una carrera técnica con formación práctica.
          </p>
        </div>

        <div className="admision-pasos">
          <div>
            <strong>01</strong>
            <span>Inscríbete y separa tu vacante</span>
          </div>
          <div>
            <strong>02</strong>
            <span>Rinde el examen de admisión</span>
          </div>
          <div>
            <strong>03</strong>
            <span>Matricúlate y empieza a estudiar</span>
          </div>
        </div>

        <Link to="/admision" className="boton-admision-inicio">
          Ver requisitos <ArrowRight size={17} />
        </Link>
      </section>

{/* PROGRAMAS DE ESTUDIO */}
<section className="seccion-inicio programas-inicio">
  <div className="encabezado-seccion">
    <span>NUESTRA OFERTA ACADÉMICA</span>
    <h2>Dos programas de estudio, tres años</h2>
    <p>
      Prepárate profesionalmente y desarrolla tus habilidades
      con una formación técnica.
    </p>
  </div>

  <div className="programas-inicio-grid">
    <article className="programa-inicio-card">
      <img
        className="programa-inicio-imagen"
        src="https://iestpsarasara.edu.pe/wp-content/uploads/2026/08/710745911_911426135313931_7209934853971078358_n-1024x768.jpg"
        alt="Grupo de estudiantes del instituto"
        loading="lazy"
      />

      <div className="programa-inicio-contenido">
        <div className="programa-icono">
          <Monitor size={38} />
        </div>
        <span>PROGRAMA DE ESTUDIO</span>
        <h2>Enfermería Técnica</h2>
        <p>
          Aprende programación, desarrollo de aplicaciones,
          bases de datos y soluciones tecnológicas.
        </p>
        <Link to="/programas" className="boton-dorado">
          Conocer el programa
          <ArrowRight size={18} />
        </Link>
      </div>
    </article>

    <article className="programa-inicio-card">
      <img
        className="programa-inicio-imagen"
        src="https://iestpsarasara.edu.pe/wp-content/uploads/2026/08/dsi-804x1024.png"
        alt="Estudiantes realizando una práctica de atención en salud"
        loading="lazy"
      />

      <div className="programa-inicio-contenido">
        <div className="programa-icono">
          <HeartPulse size={38} />
        </div>
        <span>PROGRAMA DE ESTUDIO</span>
        <h2>Desarrollo de Sistemas de Información</h2>
        <p>
          Desarrolla habilidades para brindar atención integral
          y apoyar los servicios de salud.
        </p>
        <Link to="/programas" className="boton-dorado">
          Conocer el programa
          <ArrowRight size={18} />
        </Link>
      </div>
    </article>
  </div>
</section>


      {/* PLATAFORMAS VIRTUALES */}
      <section className="plataformas-inicio">
        <div className="encabezado-seccion">
          <span>RECURSOS DIGITALES</span>
          <h2>Nuestras plataformas virtuales</h2>
          <p>Accesos rápidos para nuestra comunidad educativa.</p>
        </div>

        <div className="plataformas-grid">
          {plataformas.map((plataforma) => {
            const Icono = plataforma.icono;

            return (
              <a
                href={plataforma.enlace}
                target="_blank"
                rel="noreferrer"
                className="plataforma-card"
                key={plataforma.nombre}
              >
                <Icono size={32} />
                <h3>{plataforma.nombre}</h3>
                <p>{plataforma.descripcion}</p>
                <span>Ingresar <ArrowRight size={16} /></span>
              </a>
            );
          })}
        </div>
      </section>

      {/* GALERÍA INSTITUCIONAL */}
      <section className="seccion-inicio galeria-inicio">
        <div className="encabezado-seccion">
          <span>CONOCE NUESTRA COMUNIDAD</span>
          <h2>Experiencia institucional</h2>
          <p>Conoce algunas imágenes de nuestra comunidad educativa.</p>
        </div>

        <div className="galeria-grid">
          <img
            src={imagenes.estudiantes}
            alt="Estudiantes del IESTP Paucar del Sarasara"
          />
          <img
            src={imagenes.sistemas}
            alt="Actividades institucionales"
          />
        </div>
      </section>

      {/* LICENCIAMIENTO */}
      <section className="licenciamiento-inicio">
        <div className="licenciamiento-icono">
          <Award size={65} />
        </div>

        <div className="licenciamiento-texto">
          <span>RECONOCIMIENTO INSTITUCIONAL</span>
          <h2>¡Licenciamiento institucional obtenido!</h2>

          <p>
            El Instituto de Educación Superior Tecnológico Público
            Paucar del Sarasara obtuvo su licenciamiento institucional
            mediante la Resolución Ministerial N.° 352-2026-MINEDU.
          </p>

          <Link to="/licenciamiento">
            Más información <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* ESTUDIA CON NOSOTROS */}
      <section className="estudia-inicio">
        <span>ESTUDIA CON NOSOTROS</span>
        <h2>Construye el futuro profesional que sueñas</h2>
        <p>
          Elige entre nuestros programas de estudio y prepárate
          para contribuir al desarrollo de tu comunidad.
        </p>
        <Link to="/admision">
          ¡Postula ahora! <ArrowRight size={18} />
        </Link>
      </section>

      {/* INFORMACIÓN ACADÉMICA */}
      <section className="seccion-inicio academica-inicio">
        <div className="encabezado-seccion">
          <span>INFORMACIÓN INSTITUCIONAL</span>
          <h2>Información académica</h2>
          <p>Consulta los procesos y documentos institucionales.</p>
        </div>

        <div className="academica-grid">
          {informacionAcademica.map((item) => {
            const Icono = item.icono;

            return (
              <a
                href={item.enlace}
                target="_blank"
                rel="noreferrer"
                className="academica-card"
                key={item.nombre}
              >
                <Icono size={35} />
                <h3>{item.nombre}</h3>
                <p>{item.descripcion}</p>
                <span>Consultar <ChevronRight size={17} /></span>
              </a>
            );
          })}
        </div>
      </section>

      {/* PRESENTACIÓN DEL INSTITUTO */}
      <section className="seccion-inicio sobre-inicio">
        <div className="sobre-imagen">
          <img
            src={imagenes.estudiantes}
            alt="Comunidad educativa del instituto"
          />
        </div>

        <div className="sobre-texto">
          <span>SOBRE NOSOTROS</span>
          <h2>Conociendo nuestro instituto</h2>

          <p>
            El Instituto de Educación Superior Tecnológico Público
            Paucar del Sarasara está comprometido con la formación
            de profesionales técnicos competentes, responsables
            y comprometidos con el desarrollo de nuestra región.
          </p>

          <Link to="/nosotros">
            Conoce más <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* CONTACTO */}
      <section className="contacto-resumen">
        <div>
          <MapPin size={30} />
          <h3>Dirección</h3>
          <p>Jr. Cáceres N.º 985, Pausa, Ayacucho, Perú.</p>
        </div>

        <div>
          <Clock size={30} />
          <h3>Horario de atención</h3>
          <p>Lunes a viernes, de 8:00 a. m. a 4:00 p. m.</p>
        </div>

        <div>
          <Mail size={30} />
          <h3>Correo institucional</h3>
          <p>iestpsarasara@gmail.com</p>
        </div>
      </section>

    </main>
  );
}

export default Inicio;
