
import { Link } from 'react-router-dom'
import {
  listarProveedores,
  NOMBRES_CATEGORIA,
} from '../services/proveedoresService'
import { formatearPrecio } from '../services/formato'

export function Buscar() {
  const proveedores = listarProveedores()

  return (
    <section>
      <div className="encabezado-pagina">
        <div className="encabezado-pagina__textos">
          <h1>Buscar servicios</h1>
          <p className="texto-secundario">
            Encuentra el servicio ideal para tu mascota.
          </p>
        </div>
      </div>

      <p className="texto-secundario">
        {proveedores.length} servicios encontrados
      </p>

      <div style={{ display: 'grid', gap: '16px', marginTop: '16px' }}>
        {proveedores.map((proveedor) => (
          <article
            className="tarjeta-proveedor"
            key={proveedor.id}
          >
            <div
              className="tarjeta-proveedor__foto"
              aria-hidden="true"
            >
              🐾
            </div>

            <div>
              <h2 className="tarjeta-proveedor__nombre">
                {proveedor.nombre}
              </h2>

              <p className="tarjeta-proveedor__categoria">
                {NOMBRES_CATEGORIA[proveedor.categoria]}
              </p>

              <p className="tarjeta-proveedor__detalle">
                {proveedor.barrio} · ★ {proveedor.calificacion}
              </p>

              <p>{proveedor.servicio}</p>

              <p>
                <strong>
                  {formatearPrecio(proveedor.precio)}
                </strong>
              </p>
            </div>

            <Link
              className="boton boton--principal"
              to={`/proveedor/${proveedor.id}`}
            >
              Ver horarios
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}
