// Tipos del dominio de PetCare.
// Salen de las historias de usuario HU001 (solicitar reserva) y HU003 (buscar servicios).

export type Categoria = 'veterinaria' | 'peluqueria' | 'paseos' | 'guarderia'

export interface Proveedor {
  id: string
  nombre: string
  categoria: Categoria
  barrio: string
  servicio: string
  duracionMinutos: number
  precio: number
  calificacion: number
  descripcion: string
}

export interface Franja {
  id: string
  proveedorId: string
  fecha: string // AAAA-MM-DD
  hora: string // HH:MM, formato 24 horas
}

export interface Mascota {
  id: string
  nombre: string
  especie: 'perro' | 'gato'
  raza: string
}

export type EstadoReserva = 'pendiente' | 'confirmada' | 'rechazada' | 'atendida'

export interface Reserva {
  id: string
  proveedorId: string
  franjaId: string
  mascotaId: string
  estado: EstadoReserva
  creadaEn: string // fecha ISO
}

export interface NuevaReserva {
  proveedorId: string
  franjaId: string
  mascotaId: string
}
