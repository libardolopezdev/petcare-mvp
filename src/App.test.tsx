import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import App, { AppRoutes } from './App'

function renderizar(ruta: string) {
  return render(
    <MemoryRouter initialEntries={[ruta]}>
      <AppRoutes />
    </MemoryRouter>,
  )
}

describe('Rutas', () => {
  it('muestra el inicio', () => {
    renderizar('/')
    expect(screen.getByRole('heading', { name: 'Hola, Laura.' })).toBeInTheDocument()
  })

  it.each([
    ['/buscar', 'Buscar servicios'],
    ['/proveedor/andres-rojas', 'Detalle del proveedor'],
    ['/reservar/andres-rojas', 'Reservar con Andrés Rojas'],
    ['/reservas', 'Mis reservas'],
    ['/no-existe', 'Página no encontrada'],
  ])('la ruta %s muestra "%s"', (ruta, titulo) => {
    renderizar(ruta)
    expect(screen.getByRole('heading', { name: titulo })).toBeInTheDocument()
  })

  it('la app completa se renderiza con su enrutador', () => {
    render(<App />)
    expect(screen.getByRole('link', { name: /PetCare/ })).toBeInTheDocument()
  })
})
