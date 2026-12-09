import { describe, expect, it } from 'vitest'
import { listarFranjas, listarProveedores, obtenerProveedor } from './proveedoresService'

describe('proveedoresService (HU003)', () => {
  it('lista todos los proveedores sin filtro', () => {
    expect(listarProveedores()).toHaveLength(6)
  })

  it('filtra por categoría', () => {
    const paseos = listarProveedores({ categoria: 'paseos' })
    expect(paseos).toHaveLength(2)
    expect(paseos.every((p) => p.categoria === 'paseos')).toBe(true)
  })

  it('"todas" no filtra por categoría', () => {
    expect(listarProveedores({ categoria: 'todas' })).toHaveLength(6)
  })

  it('busca por barrio sin importar tildes ni mayúsculas', () => {
    const resultado = listarProveedores({ texto: 'USAQUEN' })
    expect(resultado.map((p) => p.id)).toEqual(['clinica-huellitas', 'paola-mendez'])
  })

  it('busca por nombre', () => {
    expect(listarProveedores({ texto: 'andrés' })[0].id).toBe('andres-rojas')
  })

  it('combina categoría y texto, y devuelve vacío si no hay coincidencias', () => {
    expect(listarProveedores({ categoria: 'guarderia', texto: 'Chapinero' })).toEqual([])
  })

  it('obtiene un proveedor por id', () => {
    expect(obtenerProveedor('andres-rojas')?.nombre).toBe('Andrés Rojas')
    expect(obtenerProveedor('no-existe')).toBeUndefined()
  })

  it('lista las franjas de un proveedor', () => {
    const franjas = listarFranjas('andres-rojas')
    expect(franjas).toHaveLength(6)
    expect(franjas.every((f) => f.proveedorId === 'andres-rojas')).toBe(true)
  })
})
