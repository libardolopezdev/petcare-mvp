import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { AppRoutes } from '../../App'

// Prueba de integración: recorre el proceso completo de solicitar una reserva
// con las pantallas, el hook y el servicio reales, sin simular nada.
function renderizarApp(ruta: string) {
  return render(
    <MemoryRouter initialEntries={[ruta]}>
      <AppRoutes />
    </MemoryRouter>,
  )
}

describe('Integración: solicitar una reserva (HU001)', () => {
  it('la reserva creada aparece en Mis reservas como pendiente', async () => {
    // Arrange
    const usuario = userEvent.setup()
    renderizarApp('/reservar/andres-rojas')

    // Act
    await usuario.selectOptions(screen.getByLabelText('Mascota'), 'luna')
    await usuario.click(screen.getByRole('button', { name: '9:00 a. m.' }))
    await usuario.click(screen.getByRole('button', { name: 'Solicitar reserva' }))

    // Assert
    expect(screen.getByRole('heading', { name: 'Mis reservas' })).toBeInTheDocument()
    const reservas = screen.getAllByRole('listitem').filter((item) => item.classList.contains('ticket'))
    expect(reservas).toHaveLength(1)
    expect(within(reservas[0]).getByText('Andrés Rojas')).toBeInTheDocument()
    expect(within(reservas[0]).getByText(/9:00 a\. m\. · Luna/)).toBeInTheDocument()
    expect(within(reservas[0]).getByText(/pendiente/i)).toBeInTheDocument()
  })

  it('el horario reservado queda ocupado para la siguiente solicitud', async () => {
    // Arrange
    const usuario = userEvent.setup()
    const { unmount } = renderizarApp('/reservar/andres-rojas')
    await usuario.selectOptions(screen.getByLabelText('Mascota'), 'milo')
    await usuario.click(screen.getByRole('button', { name: '3:00 p. m.' }))
    await usuario.click(screen.getByRole('button', { name: 'Solicitar reserva' }))
    unmount()

    // Act
    renderizarApp('/reservar/andres-rojas')

    // Assert
    expect(screen.getByRole('button', { name: '3:00 p. m., ocupado' })).toBeDisabled()
  })
})

describe('Integración: de la búsqueda a la reserva (HU003 y HU001)', () => {
  it('busca un paseador, elige horario en el detalle y la reserva queda pendiente', async () => {
    // Arrange
    const usuario = userEvent.setup()
    renderizarApp('/buscar')

    // Act: buscar y abrir el detalle
    const tarjeta = screen.getByRole('heading', { name: 'Andrés Rojas' }).closest('article')!
    await usuario.click(within(tarjeta).getByRole('link', { name: 'Ver horarios' }))

    // Act: elegir el horario en el detalle y pasar al formulario
    await usuario.click(screen.getByRole('button', { name: '9:00 a. m.' }))
    await usuario.click(screen.getByRole('link', { name: 'Solicitar reserva' }))

    // Assert: el horario elegido sigue seleccionado
    expect(screen.getByRole('heading', { name: 'Reservar con Andrés Rojas' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '9:00 a. m.' })).toHaveAttribute('aria-pressed', 'true')

    // Act: elegir la mascota y enviar
    await usuario.selectOptions(screen.getByLabelText('Mascota'), 'luna')
    await usuario.click(screen.getByRole('button', { name: 'Solicitar reserva' }))

    // Assert: la reserva aparece en Mis reservas
    expect(screen.getByRole('heading', { name: 'Mis reservas' })).toBeInTheDocument()
    expect(screen.getByText(/9:00 a\. m\. · Luna/)).toBeInTheDocument()
  })
})
