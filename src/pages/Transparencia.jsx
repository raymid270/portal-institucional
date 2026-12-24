
import {
  FileText,
  FolderOpen,
  ClipboardList,
  Scale,
  Download
} from "lucide-react";

const documentos = [
  {
    icono: FileText,
    titulo: "Documentos de gestión",
    descripcion: "Instrumentos y documentos de gestión institucional."
  },
  {
    icono: FolderOpen,
    titulo: "Información institucional",
    descripcion: "Información general y organización de la institución."
  },
  {
    icono: ClipboardList,
    titulo: "Informes y actividades",
    descripcion: "Información sobre actividades y acciones institucionales."
  },
  {
    icono: Scale,
    titulo: "Normativas",
    descripcion: "Normas y disposiciones relacionadas con la institución."
  }
];

function Transparencia() {
  return (
    <main className="pagina-interior">
      <section className="pagina-interior-banner">
        <span>IESTP PAUCAR DEL SARASARA</span>
        <h1>Portal de transparencia</h1>
        <p>
          Información institucional disponible para
          nuestra comunidad educativa y ciudadanía.
        </p>
      </section>

      <section className="pagina-interior-contenido">
        <div className="nosotros-introduccion">
          <Scale size={48} />
          <h2>Transparencia institucional</h2>
          <p>
            Promovemos el acceso a la información,
            la responsabilidad y la gestión transparente.
          </p>
        </div>

        <div className="nosotros-tarjetas">
          {documentos.map((documento, index) => {
            const Icono = documento.icono;

            return (
              <article className="nosotros-tarjeta" key={index}>
                <Icono size={35} />
                <h2>{documento.titulo}</h2>
                <p>{documento.descripcion}</p>
                <span className="programa-detalle">
                  <Download size={17} />
                  Documentación institucional
                </span>
              </article>
            );
          })}
        </div>

        <div className="nosotros-valores">
          <h2>Acceso a la información</h2>
          <p>
            Los documentos deberán publicarse con sus
            respectivas fuentes y fechas de actualización.
          </p>
        </div>
      </section>
    </main>
  );
}

export default Transparencia;
