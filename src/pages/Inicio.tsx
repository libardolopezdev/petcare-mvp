import { Link } from 'react-router-dom'

export function Inicio() {
  return (
    <section className="encabezado-pagina">
      <div className="encabezado-pagina__textos">
        <h1>Hola, Laura.</h1>
        <p className="texto-secundario">Busca un servicio para tu mascota y resérvalo en pocos pasos.</p>
      </div>
      <Link className="boton boton--principal" to="/buscar">Buscar un servicio</Link>
    </section>
  )
}
