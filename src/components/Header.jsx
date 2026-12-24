
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X, ChevronRight } from "lucide-react";

const enlaces = [
  { nombre: "Inicio", ruta: "/" },
  { nombre: "Nosotros", ruta: "/nosotros" },
  { nombre: "Programas", ruta: "/programas" },
  { nombre: "Admisión", ruta: "/admision" },
  { nombre: "Servicios", ruta: "/servicios" },
  { nombre: "Licenciamiento", ruta: "/licenciamiento" },
  { nombre: "Transparencia", ruta: "/transparencia" },
  { nombre: "Noticias", ruta: "/noticias" },
  { nombre: "Contacto", ruta: "/contacto" },
];

function Header() {
  const [menuAbierto, setMenuAbierto] = useState(false);

  const cerrarMenu = () => setMenuAbierto(false);

  return (
    <>
      <div className="topbar">
        <div className="topbar-contenido">
          <span>
            Instituto de Educación Superior Tecnológico Público
          </span>
          <span>Paucar del Sarasara - Ayacucho, Perú</span>
        </div>
      </div>

      <header className="header">
        <div className="header-contenido">
          <NavLink
            to="/"
            className="logo-instituto"
            onClick={cerrarMenu}
            aria-label="Ir al inicio"
          >
            <div className="logo-icono">
              <img
                src="/imagenes/logo-instituto.png"
                alt="Logotipo del IESTP Paucar del Sarasara"
              />
            </div>

            <div className="logo-texto">
              <strong>IESTP PAUCAR DEL SARASARA</strong>
              <small>Educación Superior Tecnológica</small>
            </div>
          </NavLink>

          <button
            type="button"
            className="menu-movil"
            onClick={() => setMenuAbierto((abierto) => !abierto)}
            aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuAbierto}
            aria-controls="navegacion-principal"
          >
            {menuAbierto ? <X size={27} /> : <Menu size={27} />}
          </button>

          <nav
            id="navegacion-principal"
            className={`navegacion ${
              menuAbierto ? "navegacion-abierta" : ""
            }`}
            aria-label="Navegación principal"
          >
            {enlaces.map((enlace) => (
              <NavLink
                key={enlace.ruta}
                to={enlace.ruta}
                end={enlace.ruta === "/"}
                onClick={cerrarMenu}
                className={({ isActive }) =>
                  isActive ? "nav-enlace activo" : "nav-enlace"
                }
              >
                {enlace.nombre}
              </NavLink>
            ))}

            <NavLink
              to="/admision"
              className="boton-header"
              onClick={cerrarMenu}
            >
              Postula ahora <ChevronRight size={17} />
            </NavLink>
          </nav>
        </div>
      </header>
    </>
  );
}

export default Header;
