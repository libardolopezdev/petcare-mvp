import type { EstadoReserva } from '../types'

const TEXTOS: Record<EstadoReserva, string> = {
  pendiente: 'Pendiente',
  confirmada: 'Confirmada',
  rechazada: 'Rechazada',
  atendida: 'Atendida',
}

// Átomo "Chip de estado" del UI Kit. El estado se dice con texto, no solo con color.
export function ChipEstado({ estado }: { estado: EstadoReserva }) {
  return <span className={`chip chip--${estado}`}>{TEXTOS[estado]}</span>
}
