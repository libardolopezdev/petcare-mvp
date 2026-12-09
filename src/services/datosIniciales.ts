import type { Franja, Mascota, Proveedor } from '../types'

// Datos de prueba. Son los mismos proveedores del prototipo de Figma
// y de la maquetación de la Actividad 2.

export const PROVEEDORES: Proveedor[] = [
  {
    id: 'andres-rojas',
    nombre: 'Andrés Rojas',
    categoria: 'paseos',
    barrio: 'Chapinero',
    servicio: 'Paseo de 1 hora',
    duracionMinutos: 60,
    precio: 25000,
    calificacion: 4.8,
    descripcion: 'Paseador con 5 años de experiencia. Grupos de máximo 4 perros.',
  },
  {
    id: 'clinica-huellitas',
    nombre: 'Clínica Veterinaria Huellitas',
    categoria: 'veterinaria',
    barrio: 'Usaquén',
    servicio: 'Consulta general',
    duracionMinutos: 30,
    precio: 60000,
    calificacion: 4.9,
    descripcion: 'Consulta general, vacunación y control para perros y gatos.',
  },
  {
    id: 'canina-patitas',
    nombre: 'Peluquería Canina Patitas',
    categoria: 'peluqueria',
    barrio: 'Teusaquillo',
    servicio: 'Baño y cepillado',
    duracionMinutos: 60,
    precio: 45000,
    calificacion: 4.6,
    descripcion: 'Baño, cepillado, corte de uñas y limpieza de oídos.',
  },
  {
    id: 'camila-torres',
    nombre: 'Dra. Camila Torres, a domicilio',
    categoria: 'veterinaria',
    barrio: 'Suba',
    servicio: 'Consulta a domicilio',
    duracionMinutos: 45,
    precio: 80000,
    calificacion: 4.7,
    descripcion: 'Atención veterinaria en casa para mascotas que se estresan al salir.',
  },
  {
    id: 'paola-mendez',
    nombre: 'Paola Méndez',
    categoria: 'paseos',
    barrio: 'Usaquén',
    servicio: 'Paseo de 1 hora',
    duracionMinutos: 60,
    precio: 22000,
    calificacion: 4.5,
    descripcion: 'Paseos individuales para perros nerviosos o en recuperación.',
  },
  {
    id: 'casa-peluda',
    nombre: 'Guardería Casa Peluda',
    categoria: 'guarderia',
    barrio: 'Cedritos',
    servicio: 'Guardería por día',
    duracionMinutos: 480,
    precio: 55000,
    calificacion: 4.7,
    descripcion: 'Cuidado de día con patio, juegos y reporte con fotos.',
  },
]

const FECHA_PRUEBA = '2026-12-19'
const HORAS = ['07:00', '08:00', '09:00', '10:00', '15:00', '16:00']

export const FRANJAS: Franja[] = PROVEEDORES.flatMap((proveedor) =>
  HORAS.map((hora) => ({
    id: `${proveedor.id}-${FECHA_PRUEBA}-${hora}`,
    proveedorId: proveedor.id,
    fecha: FECHA_PRUEBA,
    hora,
  })),
)

export const MASCOTAS: Mascota[] = [
  { id: 'luna', nombre: 'Luna', especie: 'perro', raza: 'Golden retriever' },
  { id: 'milo', nombre: 'Milo', especie: 'gato', raza: 'Mestizo' },
]

// Franjas que ya están ocupadas al empezar, para mostrar el caso de HU001.
export const FRANJAS_OCUPADAS_INICIALES: string[] = [
  `andres-rojas-${FECHA_PRUEBA}-07:00`,
  `andres-rojas-${FECHA_PRUEBA}-08:00`,
  `andres-rojas-${FECHA_PRUEBA}-10:00`,
]
