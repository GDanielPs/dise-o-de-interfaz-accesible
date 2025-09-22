import mapa from "../images/mapa.svg";

import { useState } from "react";

export default function Contacto() {
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const nombre = e.target.nombre.value.trim();
    const email = e.target.email.value.trim();

    if (!nombre || !email) {
      setError("Todos los campos obligatorios deben completarse.");
    } else {
      setError("");
      alert("Formulario enviado correctamente ✅");
    }
  };

  return (
    <section aria-labelledby="titulo-contacto">
      <h1 id="titulo-contacto">Contacto</h1>
      <p>Si deseas más información sobre Monguí, puedes comunicarte con nosotros:</p>

      <img
        src={mapa}
        alt="Mapa ilustrativo de la ubicación de Monguí en Boyacá"
        width="500"
      />

      {error && (
        <div role="alert" aria-live="assertive" className="text-red-600 mb-2">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} aria-label="Formulario de contacto">
        <div>
          <label htmlFor="nombre">Nombre:</label>
          <input id="nombre" name="nombre" type="text" required />
        </div>
        <div>
          <label htmlFor="email">Correo electrónico:</label>
          <input id="email" name="email" type="email" required />
        </div>
        <div>
          <label htmlFor="mensaje">Mensaje:</label>
          <textarea id="mensaje" name="mensaje" rows="4"></textarea>
        </div>
        <button type="submit">Enviar</button>
      </form>
    </section>
  );
}
