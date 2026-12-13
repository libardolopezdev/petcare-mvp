import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { Barra } from './Barra'

function renderizar(ruta = '/') {
  return render(
    <MemoryRouter initialEntries={[ruta]}>
      <Barra />
    </MemoryRouter>,
  )
}

describe('Barra', () => {
  it('muestra los enlaces del propietario', () => {
    renderizar()
    expect(screen.getByRole('link', { name: 'Buscar servicios' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Mis reservas' })).toBeInTheDocument()
  })

  it('marca la página actual', () => {
    renderizar('/buscar')
    expect(screen.getByRole('link', { name: 'Buscar servicios' })).toHaveAttribute('aria-current', 'page')
  })

  it('abre y cierra el menú en celular', async () => {
    const usuario = userEvent.setup()
    renderizar()
    const boton = screen.getByRole('button', { name: /menú/i })
    expect(boton).toHaveAttribute('aria-expanded', 'false')
    await usuario.click(boton)
    expect(boton).toHaveAttribute('aria-expanded', 'true')
    await usuario.click(screen.getByRole('link', { name: 'Mis reservas' }))
    expect(boton).toHaveAttribute('aria-expanded', 'false')
  })

  it('cierra el menú al ir a Inicio o a Buscar servicios', async () => {
    const usuario = userEvent.setup()
    renderizar('/reservas')
    const boton = screen.getByRole('button', { name: /menú/i })
    await usuario.click(boton)
    await usuario.click(screen.getByRole('link', { name: 'Buscar servicios' }))
    expect(boton).toHaveAttribute('aria-expanded', 'false')
    await usuario.click(boton)
    await usuario.click(screen.getByRole('link', { name: 'Inicio' }))
    expect(boton).toHaveAttribute('aria-expanded', 'false')
  })
})
