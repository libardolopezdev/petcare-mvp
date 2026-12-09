import { describe, expect, it } from 'vitest'
import { formatearFecha, formatearHora, formatearPrecio } from './formato'

describe('formato', () => {
  it('formatea precios en pesos', () => {
    expect(formatearPrecio(25000)).toBe('$25.000')
  })

  it.each([
    ['07:00', '7:00 a. m.'],
    ['00:30', '12:30 a. m.'],
    ['12:00', '12:00 p. m.'],
    ['15:00', '3:00 p. m.'],
  ])('formatea %s como %s', (hora, esperado) => {
    expect(formatearHora(hora)).toBe(esperado)
  })

  it('formatea la fecha con día de la semana', () => {
    expect(formatearFecha('2026-12-19')).toBe('sábado, 19 de diciembre')
  })
})
