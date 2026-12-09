import type { Categoria, Franja, Proveedor } from '../types'
import { FRANJAS, PROVEEDORES } from './datosIniciales'

export interface FiltroProveedores {
  categoria?: Categoria | 'todas'
  texto?: string
}

function normalizar(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim()
}

// HU003: buscar por categoría y por nombre o barrio.
export function listarProveedores(filtro: FiltroProveedores = {}): Proveedor[] {
  const texto = normalizar(filtro.texto ?? '')
  return PROVEEDORES.filter((proveedor) => {
    const coincideCategoria =
      !filtro.categoria || filtro.categoria === 'todas' || proveedor.categoria === filtro.categoria
    const coincideTexto =
      texto === '' ||
      normalizar(proveedor.nombre).includes(texto) ||
      normalizar(proveedor.barrio).includes(texto)
    return coincideCategoria && coincideTexto
  })
}

export function obtenerProveedor(id: string): Proveedor | undefined {
  return PROVEEDORES.find((proveedor) => proveedor.id === id)
}

export function listarFranjas(proveedorId: string): Franja[] {
  return FRANJAS.filter((franja) => franja.proveedorId === proveedorId)
}

export const NOMBRES_CATEGORIA: Record<Categoria, string> = {
  veterinaria: 'Veterinaria',
  peluqueria: 'Peluquería y estética',
  paseos: 'Paseos',
  guarderia: 'Guardería',
}
