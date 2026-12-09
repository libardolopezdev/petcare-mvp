import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Aviso } from '../components/Aviso'
import { ChipEstado } from '../components/ChipEstado'
import { useReservas } from '../hooks/useReservas'
import { formatearFecha, formatearHora, formatearPrecio } from '../services/formato'

// Estado de las reservas del propietario.
export function MisReservas() {
  const { reservas } = useReservas()
  const location = useLocation()
  const mensajeInicial = (location.state as { mensaje?: string } | null)?.mensaje ?? ''
  const [mensaje, setMensaje] = useState(mensajeInicial)

  useEffect(() => {
    if (!mensaje) return
    const temporizador = setTimeout(() => setMensaje(''), 4000)
    return () => clearTimeout(temporizador)
  }, [mensaje])

  return (
    <>
      <div className="encabezado-pagina">
        <div className="encabezado-pagina__textos">
          <h1>Mis reservas</h1>
          <p className="texto-secundario">Revisa el estado de tus solicitudes.</p>
        </div>
        <Link className="boton boton--principal" to="/buscar">Buscar un servicio</Link>
      </div>

      {reservas.length === 0 ? (
        <p className="mensaje-vacio">
          Todavía no tienes reservas. Busca un servicio para tu mascota y elige un horario.
        </p>
      ) : (
        <ul className="lista" aria-label="Reservas">
          {reservas.map(({ reserva, proveedor, franja, mascota }) => (
            <li key={reserva.id} className="ticket">
              <div className="ticket__datos">
                <p className="ticket__etiqueta">{proveedor?.servicio ?? 'Servicio'}</p>
                <p><strong>{proveedor?.nombre ?? 'Proveedor no disponible'}</strong></p>
                <p className="texto-secundario">
                  {franja ? `${formatearFecha(franja.fecha)} · ${formatearHora(franja.hora)}` : 'Horario no disponible'}
                  {mascota ? ` · ${mascota.nombre}` : ''}
                  {proveedor ? ` · ${formatearPrecio(proveedor.precio)}` : ''}
                </p>
                <ChipEstado estado={reserva.estado} />
              </div>
            </li>
          ))}
        </ul>
      )}

      <Aviso mensaje={mensaje} />
    </>
  )
}
