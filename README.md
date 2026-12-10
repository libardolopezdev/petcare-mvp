# PetCare — MVP

MVP funcional de PetCare, plataforma para buscar y reservar servicios para mascotas (veterinaria, peluquería, paseos y guardería).
Actividad 3 del curso Análisis y diseño de sistemas, Corporación Universitaria Iberoamericana.

**Sitio publicado:** https://petcare-mvp-seven.vercel.app/

## Funcionalidad del MVP

Flujo del propietario de mascota:

1. **Buscar servicios** por categoría, nombre o barrio (HU003).
2. **Ver el detalle** de un proveedor y sus horarios.
3. **Solicitar una reserva** eligiendo mascota y horario disponible (HU001).
4. **Consultar sus reservas** y el estado de cada una.

Los datos son de prueba y se guardan en el navegador con `localStorage`. No hay servidor.

## Tecnologías

- React 19 + TypeScript, con Vite
- React Router
- Vitest, Testing Library y cobertura con v8 (mínimo 85 %)
- Despliegue en Vercel
- Estilos: tokens y componentes del UI Kit de la Actividad 2 (Figma)

## Cómo ejecutarlo

```bash
npm install
npm run dev        # servidor local en http://localhost:5173
npm test           # pruebas unitarias y de componentes
npm run coverage   # pruebas con reporte de cobertura (carpeta coverage/)
npm run build      # versión para producción
```

## Estructura

```
src/
├── types/        tipos de TypeScript (proveedor, franja, mascota, reserva)
├── services/     la única capa que maneja los datos (localStorage y datos de prueba)
├── hooks/        estado y lógica reutilizable
├── components/   piezas de la interfaz, cada una con su prueba al lado
├── pages/        pantallas del flujo
├── styles/       tokens de diseño y estilos del UI Kit
├── test/         configuración de las pruebas
├── App.tsx       rutas de la aplicación
└── main.tsx      punto de entrada
```

## Arquitectura

Es una aplicación solo de front. Se separó por capas para que cada parte tenga una sola responsabilidad y se pueda probar por aparte:

```
pages  →  hooks  →  services  →  localStorage
  ↓
components
```

- **services**: es la única capa que lee y guarda datos. Hoy usa `localStorage` y datos de prueba; si más adelante hay una API, solo cambia esta capa.
- **hooks**: `useReservas` junta cada reserva con su proveedor, horario y mascota para que las pantallas no repitan esa lógica.
- **components**: piezas que se reutilizan (barra de navegación, selector de horarios, chip de estado, aviso).
- **pages**: cada pantalla del flujo arma los componentes y llama a los servicios.

## Pruebas

| Tipo | Qué se prueba | Archivos |
|---|---|---|
| Unitarias | Cada función de los servicios y del formato (filtros, validaciones de la reserva, precios y horas) | `src/services/*.test.ts` |
| Componentes | Cada componente y pantalla por separado, con Testing Library | `src/components/*.test.tsx`, `src/pages/*.test.tsx`, `src/hooks/*.test.tsx` |
| Integración | El proceso completo: solicitar una reserva y verla en Mis reservas, y que el horario quede ocupado | `src/test/integracion/` |
| Usabilidad | Pruebas con usuarios sobre el sitio publicado | En el documento de la actividad |

Las pruebas siguen la estructura `describe` y arrange, act, assert. Con `npm run coverage` se genera el reporte en la carpeta `coverage/` (abrir `coverage/index.html`). La cobertura mínima configurada es 85 %; hoy está por encima del 95 %.

## Ramas

- `main`: versión estable, la que se despliega en Vercel.
- `libardo`: solicitar reserva, mis reservas y datos.
- `miguel`: búsqueda con filtros y detalle del proveedor.

Cada integrante trabaja en su rama y abre un pull request hacia `main`. Antes de unir, `npm run coverage` debe pasar con mínimo 85 %.

## Equipo

- Libardo Alfonso López Gómez
- Miguel Ángel Cáceres Castellanos

## Créditos

- Fuentes Fraunces y Archivo, de Google Fonts (licencia SIL Open Font License).
- Íconos basados en Lucide (licencia ISC).
