import { describe, expect, it } from 'vitest'
import {
  crearReserva,
  ErrorReserva,
  franjaOcupada,
  listarMascotas,
  listarReservas,
} from './reservasService'

const LIBRE = 'andres-rojas-2026-12-19-09:00'
const OCUPADA = 'andres-rojas-2026-12-19-07:00'

describe('reservasService (HU001)', () => {
  it('crea una reserva pendiente y la guarda', () => {
    // Arrange
    const datos = { proveedorId: 'andres-rojas', franjaId: LIBRE, mascotaId: 'luna' }
    // Act
    const reserva = crearReserva(datos)
    // Assert
    expect(reserva.estado).toBe('pendiente')
    expect(listarReservas()).toHaveLength(1)
    expect(franjaOcupada(LIBRE)).toBe(true)
  })

  it('no deja reservar sin mascota', () => {
    expect(() => crearReserva({ proveedorId: 'andres-rojas', franjaId: LIBRE, mascotaId: '' }))
      .toThrow('Selecciona una mascota.')
  })

  it('no deja reservar sin horario', () => {
    expect(() => crearReserva({ proveedorId: 'andres-rojas', franjaId: '', mascotaId: 'luna' }))
      .toThrow('Selecciona un horario.')
  })

  it('no deja reservar una franja ocupada', () => {
    expect(() => crearReserva({ proveedorId: 'andres-rojas', franjaId: OCUPADA, mascotaId: 'luna' }))
      .toThrow(ErrorReserva)
  })

  it('no deja reservar la misma franja dos veces', () => {
    const datos = { proveedorId: 'andres-rojas', franjaId: LIBRE, mascotaId: 'luna' }
    crearReserva(datos)
    expect(() => crearReserva(datos)).toThrow('Ese horario ya no está disponible. Elige otro.')
  })

  it('rechaza un horario de otro proveedor', () => {
    expect(() => crearReserva({ proveedorId: 'paola-mendez', franjaId: LIBRE, mascotaId: 'luna' }))
      .toThrow('El horario no pertenece a este proveedor.')
  })

  it('una reserva rechazada libera la franja', () => {
    localStorage.setItem('petcare.reservas', JSON.stringify([
      { id: 'r1', proveedorId: 'andres-rojas', franjaId: LIBRE, mascotaId: 'luna', estado: 'rechazada', creadaEn: '' },
    ]))
    expect(franjaOcupada(LIBRE)).toBe(false)
  })

  it('lista las mascotas del propietario', () => {
    expect(listarMascotas().map((m) => m.nombre)).toEqual(['Luna', 'Milo'])
  })
})
