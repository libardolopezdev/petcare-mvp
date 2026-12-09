// Aviso de confirmación. Se anuncia a los lectores de pantalla (role="status").
export function Aviso({ mensaje }: { mensaje: string }) {
  return (
    <div className={mensaje ? 'aviso visible' : 'aviso'} role="status" aria-live="polite">
      {mensaje}
    </div>
  )
}
