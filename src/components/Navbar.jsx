import { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-green-700 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo / Nombre */}
          <div className="flex-shrink-0 text-xl font-bold">
            Monguí 🌿
          </div>

          {/* Menú desktop */}
          <div className="hidden md:flex space-x-6">
            <Link to="/" className="hover:text-yellow-300 focus:outline-none focus:ring-2 focus:ring-yellow-400">
              Inicio
            </Link>
            <Link to="/lugares" className="hover:text-yellow-300 focus:outline-none focus:ring-2 focus:ring-yellow-400">
              Lugares
            </Link>
            <Link to="/festividades" className="hover:text-yellow-300 focus:outline-none focus:ring-2 focus:ring-yellow-400">
              Festividades
            </Link>
            <Link to="/contacto" className="hover:text-yellow-300 focus:outline-none focus:ring-2 focus:ring-yellow-400">
              Contacto
            </Link>
          </div>

          {/* Botón menú móvil */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="focus:outline-none focus:ring-2 focus:ring-yellow-400"
              aria-label="Abrir menú de navegación"
            >
              {/* Icono hamburguesa */}
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                  d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Menú móvil desplegable */}
      {isOpen && (
        <div className="md:hidden bg-green-800 px-4 py-3 space-y-2">
          <Link to="/" className="block hover:text-yellow-300">Inicio</Link>
          <Link to="/lugares" className="block hover:text-yellow-300">Lugares</Link>
          <Link to="/festividades" className="block hover:text-yellow-300">Festividades</Link>
          <Link to="/contacto" className="block hover:text-yellow-300">Contacto</Link>
        </div>
      )}
    </nav>
  );
}
