// Formatos en español de Colombia para precios, horas y fechas.

export function formatearPrecio(valor: number): string {
  return `$${valor.toLocaleString('es-CO')}`
}

// "15:00" -> "3:00 p. m."
export function formatearHora(hora: string): string {
  const [h, m] = hora.split(':').map(Number)
  const sufijo = h < 12 ? 'a. m.' : 'p. m.'
  const hora12 = h % 12 === 0 ? 12 : h % 12
  return `${hora12}:${String(m).padStart(2, '0')} ${sufijo}`
}

// "2026-12-19" -> "sábado 19 de diciembre"
export function formatearFecha(fecha: string): string {
  const [a, mes, d] = fecha.split('-').map(Number)
  return new Date(a, mes - 1, d).toLocaleDateString('es-CO', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })
}
