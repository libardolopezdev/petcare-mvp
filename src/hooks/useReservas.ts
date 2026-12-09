import { useCallback, useState } from 'react'
import type { Franja, Mascota, Proveedor, Reserva } from '../types'
import { FRANJAS } from '../services/datosIniciales'
import { obtenerProveedor } from '../services/proveedoresService'
import { listarMascotas, listarReservas } from '../services/reservasService'

export interface ReservaDetallada {
  reserva: Reserva
  proveedor?: Proveedor
  franja?: Franja
  mascota?: Mascota
}

function detallar(): ReservaDetallada[] {
  const mascotas = listarMascotas()
  return listarReservas()
    .map((reserva) => ({
      reserva,
      proveedor: obtenerProveedor(reserva.proveedorId),
      franja: FRANJAS.find((f) => f.id === reserva.franjaId),
      mascota: mascotas.find((m) => m.id === reserva.mascotaId),
    }))
    .sort((a, b) => b.reserva.creadaEn.localeCompare(a.reserva.creadaEn))
}

// Reservas del propietario con los datos del proveedor, horario y mascota.
export function useReservas() {
  const [reservas, setReservas] = useState<ReservaDetallada[]>(detallar)
  const recargar = useCallback(() => setReservas(detallar()), [])
  return { reservas, recargar }
}
