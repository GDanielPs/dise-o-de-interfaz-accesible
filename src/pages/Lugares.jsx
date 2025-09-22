import basilica from "../images/basilica.jpg";
import calicanto from "../images/calicanto.jpg";
import paramo from "../images/paramo.jpg";

export default function Lugares() {
  return (
    <section aria-labelledby="titulo-lugares">
      <h1 id="titulo-lugares">Lugares Turísticos</h1>
      <p>
        Monguí cuenta con sitios turísticos que combinan historia, religión y naturaleza.
      </p>

      <article>
        <h2>Basilica de Nuestra Señora de Monguí</h2>
        <img
          src={basilica}
          alt="Basílica de Nuestra Señora de Monguí con su fachada colonial"
          width="500"
        />
        <p>Iglesia colonial con gran valor histórico y religioso.</p>
      </article>

      <article>
        <h2>Puentecito de Calicanto</h2>
        <img
          src={calicanto}
          alt="Puente de piedra de Calicanto construido en el siglo XVII"
          width="500"
        />
        <p>Construido en el siglo XVII por los franciscanos.</p>
      </article>

      <article>
        <h2>Páramo de Ocetá</h2>
        <img
          src={paramo}
          alt="Paisaje del Páramo de Ocetá con frailejones y montañas"
          width="500"
        />
        <p>Considerado uno de los páramos más bellos del mundo.</p>
      </article>
    </section>
  );
}
