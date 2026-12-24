
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  GraduationCap
} from "lucide-react";

function Contacto() {
  return (
    <main className="pagina-interior">
      <section className="pagina-interior-banner">
        <span>IESTP PAUCAR DEL SARASARA</span>
        <h1>Contáctanos</h1>
        <p>
          Estamos para orientarte. Comunícate con
          nuestra institución.
        </p>
      </section>

      <section className="pagina-interior-contenido">
        <div className="nosotros-introduccion">
          <MessageCircle size={48} />
          <h2>Estamos aquí para ayudarte</h2>
          <p>
            Si deseas conocer nuestros programas de estudio,
            admisión o servicios institucionales, puedes
            comunicarte con nosotros.
          </p>
        </div>

        <div className="nosotros-tarjetas">
          <article className="nosotros-tarjeta">
            <MapPin size={35} />
            <h2>Ubicación</h2>
            <p>
              Pauza, provincia Paucar del Sara Sara,
              departamento de Ayacucho, Perú.
            </p>
          </article>

          <article className="nosotros-tarjeta">
            <Phone size={35} />
            <h2>Teléfono</h2>
            <p>
              Consulta los números oficiales de atención
              de nuestra institución.
            </p>
          </article>

          <article className="nosotros-tarjeta">
            <Mail size={35} />
            <h2>Correo electrónico</h2>
            <p>
              Consulta el correo institucional para
              realizar tus consultas.
            </p>
          </article>

          <article className="nosotros-tarjeta">
            <Clock size={35} />
            <h2>Atención</h2>
            <p>
              Consulta los horarios oficiales de
              atención al público.
            </p>
          </article>
        </div>

        <div className="nosotros-valores">
          <GraduationCap size={40} />
          <h2>IESTP Paucar del Sarasara</h2>
          <p>
            Educación tecnológica para construir
            nuevas oportunidades.
          </p>
        </div>
      </section>
    </main>
  );
}

export default Contacto;
