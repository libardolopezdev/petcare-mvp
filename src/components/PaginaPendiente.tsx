interface Props {
  titulo: string
  responsable: string
}

// Marcador para las pantallas que aún no están programadas.
// Cada integrante la reemplaza en su rama.
export function PaginaPendiente({ titulo, responsable }: Props) {
  return (
    <section className="encabezado-pagina">
      <div className="encabezado-pagina__textos">
        <h1>{titulo}</h1>
        <p className="texto-secundario">Pantalla en construcción. Responsable: {responsable}.</p>
      </div>
    </section>
  )
}
