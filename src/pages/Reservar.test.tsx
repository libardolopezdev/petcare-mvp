import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import * as reservasService from '../services/reservasService'
import { Reservar } from './Reservar'

function renderizar(id = 'andres-rojas', consulta = '') {
  return render(
    <MemoryRouter initialEntries={[`/reservar/${id}${consulta}`]}>
      <Routes>
        <Route path="/reservar/:id" element={<Reservar />} />
        <Route path="/reservas" element={<h1>Página de reservas</h1>} />
      </Routes>
    </MemoryRouter>,
  )
}

describe('Reservar (HU001)', () => {
  it('conserva el horario elegido en el detalle', () => {
    renderizar('andres-rojas', '?franja=andres-rojas-2026-12-19-09:00')
    expect(screen.getByRole('button', { name: '9:00 a. m.' })).toHaveAttribute('aria-pressed', 'true')
  })

  it('ignora un horario ocupado', () => {
    renderizar('andres-rojas', '?franja=andres-rojas-2026-12-19-07:00')
    expect(screen.queryByRole('button', { pressed: true })).not.toBeInTheDocument()
  })

  it('ignora un horario de otro proveedor', () => {
    renderizar('andres-rojas', '?franja=camila-torres-2026-12-19-09:00')
    expect(screen.queryByRole('button', { pressed: true })).not.toBeInTheDocument()
  })

  it('muestra el proveedor y sus horarios', () => {
    renderizar()
    expect(screen.getByRole('heading', { name: 'Reservar con Andrés Rojas' })).toBeInTheDocument()
    expect(screen.getAllByRole('button', { name: /a\. m\.|p\. m\./ })).toHaveLength(6)
  })

  it('las franjas ocupadas están deshabilitadas', () => {
    renderizar()
    expect(screen.getByRole('button', { name: '7:00 a. m., ocupado' })).toBeDisabled()
    expect(screen.getByRole('button', { name: '9:00 a. m.' })).toBeEnabled()
  })

  it('no deja enviar sin mascota y horario', async () => {
    const usuario = userEvent.setup()
    renderizar()
    const enviar = screen.getByRole('button', { name: 'Solicitar reserva' })
    expect(enviar).toBeDisabled()
    await usuario.click(screen.getByRole('button', { name: '9:00 a. m.' }))
    expect(enviar).toBeDisabled()
    await usuario.selectOptions(screen.getByLabelText('Mascota'), 'luna')
    expect(enviar).toBeEnabled()
  })

  it('crea la reserva y lleva a Mis reservas', async () => {
    // Arrange
    const usuario = userEvent.setup()
    renderizar()
    // Act
    await usuario.selectOptions(screen.getByLabelText('Mascota'), 'luna')
    await usuario.click(screen.getByRole('button', { name: '3:00 p. m.' }))
    expect(screen.getByRole('button', { name: '3:00 p. m.' })).toHaveAttribute('aria-pressed', 'true')
    await usuario.click(screen.getByRole('button', { name: 'Solicitar reserva' }))
    // Assert
    expect(screen.getByRole('heading', { name: 'Página de reservas' })).toBeInTheDocument()
    expect(reservasService.listarReservas()).toHaveLength(1)
  })

  it('muestra el error si el horario ya no está disponible', async () => {
    const usuario = userEvent.setup()
    const espia = vi.spyOn(reservasService, 'crearReserva').mockImplementation(() => {
      throw new reservasService.ErrorReserva('Ese horario ya no está disponible. Elige otro.')
    })
    renderizar()
    await usuario.selectOptions(screen.getByLabelText('Mascota'), 'luna')
    await usuario.click(screen.getByRole('button', { name: '9:00 a. m.' }))
    await usuario.click(screen.getByRole('button', { name: 'Solicitar reserva' }))
    expect(screen.getByRole('alert')).toHaveTextContent('Ese horario ya no está disponible.')
    espia.mockRestore()
  })

  it('muestra un error genérico ante un fallo inesperado', async () => {
    const usuario = userEvent.setup()
    const espia = vi.spyOn(reservasService, 'crearReserva').mockImplementation(() => {
      throw new Error('fallo')
    })
    renderizar()
    await usuario.selectOptions(screen.getByLabelText('Mascota'), 'milo')
    await usuario.click(screen.getByRole('button', { name: '9:00 a. m.' }))
    await usuario.click(screen.getByRole('button', { name: 'Solicitar reserva' }))
    expect(screen.getByRole('alert')).toHaveTextContent('No se pudo enviar la solicitud.')
    espia.mockRestore()
  })

  it('avisa si el proveedor no existe', () => {
    renderizar('no-existe')
    expect(screen.getByText(/No encontramos ese proveedor/)).toBeInTheDocument()
  })
})
