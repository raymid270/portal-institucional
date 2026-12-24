
import {
  Newspaper,
  CalendarDays,
  Megaphone,
} from "lucide-react";

const noticias = [
  {
    categoria: "INSTITUCIONAL",
    fecha: "Comunicado institucional",
    titulo: "Información y actividades de nuestra institución",
    descripcion:
      "Conoce las novedades, actividades y comunicados de la comunidad educativa."
  },
  {
    categoria: "ACADÉMICO",
    fecha: "Información académica",
    titulo: "Actividades de formación profesional",
    descripcion:
      "Conoce las actividades relacionadas con el aprendizaje y la formación técnica."
  },
  {
    categoria: "ADMISIÓN",
    fecha: "Información para postulantes",
    titulo: "Proceso de admisión",
    descripcion:
      "Consulta las publicaciones oficiales dirigidas a los futuros estudiantes."
  }
];

function Noticias() {
  return (
    <main className="pagina-interior">
      <section className="pagina-interior-banner">
        <span>IESTP PAUCAR DEL SARASARA</span>
        <h1>Noticias y comunicados</h1>
        <p>
          Mantente informado sobre las novedades,
          actividades y anuncios institucionales.
        </p>
      </section>

      <section className="pagina-interior-contenido">
        <div className="nosotros-introduccion">
          <Newspaper size={48} />
          <h2>Actualidad institucional</h2>
          <p>
            Este espacio reúne las noticias y publicaciones
            de interés para nuestra comunidad educativa.
          </p>
        </div>

        <div className="nosotros-tarjetas">
          {noticias.map((noticia, index) => (
            <article className="nosotros-tarjeta" key={index}>
              <Megaphone size={35} />
              <span>{noticia.categoria}</span>
              <h2>{noticia.titulo}</h2>
              <p>{noticia.descripcion}</p>
              <div className="programa-detalle">
                <CalendarDays size={17} />
                {noticia.fecha}
              </div>
            </article>
          ))}
        </div>

        <div className="nosotros-valores">
          <h2>Comunicados oficiales</h2>
          <p>
            Las noticias y fechas deberán actualizarse
            con información confirmada por la institución.
          </p>
        </div>
      </section>
    </main>
  );
}

export default Noticias;
