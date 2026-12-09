import { act, renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { crearReserva } from '../services/reservasService'
import { useReservas } from './useReservas'

describe('useReservas', () => {
  it('recarga las reservas después de crear una', () => {
    const { result } = renderHook(() => useReservas())
    expect(result.current.reservas).toHaveLength(0)
    crearReserva({ proveedorId: 'andres-rojas', franjaId: 'andres-rojas-2026-12-19-09:00', mascotaId: 'luna' })
    act(() => result.current.recargar())
    expect(result.current.reservas[0].proveedor?.nombre).toBe('Andrés Rojas')
  })
})
