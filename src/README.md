# Guía de la web

Todo lo necesario para cambiar la landing de De Bello Consulting.

> **Mantener al día:** si un cambio afecta a secciones, componentes, textos, dependencias o pendientes, actualiza este archivo en el mismo cambio.

## Qué es

Landing en español para empresas de Latinoamérica. Su objetivo es que soliciten un diagnóstico. El foco es la consultoría empresarial; la inteligencia artificial es el segundo bloque y el bot de trading va dentro de él.

| Ruta | Archivo | Notas |
| --- | --- | --- |
| `/` | `pages/index.astro` | Landing completa |
| `/login` | `pages/login.astro` | Solo pantalla. `noindex` y fuera del sitemap |

## Quiero cambiar…

| Qué | Dónde |
| --- | --- |
| Textos de servicios, IA, bot, método, preguntas o situaciones | `data/*.ts` |
| Titulares y entradillas de una sección | `components/sections/<Sección>.astro` |
| Menú, botón principal y enlace de login | `data/navigation.ts` |
| Título, descripción e ids de las secciones | `config/site.ts` |
| Temas del formulario | `data/topics.ts` |
| Reglas y mensajes de validación | `schemas/*.ts` |
| Colores, tipografía, tonos y relieve | `styles/global.css` |
| Fotos | `assets/images`; se importan en cada sección |
| Dominio | Variable `SITE_URL` (en Netlify se usa `URL` si falta) |

## Secciones, en orden

| Sección | Tono | Datos | Fondo |
| --- | --- | --- | --- |
| `Hero` | Foto | — | `placeholder.avif`, con el titular sobre el horizonte |
| `StartingPoint` | `foam` | `starting-points` | Oleaje y relieve |
| `Consulting` | `celadon` | `consulting` | Relieve, `price.avif` |
| `ArtificialIntelligence` | `ink` | `ai` | Oleaje y relieve, `full.avif` |
| `TradingBot` (dentro de IA) | Oscuro | `ai` | `charts.avif` |
| `Method` | `foam` | `method` | Relieve |
| `Fit` | `foam` | `fit` | Liso, con luz de atardecer en el panel oscuro |
| `Faq` | `celadon` | `faq` | Sol en relieve |
| `Contact` | `ember` | `topics` | Oleaje y relieve |

## Carpetas

- `components/sections`: una sección por archivo.
- `components/layout`: cabecera, menú móvil y pie.
- `components/islands`: React con interacción en el navegador.
- `components/ui`: piezas reutilizables (`Section`, `ButtonLink`, `Icon`, `IconTile`…).
- `components/decor`: relieve. Solo decoración, oculta a lectores de pantalla.
- `components/seo`: metadatos y datos estructurados.
- `data`: contenido. `config`: identidad del sitio. `schemas`: validación con Zod.
- `stores`: estado compartido con Zustand. `lib`: funciones puras. `scripts`: scroll suave.

## Cómo hacer lo habitual

**Añadir un icono.** Impórtalo de `lucide-react` en `components/ui/Icon.tsx` y dale un nombre en `icons`. Es el único archivo que conoce la librería. Úsalo con `<Icon name="…" />` o `<IconTile name="…" />`. Dentro de `.astro` no lleva `client:*`, así que no envía JavaScript.

**Añadir una sección.**
1. Crea su id en `config/site.ts` y sus textos en `data`.
2. Usa `<Section tone="…" labelledby="…">` con un `<SectionHeading>`.
3. Si quieres textura, añade `<Relief slot="backdrop" />`. Usa `fade` si no llega al final de la sección.
4. Colócala en `pages/index.astro`.

**Opciones de `Section`.** `tone` define fondo, texto y relieve. `swell={n}` pone el borde de oleaje: la sección anterior necesita más espacio inferior. `handoff` hace que la siguiente la cubra al pasar.

**Dejar elegido un tema del formulario.** Usa `<TopicLink topic="…" client:visible>`; el tema viaja por `stores/contact-topic.ts`.

## Convenciones

- Tailwind mobile first: estilos base para móvil y solo `md:` y `lg:`. Nunca `sm:`.
- El contenido vive en `data`, no dentro de los componentes.
- `.astro` por defecto; React solo si hay interacción.
- Trato de usted, español neutro. Botones que dicen lo que hacen.
- No inventar clientes, cifras, precios ni certificaciones. El bot siempre lleva su aviso de riesgo.
- Naranja `ember` siempre con texto oscuro `ink`, por contraste.
- Todo movimiento se desactiva con `prefers-reduced-motion`.

## SEO

- `Seo.astro`: título, descripción, canonical, Open Graph y Twitter.
- `StructuredData.astro`: organización, servicios y preguntas. Se genera desde `data`, así que no hay que editarlo al cambiar textos.
- `sitemap` y `robots.txt` se crean en el build a partir del dominio.

## Dependencias principales

| Paquete | Para qué |
| --- | --- |
| `astro`, `react`, `tailwindcss` | Base |
| `lenis` | Scroll suave y anclas |
| `lucide-react` | Iconos |
| `react-hook-form`, `zod`, `@hookform/resolvers` | Formularios |
| `zustand` | Tema elegido; futuro estado de sesión |
| `better-auth` | Instalado, sin configurar |
| `@fontsource-variable/archivo` | Tipografía autoalojada |
| `astro-seo`, `astro-robots-txt`, `@astrojs/sitemap` | SEO |

## Pendiente

- [ ] Confirmar los textos con el cliente: son una propuesta.
- [ ] Definir el dominio en `SITE_URL`.
- [ ] Conectar el formulario: `onSubmit` en `components/islands/ContactForm.tsx`. Hoy valida y avisa de que no se envió.
- [ ] Publicar una política de privacidad antes de recibir datos.
- [ ] Logo definitivo. Provisional: texto y el sol del favicon.
- [ ] Better Auth:
  1. `lib/auth.ts` (servidor) y `lib/auth-client.ts` (`better-auth/react`).
  2. `pages/api/auth/[...all].ts` con `export const prerender = false`.
  3. `middleware.ts` que guarde la sesión en `Astro.locals`, tipada en `env.d.ts`.
  4. `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL` y normalmente una base de datos.
  5. Las páginas privadas también necesitan `prerender = false`.
