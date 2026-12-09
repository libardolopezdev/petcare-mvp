// Capa mínima sobre localStorage. Si el navegador no lo permite
// (modo privado, almacenamiento bloqueado), devuelve el valor por defecto.

export function leer<T>(clave: string, porDefecto: T): T {
  try {
    const valor = localStorage.getItem(clave)
    return valor === null ? porDefecto : (JSON.parse(valor) as T)
  } catch {
    return porDefecto
  }
}

export function guardar<T>(clave: string, valor: T): void {
  try {
    localStorage.setItem(clave, JSON.stringify(valor))
  } catch {
    // Sin almacenamiento disponible: la app sigue funcionando en memoria.
  }
}

export function borrar(clave: string): void {
  try {
    localStorage.removeItem(clave)
  } catch {
    // Nada que hacer.
  }
}
