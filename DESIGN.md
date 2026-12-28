# Design

**Idea:** el horizonte. El titular se apoya en la línea recta de la foto del mar, y la página cierra con la misma composición: contacto en brasa (cielo) sobre pie en tinta (mar).

## Color

Sale de las fotos. Tokens en `src/styles/global.css`.

| Token | Valor | Uso |
| --- | --- | --- |
| `ink` | `#0f2a2b` | Texto, sección de IA, pie |
| `celadon` | `#c9dad4` | Sección de consultoría y preguntas; texto secundario sobre tinta |
| `foam` | `#f3f6f4` | Fondo base |
| `ember` | `#f2711c` | Acción principal y contacto. Siempre con texto `ink` |
| `ink-soft` | `#3a5354` | Texto secundario sobre fondos claros |

## Tipografía

Archivo variable, autoalojada. Titulares con `font-wide` (ancho 118 %); texto en ancho normal. Escala: `display`, `title`, `subtitle`, `lead`.

## Movimiento

- Una sola animación de entrada: la foto se abre desde el horizonte.
- Relevo entre secciones con `.handoff` (scroll del compositor) y scroll suave con Lenis.
- Todo se desactiva con `prefers-reduced-motion`.

## Evitar

Etiquetas pequeñas sobre los títulos, rejillas de tarjetas iguales con icono, degradados en texto, cifras o testimonios inventados.
