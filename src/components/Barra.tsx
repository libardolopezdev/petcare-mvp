import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Logo } from './Logo'

// Organismo "Barra de navegación" del UI Kit, rol propietario.
export function Barra() {
  const [abierta, setAbierta] = useState(false)

  return (
    <header className={abierta ? 'barra abierta' : 'barra'}>
      <div className="contenedor barra__interior">
        <Logo />

        <button
          className="barra__boton-menu"
          type="button"
          aria-expanded={abierta}
          aria-controls="menu-principal"
          onClick={() => setAbierta(!abierta)}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
            strokeLinecap="round" aria-hidden="true">
            <line x1="4" x2="20" y1="6" y2="6" />
            <line x1="4" x2="20" y1="12" y2="12" />
            <line x1="4" x2="20" y1="18" y2="18" />
          </svg>
          Menú
        </button>

        <nav className="barra__menu" id="menu-principal" aria-label="Principal">
          <NavLink to="/" end onClick={() => setAbierta(false)}>Inicio</NavLink>
          <NavLink to="/buscar" onClick={() => setAbierta(false)}>Buscar servicios</NavLink>
          <NavLink to="/reservas" onClick={() => setAbierta(false)}>Mis reservas</NavLink>
        </nav>

        <span className="barra__usuario">Laura M.</span>
      </div>
    </header>
  )
}
