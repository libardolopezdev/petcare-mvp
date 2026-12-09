import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { PaginaPendiente } from './components/PaginaPendiente'
import { Inicio } from './pages/Inicio'
import { MisReservas } from './pages/MisReservas'
import { Reservar } from './pages/Reservar'

// Rutas del flujo del propietario (HU003 y HU001).
export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Inicio />} />
        <Route path="buscar" element={<PaginaPendiente titulo="Buscar servicios" responsable="Miguel" />} />
        <Route path="proveedor/:id" element={<PaginaPendiente titulo="Detalle del proveedor" responsable="Miguel" />} />
        <Route path="reservar/:id" element={<Reservar />} />
        <Route path="reservas" element={<MisReservas />} />
        <Route path="*" element={<PaginaPendiente titulo="Página no encontrada" responsable="nadie" />} />
      </Route>
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}
