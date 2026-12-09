import { describe, expect, it, vi } from 'vitest'
import { borrar, guardar, leer } from './almacenamiento'

describe('almacenamiento', () => {
  it('guarda y lee un valor', () => {
    // Arrange
    const datos = { nombre: 'Luna' }
    // Act
    guardar('prueba', datos)
    // Assert
    expect(leer('prueba', null)).toEqual(datos)
  })

  it('devuelve el valor por defecto si la clave no existe', () => {
    expect(leer('no-existe', [])).toEqual([])
  })

  it('borra una clave', () => {
    guardar('prueba', 1)
    borrar('prueba')
    expect(leer('prueba', 0)).toBe(0)
  })

  it('devuelve el valor por defecto si el JSON está dañado', () => {
    localStorage.setItem('dañado', '{no es json')
    expect(leer('dañado', 'defecto')).toBe('defecto')
  })

  it('no falla si localStorage está bloqueado', () => {
    const espiaSet = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('bloqueado')
    })
    const espiaRemove = vi.spyOn(Storage.prototype, 'removeItem').mockImplementation(() => {
      throw new Error('bloqueado')
    })
    expect(() => guardar('x', 1)).not.toThrow()
    expect(() => borrar('x')).not.toThrow()
    espiaSet.mockRestore()
    espiaRemove.mockRestore()
  })
})
