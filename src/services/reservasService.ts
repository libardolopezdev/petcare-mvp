import type { Mascota, NuevaReserva, Reserva } from '../types'
import { leer, guardar } from './almacenamiento'
import { FRANJAS, FRANJAS_OCUPADAS_INICIALES, MASCOTAS } from './datosIniciales'

export const CLAVE_RESERVAS = 'petcare.reservas'

export class ErrorReserva extends Error {}

export function listarReservas(): Reserva[] {
  return leer<Reserva[]>(CLAVE_RESERVAS, [])
}

export function listarMascotas(): Mascota[] {
  return MASCOTAS
}

// Una franja está ocupada si viene ocupada en los datos de prueba
// o si ya tiene una reserva que no fue rechazada.
export function franjaOcupada(franjaId: string): boolean {
  if (FRANJAS_OCUPADAS_INICIALES.includes(franjaId)) return true
  return listarReservas().some(
    (reserva) => reserva.franjaId === franjaId && reserva.estado !== 'rechazada',
  )
}

// HU001: solicitar una reserva. Valida antes de guardar.
export function crearReserva(datos: NuevaReserva): Reserva {
  if (!datos.mascotaId) throw new ErrorReserva('Selecciona una mascota.')
  if (!datos.franjaId) throw new ErrorReserva('Selecciona un horario.')

  const franja = FRANJAS.find((f) => f.id === datos.franjaId)
  if (!franja || franja.proveedorId !== datos.proveedorId) {
    throw new ErrorReserva('El horario no pertenece a este proveedor.')
  }
  if (franjaOcupada(datos.franjaId)) {
    throw new ErrorReserva('Ese horario ya no está disponible. Elige otro.')
  }

  const reserva: Reserva = {
    id: `res-${Date.now()}`,
    ...datos,
    estado: 'pendiente',
    creadaEn: new Date().toISOString(),
  }
  guardar(CLAVE_RESERVAS, [...listarReservas(), reserva])
  return reserva
}
