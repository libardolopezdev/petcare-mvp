
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, describe, expect, it, vi } from 'vitest'
import * as reservasService from '../services/reservasService'
import * as proveedoresService from '../services/proveedoresService'
import { DetalleProveedor } from './DetalleProveedor'

function renderizar(id = 'andres-rojas') {
  return render(
    <MemoryRouter initialEntries={[`/proveedor/${id}`]}>
      <Routes>
        <Route
          path="/proveedor/:id"
          element={<DetalleProveedor />}
        />
        <Route
          path="/buscar"
          element={<h1>Página de búsqueda</h1>}
        />
        <Route
          path="/reservar/:id"
          element={<h1>Página de reserva</h1>}
        />
      </Routes>
    </MemoryRouter>,
  )
}

afterEach(() => {
  vi.restoreAllMocks()
})

describe('Detalle del proveedor (HU003)', () => {
  it('pasa el horario elegido al formulario de reserva', async () => {
    // Arrange
    const usuario = userEvent.setup()
    renderizar()

    // Act
    await usuario.click(screen.getByRole('button', { name: '9:00 a. m.' }))

    // Assert
    expect(screen.getByRole('link', { name: 'Solicitar reserva' })).toHaveAttribute(
      'href',
      '/reservar/andres-rojas?franja=andres-rojas-2026-12-19-09:00',
    )
  })

  it('muestra correctamente la información del proveedor', () => {
    renderizar()

    expect(
      screen.getByRole('heading', { name: 'Andrés Rojas' })
    ).toBeInTheDocument()

    expect(screen.getByText('Paseos')).toBeInTheDocument()
    expect(screen.getByText(/Chapinero/)).toBeInTheDocument()
    expect(screen.getByText('Paseo de 1 hora')).toBeInTheDocument()
    expect(screen.getByText('Duración: 60 minutos')).toBeInTheDocument()
    expect(screen.getByText(/Paseador con 5 años de experiencia/)).toBeInTheDocument()
  })

  it('muestra la cantidad de horarios disponibles', () => {
    renderizar()

    expect(
      screen.getByText('3 de 6 horarios disponibles')
    ).toBeInTheDocument()
  })

  it('deshabilita los horarios ocupados', () => {
    renderizar()

    expect(
      screen.getByRole('button', { name: '7:00 a. m., ocupado' })
    ).toBeDisabled()

    expect(
      screen.getByRole('button', { name: '8:00 a. m., ocupado' })
    ).toBeDisabled()

    expect(
      screen.getByRole('button', { name: '10:00 a. m., ocupado' })
    ).toBeDisabled()

    expect(
      screen.getByRole('button', { name: '9:00 a. m.' })
    ).toBeEnabled()
  })

  it('permite seleccionar un horario disponible', async () => {
    const usuario = userEvent.setup()
    renderizar()

    const horario = screen.getByRole('button', {
      name: '9:00 a. m.',
    })

    await usuario.click(horario)

    expect(horario).toHaveAttribute('aria-pressed', 'true')

    expect(
      screen.getByRole('status')
    ).toHaveTextContent('Horario seleccionado: 9:00 a. m.')
  })

  it('permite cambiar el horario seleccionado', async () => {
    const usuario = userEvent.setup()
    renderizar()

    const primerHorario = screen.getByRole('button', {
      name: '9:00 a. m.',
    })

    const segundoHorario = screen.getByRole('button', {
      name: '3:00 p. m.',
    })

    await usuario.click(primerHorario)
    await usuario.click(segundoHorario)

    expect(primerHorario).toHaveAttribute('aria-pressed', 'false')
    expect(segundoHorario).toHaveAttribute('aria-pressed', 'true')

    expect(
      screen.getByRole('status')
    ).toHaveTextContent('Horario seleccionado: 3:00 p. m.')
  })

  it('permite navegar al formulario de reserva', async () => {
    const usuario = userEvent.setup()
    renderizar()

    const enlace = screen.getByRole('link', {
      name: 'Solicitar reserva',
    })

    expect(enlace).toHaveAttribute('href', '/reservar/andres-rojas')

    await usuario.click(enlace)

    expect(
      screen.getByRole('heading', { name: 'Página de reserva' })
    ).toBeInTheDocument()
  })

  it('permite regresar a la búsqueda', async () => {
    const usuario = userEvent.setup()
    renderizar()

    await usuario.click(
      screen.getByRole('link', { name: 'Volver a la búsqueda' })
    )

    expect(
      screen.getByRole('heading', { name: 'Página de búsqueda' })
    ).toBeInTheDocument()
  })

  it('muestra la información de otro proveedor', () => {
    renderizar('clinica-huellitas')

    expect(
      screen.getByRole('heading', {
        name: 'Clínica Veterinaria Huellitas',
      })
    ).toBeInTheDocument()

    expect(screen.getByText('Consulta general')).toBeInTheDocument()

    expect(
      screen.getByText('6 de 6 horarios disponibles')
    ).toBeInTheDocument()
  })

  it('muestra un mensaje cuando el proveedor no existe', () => {
    renderizar('no-existe')

    expect(
      screen.getByRole('heading', { name: 'Proveedor no encontrado' })
    ).toBeInTheDocument()

    expect(
      screen.getByRole('link', { name: 'Volver a la búsqueda' })
    ).toHaveAttribute('href', '/buscar')
  })

  it('impide solicitar una reserva cuando todos los horarios están ocupados', () => {
    vi.spyOn(reservasService, 'franjaOcupada')
      .mockReturnValue(true)

    renderizar()

    expect(
      screen.getByText('0 de 6 horarios disponibles')
    ).toBeInTheDocument()

    expect(
      screen.getByText(/Este proveedor no tiene horarios disponibles/)
    ).toBeInTheDocument()

    expect(
      screen.queryByRole('link', { name: 'Solicitar reserva' })
    ).not.toBeInTheDocument()
  })

  it('maneja proveedores que no tienen franjas registradas', () => {
    vi.spyOn(proveedoresService, 'listarFranjas')
      .mockReturnValue([])

    renderizar()

    expect(
      screen.getByText('0 de 0 horarios disponibles')
    ).toBeInTheDocument()

    expect(
      screen.queryByRole('group', { name: 'Horarios disponibles' })
    ).not.toBeInTheDocument()

    expect(
      screen.queryByRole('link', { name: 'Solicitar reserva' })
    ).not.toBeInTheDocument()
  })
})
