import type { Franja } from '../types'
import { formatearHora } from '../services/formato'

interface Props {
  franjas: Franja[]
  ocupada: (franjaId: string) => boolean
  seleccionada: string
  onSeleccionar: (franjaId: string) => void
  etiquetaId: string
}

// Átomo "Franjas horarias": las ocupadas se ven tachadas y no se pueden elegir (HU001).
export function SelectorFranjas({ franjas, ocupada, seleccionada, onSeleccionar, etiquetaId }: Props) {
  return (
    <div className="franjas" role="group" aria-labelledby={etiquetaId}>
      {franjas.map((franja) => {
        const hora = formatearHora(franja.hora)
        const estaOcupada = ocupada(franja.id)
        return (
          <button
            key={franja.id}
            className="franja"
            type="button"
            disabled={estaOcupada}
            aria-label={estaOcupada ? `${hora}, ocupado` : hora}
            aria-pressed={estaOcupada ? undefined : seleccionada === franja.id}
            onClick={() => onSeleccionar(franja.id)}
          >
            {hora}
          </button>
        )
      })}
    </div>
  )
}
