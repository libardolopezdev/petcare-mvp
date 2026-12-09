import { act, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import { crearReserva } from '../services/reservasService'
import { MisReservas } from './MisReservas'

function renderizar(state?: unknown) {
  return render(
    <MemoryRouter initialEntries={[{ pathname: '/reservas', state }]}>
      <MisReservas />
    </MemoryRouter>,
  )
}

describe('MisReservas', () => {
  it('muestra un mensaje cuando no hay reservas', () => {
    renderizar()
    expect(screen.getByText(/Todavía no tienes reservas/)).toBeInTheDocument()
  })

  it('lista las reservas con su estado', () => {
    crearReserva({ proveedorId: 'andres-rojas', franjaId: 'andres-rojas-2026-12-19-09:00', mascotaId: 'luna' })
    renderizar()
    expect(screen.getByText('Andrés Rojas')).toBeInTheDocument()
    expect(screen.getByText(/9:00 a\. m\. · Luna · \$25\.000/)).toBeInTheDocument()
    expect(screen.getByText('Pendiente')).toHaveClass('chip--pendiente')
  })

  it('tolera reservas con datos que ya no existen', () => {
    localStorage.setItem('petcare.reservas', JSON.stringify([
      { id: 'r1', proveedorId: 'x', franjaId: 'y', mascotaId: 'z', estado: 'rechazada', creadaEn: '2026-12-01' },
      { id: 'r2', proveedorId: 'x', franjaId: 'y', mascotaId: 'z', estado: 'atendida', creadaEn: '2026-12-02' },
    ]))
    renderizar()
    expect(screen.getAllByText('Proveedor no disponible')).toHaveLength(2)
    expect(screen.getAllByText('Horario no disponible')).toHaveLength(2)
    expect(screen.getByText('Rechazada')).toBeInTheDocument()
  })

  it('muestra el aviso de confirmación y lo oculta después', () => {
    vi.useFakeTimers()
    renderizar({ mensaje: 'Solicitud enviada.' })
    expect(screen.getByRole('status')).toHaveTextContent('Solicitud enviada.')
    act(() => vi.advanceTimersByTime(4000))
    expect(screen.getByRole('status')).toHaveTextContent('')
    vi.useRealTimers()
  })
})
