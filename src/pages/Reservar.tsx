import { useState, type FormEvent } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { SelectorFranjas } from '../components/SelectorFranjas'
import { formatearFecha, formatearPrecio } from '../services/formato'
import { listarFranjas, obtenerProveedor } from '../services/proveedoresService'
import {
  crearReserva,
  ErrorReserva,
  franjaOcupada,
  listarMascotas,
} from '../services/reservasService'

// HU001: solicitar una reserva eligiendo mascota y horario disponible.
export function Reservar() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const [parametros] = useSearchParams()
  const proveedor = obtenerProveedor(id)
  const [mascotaId, setMascotaId] = useState('')
  // Si viene del detalle con un horario elegido, se conserva cuando es de este
  // proveedor y sigue libre.
  const [franjaId, setFranjaId] = useState(() => {
    const elegida = parametros.get('franja') ?? ''
    const valida = listarFranjas(id).some((franja) => franja.id === elegida)
    return valida && !franjaOcupada(elegida) ? elegida : ''
  })
  const [error, setError] = useState('')

  if (!proveedor) {
    return (
      <p className="mensaje-vacio">
        No encontramos ese proveedor. <Link to="/buscar">Volver a la búsqueda</Link>
      </p>
    )
  }

  const franjas = listarFranjas(proveedor.id)
  const fecha = franjas[0]?.fecha
  // Mejora de la prueba de usabilidad: no se puede enviar sin mascota y horario.
  const completo = mascotaId !== '' && franjaId !== ''

  function enviar(evento: FormEvent) {
    evento.preventDefault()
    try {
      crearReserva({ proveedorId: proveedor!.id, franjaId, mascotaId })
      navigate('/reservas', {
        state: { mensaje: `Solicitud enviada. Queda pendiente hasta que ${proveedor!.nombre} la acepte.` },
      })
    } catch (e) {
      setError(e instanceof ErrorReserva ? e.message : 'No se pudo enviar la solicitud.')
      setFranjaId('')
    }
  }

  return (
    <>
      <div className="encabezado-pagina">
        <div className="encabezado-pagina__textos">
          <h1>Reservar con {proveedor.nombre}</h1>
          <p className="texto-secundario">
            {proveedor.servicio} · {formatearPrecio(proveedor.precio)} · {proveedor.barrio}
          </p>
        </div>
        <Link className="boton boton--secundario" to={`/proveedor/${proveedor.id}`}>
          Volver al detalle
        </Link>
      </div>

      <form className="caja" onSubmit={enviar} noValidate>
        <div className="campo">
          <label className="campo__etiqueta" htmlFor="mascota">Mascota</label>
          <select
            className="campo__entrada"
            id="mascota"
            value={mascotaId}
            onChange={(e) => setMascotaId(e.target.value)}
          >
            <option value="">Selecciona una mascota</option>
            {listarMascotas().map((mascota) => (
              <option key={mascota.id} value={mascota.id}>{mascota.nombre}</option>
            ))}
          </select>
        </div>

        <div className="campo">
          <p className="campo__etiqueta" id="etiqueta-horarios">
            Horarios del {fecha ? formatearFecha(fecha) : 'día'}
          </p>
          <SelectorFranjas
            franjas={franjas}
            ocupada={franjaOcupada}
            seleccionada={franjaId}
            onSeleccionar={(nueva) => {
              setFranjaId(nueva)
              setError('')
            }}
            etiquetaId="etiqueta-horarios"
          />
        </div>

        {error && <p className="campo__error" role="alert">{error}</p>}

        <button className="boton boton--principal boton--ancho" type="submit" disabled={!completo}>
          Solicitar reserva
        </button>
        {!completo && (
          <p className="texto-secundario">Elige una mascota y un horario para enviar la solicitud.</p>
        )}
      </form>
    </>
  )
}
