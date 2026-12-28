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
- Las capas del relieve se deslizan a distinto ritmo con el scroll.
- Todo se desactiva con `prefers-reduced-motion`.

## Relieve

Olas en capas, como papel recortado: luz en la cresta y sombra suave debajo. Es la textura de la marca.

- `Relief`: fondo de una sección. `Swell`: borde de oleaje entre secciones clave. `ReliefSun`: el símbolo, un sol a medio salir.
- Los colores salen del `data-tone` de la sección; no se escriben en el componente.
- `.dawn`: luz de atardecer en la esquina de los bloques oscuros. `.tile`: pieza en relieve para iconos.
- No todas las secciones llevan relieve: el bloque del bot y «para quién sí» descansan.

## Iconos

Lucide, trazo 1.75, siempre a través de `Icon` o `IconTile`. Son decorativos: nunca sustituyen al texto.

## Evitar

Etiquetas pequeñas sobre los títulos, rejillas de tarjetas iguales con icono, degradados en texto, cifras o testimonios inventados.
