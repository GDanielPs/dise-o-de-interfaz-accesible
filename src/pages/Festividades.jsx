import virgen from "../images/virgen.jpg";
import balones from "../images/balones.jpg";
import semana from "../images/semana-santa.jpg";


export default function Festividades() {
  return (
    <section aria-labelledby="titulo-festividades">
      <h1 id="titulo-festividades">Festividades en Monguí</h1>
      <p>
        A lo largo del año, Monguí celebra tradiciones que reflejan su identidad cultural.
      </p>

      <ul role="list">
        <li>
          <strong>Fiestas de la Virgen de Monguí:</strong> Celebradas en julio con
          procesiones y actos religiosos.
          <img
            src={virgen}
            alt="Procesión de la Virgen de Monguí durante las festividades de julio"
            width="400"
          />
        </li>
        <li>
          <strong>Festival del Balón:</strong> Evento que resalta la producción artesanal
          de balones.
          <img
            src={balones}
            alt="Balones artesanales fabricados en Monguí exhibidos en una feria"
            width="400"
          />
        </li>
        <li>
          <strong>Semana Santa:</strong> Reconocida por sus solemnes procesiones.
          <img
            src={semana}
            alt="Procesión de Semana Santa en Monguí con antorchas de noche"
            width="400"
          />
        </li>
      </ul>
    </section>
  );
}
