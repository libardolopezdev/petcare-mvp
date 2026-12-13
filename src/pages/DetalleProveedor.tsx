
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { SelectorFranjas } from '../components/SelectorFranjas'
import {
  obtenerProveedor,
  listarFranjas,
  NOMBRES_CATEGORIA,
} from '../services/proveedoresService'
import {
  formatearPrecio,
  formatearFecha,
  formatearHora,
} from '../services/formato'
import { franjaOcupada } from '../services/reservasService'
import '../styles/detalleProveedor.css'

export function DetalleProveedor() {
  const { id = '' } = useParams()
  const proveedor = obtenerProveedor(id)
  const [franjaId, setFranjaId] = useState('')

  if (!proveedor) {
    return (
      <div className="detalle__vacio">
        <h1>Proveedor no encontrado</h1>
        <p>No encontramos el proveedor solicitado.</p>
        <Link
          className="boton boton--principal"
          to="/buscar"
        >
          Volver a la búsqueda
        </Link>
      </div>
    )
  }

  const franjas = listarFranjas(proveedor.id)

  const disponibles = franjas.filter(
    (franja) => !franjaOcupada(franja.id)
  )

  const franjaSeleccionada = disponibles.find(
    (franja) => franja.id === franjaId
  )

  const fecha = franjas[0]?.fecha

  return (
    <section className="detalle">
      <div className="encabezado-pagina">
        <div className="encabezado-pagina__textos">
          <h1>Detalle del proveedor</h1>
          <p className="texto-secundario">
            Conoce el servicio y consulta sus horarios.
          </p>
        </div>

        <Link
          className="boton boton--secundario"
          to="/buscar"
        >
          Volver a la búsqueda
        </Link>
      </div>

      <article className="detalle__caja">
        <div className="detalle__perfil">
          <div
            className="detalle__foto"
            aria-hidden="true"
          >
            🐾
          </div>

          <div>
            <h2 className="detalle__nombre">
              {proveedor.nombre}
            </h2>

            <p className="detalle__categoria">
              {NOMBRES_CATEGORIA[proveedor.categoria]}
            </p>

            <p className="texto-secundario">
              {proveedor.barrio} · ★{' '}
              {proveedor.calificacion}
            </p>
          </div>
        </div>

        <div className="detalle__descripcion">
          <h3>Sobre el proveedor</h3>
          <p>{proveedor.descripcion}</p>
        </div>
      </article>

      <article className="detalle__caja">
        <h2>Servicio ofrecido</h2>

        <div className="detalle__servicio">
          <div>
            <h3>{proveedor.servicio}</h3>
            <p className="texto-secundario">
              Duración: {proveedor.duracionMinutos} minutos
            </p>
          </div>

          <strong className="detalle__precio">
            {formatearPrecio(proveedor.precio)}
          </strong>
        </div>
      </article>

      <article className="detalle__caja">
        <h2 id="detalle-horarios">
          Horarios disponibles
        </h2>

        {fecha && (
          <p className="texto-secundario">
            {formatearFecha(fecha)}
          </p>
        )}

        <p className="detalle__contador">
          {disponibles.length} de {franjas.length}{' '}
          horarios disponibles
        </p>

        {franjas.length > 0 && (
          <SelectorFranjas
            franjas={franjas}
            ocupada={franjaOcupada}
            seleccionada={franjaId}
            onSeleccionar={setFranjaId}
            etiquetaId="detalle-horarios"
          />
        )}

        <div className="detalle__leyenda">
          <span>
            <i className="detalle__indicador detalle__indicador--libre" />
            Disponible
          </span>

          <span>
            <i className="detalle__indicador detalle__indicador--seleccionado" />
            Seleccionado
          </span>

          <span>
            <i className="detalle__indicador detalle__indicador--ocupado" />
            Ocupado
          </span>
        </div>

        {franjaSeleccionada && (
          <p className="detalle__seleccion" role="status">
            Horario seleccionado:{' '}
            {formatearHora(franjaSeleccionada.hora)}
          </p>
        )}

        {disponibles.length > 0 ? (
          <div className="detalle__acciones">
            <Link
              className="boton boton--principal"
              to={
                franjaSeleccionada
                  ? `/reservar/${proveedor.id}?franja=${franjaSeleccionada.id}`
                  : `/reservar/${proveedor.id}`
              }
            >
              Solicitar reserva
            </Link>

            <p className="texto-secundario">
              Podrás confirmar el horario y elegir
              tu mascota en el siguiente paso.
            </p>
          </div>
        ) : (
          <p className="detalle__aviso">
            Este proveedor no tiene horarios disponibles
            actualmente.
          </p>
        )}
      </article>
    </section>
  )
}
