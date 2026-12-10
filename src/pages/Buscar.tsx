
import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { Categoria } from '../types'
import {
  listarProveedores,
  NOMBRES_CATEGORIA,
} from '../services/proveedoresService'
import { formatearPrecio } from '../services/formato'
import '../styles/buscar.css'

const CATEGORIAS: (Categoria | 'todas')[] = [
  'todas',
  'veterinaria',
  'peluqueria',
  'paseos',
  'guarderia',
]

export function Buscar() {
  const [texto, setTexto] = useState('')
  const [categoria, setCategoria] =
    useState<Categoria | 'todas'>('todas')
  const [barrio, setBarrio] = useState('')
  const [precioMaximo, setPrecioMaximo] = useState(100000)
  const [valoracion, setValoracion] = useState(0)

  const barrios = [
    ...new Set(listarProveedores().map((p) => p.barrio)),
  ].sort()

  const proveedores = listarProveedores({
    texto,
    categoria,
  }).filter((proveedor) => {
    return (
      (barrio === '' || proveedor.barrio === barrio) &&
      proveedor.precio <= precioMaximo &&
      proveedor.calificacion >= valoracion
    )
  })

  function limpiarFiltros() {
    setTexto('')
    setCategoria('todas')
    setBarrio('')
    setPrecioMaximo(100000)
    setValoracion(0)
  }

  return (
    <section className="busqueda">
      <div className="encabezado-pagina">
        <div className="encabezado-pagina__textos">
          <h1>Buscar servicios</h1>
          <p className="texto-secundario">
            Encuentra el servicio ideal para tu mascota.
          </p>
        </div>
      </div>

      <div className="busqueda__buscador">
        <input
          type="search"
          aria-label="Buscar por nombre o barrio"
          placeholder="Buscar por nombre o barrio..."
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
        />
      </div>

      <div className="busqueda__categorias">
        {CATEGORIAS.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={categoria === item}
            className={`busqueda__categoria ${
              categoria === item ? 'activa' : ''
            }`}
            onClick={() => setCategoria(item)}
          >
            {item === 'todas'
              ? 'Todos'
              : NOMBRES_CATEGORIA[item]}
          </button>
        ))}
      </div>

      <div className="busqueda__contenido">
        <aside className="busqueda__filtros">
          <div className="busqueda__filtros-titulo">
            <h2>Filtros</h2>
            <button
              type="button"
              className="busqueda__limpiar"
              onClick={limpiarFiltros}
            >
              Limpiar filtros
            </button>
          </div>

          <div className="busqueda__campo">
            <label htmlFor="filtro-barrio">
              Ubicación
            </label>
            <select
              id="filtro-barrio"
              value={barrio}
              onChange={(e) => setBarrio(e.target.value)}
            >
              <option value="">Todos los barrios</option>
              {barrios.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="busqueda__campo">
            <label htmlFor="filtro-precio">
              Precio máximo
            </label>
            <input
              id="filtro-precio"
              type="range"
              min={0}
              max={100000}
              step={5000}
              value={precioMaximo}
              onChange={(e) =>
                setPrecioMaximo(Number(e.target.value))
              }
            />
            <span className="texto-secundario">
              Hasta {formatearPrecio(precioMaximo)}
            </span>
          </div>

          <div className="busqueda__campo">
            <label htmlFor="filtro-valoracion">
              Valoración mínima
            </label>
            <select
              id="filtro-valoracion"
              value={valoracion}
              onChange={(e) =>
                setValoracion(Number(e.target.value))
              }
            >
              <option value={0}>Todas</option>
              <option value={4}>4 estrellas o más</option>
              <option value={4.5}>4.5 estrellas o más</option>
              <option value={4.8}>4.8 estrellas o más</option>
            </select>
          </div>
        </aside>

        <div className="busqueda__resultados">
          <p
            className="texto-secundario"
            aria-live="polite"
          >
            {proveedores.length}{' '}
            {proveedores.length === 1
              ? 'servicio encontrado'
              : 'servicios encontrados'}
          </p>

          {proveedores.length === 0 ? (
            <div className="busqueda__sin-resultados">
              <h2>No encontramos servicios</h2>
              <p>
                Intenta cambiar los filtros o realizar
                una nueva búsqueda.
              </p>
              <button
                type="button"
                className="boton boton--principal"
                onClick={limpiarFiltros}
              >
                Limpiar filtros
              </button>
            </div>
          ) : (
            proveedores.map((proveedor) => (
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
                    {proveedor.barrio} · ★{' '}
                    {proveedor.calificacion}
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
            ))
          )}
        </div>
      </div>
    </section>
  )
}
