
import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, describe, expect, it, vi } from 'vitest'
import * as reservasService from '../services/reservasService'
import { Buscar } from './Buscar'

function renderizar() {
  return render(
    <MemoryRouter initialEntries={['/buscar']}>
      <Routes>
        <Route path="/buscar" element={<Buscar />} />
        <Route
          path="/proveedor/:id"
          element={<h1>Página del proveedor</h1>}
        />
      </Routes>
    </MemoryRouter>,
  )
}

afterEach(() => {
  vi.restoreAllMocks()
})

describe('Buscar servicios (HU003)', () => {
  it('muestra los seis proveedores inicialmente', () => {
    renderizar()

    expect(
      screen.getByRole('heading', { name: 'Buscar servicios' })
    ).toBeInTheDocument()

    expect(screen.getAllByRole('article')).toHaveLength(6)
    expect(screen.getByText('6 servicios encontrados')).toBeInTheDocument()
  })

  it('permite buscar por nombre sin utilizar tildes', async () => {
    const usuario = userEvent.setup()
    renderizar()

    await usuario.type(
      screen.getByRole('searchbox'),
      'Andres'
    )

    expect(screen.getAllByRole('article')).toHaveLength(1)
    expect(screen.getByText('Andrés Rojas')).toBeInTheDocument()
    expect(screen.getByText('1 servicio encontrado')).toBeInTheDocument()
  })

  it('permite buscar por barrio', async () => {
    const usuario = userEvent.setup()
    renderizar()

    await usuario.type(
      screen.getByRole('searchbox'),
      'Usaquen'
    )

    expect(screen.getAllByRole('article')).toHaveLength(2)
    expect(screen.getByText('Paola Méndez')).toBeInTheDocument()
    expect(screen.getByText('Clínica Veterinaria Huellitas')).toBeInTheDocument()
  })

  it('filtra los proveedores por categoría', async () => {
    const usuario = userEvent.setup()
    renderizar()

    await usuario.click(
      screen.getByRole('button', { name: 'Veterinaria' })
    )

    expect(screen.getAllByRole('article')).toHaveLength(2)

    expect(
      screen.getByRole('button', { name: 'Veterinaria' })
    ).toHaveAttribute('aria-pressed', 'true')
  })

  it('filtra los proveedores por ubicación', async () => {
    const usuario = userEvent.setup()
    renderizar()

    await usuario.selectOptions(
      screen.getByLabelText('Ubicación'),
      'Chapinero'
    )

    expect(screen.getAllByRole('article')).toHaveLength(1)
    expect(screen.getByText('Andrés Rojas')).toBeInTheDocument()
  })

  it('filtra los proveedores por precio máximo', () => {
    renderizar()

    fireEvent.change(
      screen.getByRole('slider', { name: 'Precio máximo' }),
      { target: { value: '25000' } }
    )

    expect(screen.getAllByRole('article')).toHaveLength(2)
    expect(screen.getByText('Andrés Rojas')).toBeInTheDocument()
    expect(screen.getByText('Paola Méndez')).toBeInTheDocument()
  })

  it('filtra los proveedores por valoración mínima', async () => {
    const usuario = userEvent.setup()
    renderizar()

    await usuario.selectOptions(
      screen.getByLabelText('Valoración mínima'),
      '4.8'
    )

    expect(screen.getAllByRole('article')).toHaveLength(2)
    expect(screen.getByText('Andrés Rojas')).toBeInTheDocument()
    expect(screen.getByText('Clínica Veterinaria Huellitas')).toBeInTheDocument()
  })

  it('permite combinar diferentes filtros', async () => {
    const usuario = userEvent.setup()
    renderizar()

    await usuario.click(
      screen.getByRole('button', { name: 'Paseos' })
    )

    await usuario.selectOptions(
      screen.getByLabelText('Ubicación'),
      'Usaquén'
    )

    expect(screen.getAllByRole('article')).toHaveLength(1)
    expect(screen.getByText('Paola Méndez')).toBeInTheDocument()
  })

  it('muestra un mensaje cuando no existen resultados', async () => {
    const usuario = userEvent.setup()
    renderizar()

    await usuario.type(
      screen.getByRole('searchbox'),
      'proveedor inexistente'
    )

    expect(screen.queryAllByRole('article')).toHaveLength(0)

    expect(
      screen.getByRole('heading', { name: 'No encontramos servicios' })
    ).toBeInTheDocument()
  })

  it('restablece todos los filtros', async () => {
    const usuario = userEvent.setup()
    renderizar()

    await usuario.type(screen.getByRole('searchbox'), 'Andres')

    await usuario.click(
      screen.getByRole('button', { name: 'Paseos' })
    )

    await usuario.selectOptions(
      screen.getByLabelText('Ubicación'),
      'Chapinero'
    )

    fireEvent.change(
      screen.getByRole('slider'),
      { target: { value: '25000' } }
    )

    await usuario.selectOptions(
      screen.getByLabelText('Valoración mínima'),
      '4.8'
    )

    await usuario.click(
      screen.getByRole('checkbox', { name: 'Solo horarios disponibles' })
    )

    await usuario.click(
      screen.getByRole('button', { name: 'Limpiar filtros' })
    )

    expect(screen.getAllByRole('article')).toHaveLength(6)
    expect(screen.getByRole('searchbox')).toHaveValue('')
    expect(screen.getByLabelText('Ubicación')).toHaveValue('')
    expect(screen.getByRole('slider')).toHaveValue('100000')
    expect(screen.getByLabelText('Valoración mínima')).toHaveValue('0')
    expect(screen.getByRole('checkbox')).not.toBeChecked()

    expect(
      screen.getByRole('button', { name: 'Todos' })
    ).toHaveAttribute('aria-pressed', 'true')
  })

  it('permite limpiar los filtros desde el mensaje sin resultados', async () => {
    const usuario = userEvent.setup()
    renderizar()

    await usuario.type(screen.getByRole('searchbox'), 'inexistente')

    const botones = screen.getAllByRole('button', {
      name: 'Limpiar filtros',
    })

    await usuario.click(botones[1])

    expect(screen.getAllByRole('article')).toHaveLength(6)
  })

  it('muestra el próximo horario libre de Andrés Rojas', () => {
    renderizar()

    const tarjeta = screen.getAllByRole('article').find(
      (elemento) => within(elemento).queryByText('Andrés Rojas')
    )!

    expect(
      within(tarjeta).getByText(/Próximo horario libre:.*09:00/)
    ).toBeInTheDocument()
  })

  it('filtra los proveedores que no tienen horarios disponibles', async () => {
    const usuario = userEvent.setup()

    vi.spyOn(reservasService, 'franjaOcupada')
      .mockImplementation((id) => id.startsWith('andres-rojas'))

    renderizar()

    expect(
      screen.getByText('Sin horarios disponibles')
    ).toBeInTheDocument()

    await usuario.click(
      screen.getByRole('checkbox', { name: 'Solo horarios disponibles' })
    )

    expect(screen.getAllByRole('article')).toHaveLength(5)
    expect(screen.queryByText('Andrés Rojas')).not.toBeInTheDocument()
  })

  it('permite navegar al detalle del proveedor', async () => {
    const usuario = userEvent.setup()
    renderizar()

    const tarjeta = screen.getAllByRole('article').find(
      (elemento) => within(elemento).queryByText('Andrés Rojas')
    )!

    const enlace = within(tarjeta).getByRole('link', {
      name: 'Ver horarios',
    })

    expect(enlace).toHaveAttribute('href', '/proveedor/andres-rojas')

    await usuario.click(enlace)

    expect(
      screen.getByRole('heading', { name: 'Página del proveedor' })
    ).toBeInTheDocument()
  })
})
