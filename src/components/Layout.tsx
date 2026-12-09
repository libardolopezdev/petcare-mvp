import { Outlet } from 'react-router-dom'
import { Barra } from './Barra'

export function Layout() {
  return (
    <>
      <a className="saltar-contenido" href="#contenido">Saltar al contenido</a>
      <Barra />
      <main id="contenido" className="contenedor pagina">
        <Outlet />
      </main>
    </>
  )
}
