import plaza from "../images/mongui-plaza.jpg";

export default function Home() {
  return (
    <section aria-labelledby="titulo-home">
      <h1 id="titulo-home">Bienvenido a Monguí</h1>
      <p>
        Monguí es un hermoso municipio de Boyacá, famoso por su arquitectura colonial,
        su producción de balones y sus paisajes naturales.
      </p>

      <img
        src={plaza}
        alt="Plaza principal de Monguí con arquitectura colonial"
        width="600"
      />

      <ul>
        <li>📍 Ubicado en la provincia de Sugamuxi.</li>
        <li>🏛️ Declarado Monumento Nacional en 1980.</li>
        <li>⚽ Reconocido como la “cuna del balón colombiano”.</li>
      </ul>
    </section>
  );
}
