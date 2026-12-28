# De Bello Consulting

Landing en Astro, React y Tailwind CSS.

| Comando | Acción |
| --- | --- |
| `npm run dev` | Servidor local en `localhost:4321` |
| `npm run check` | Revisión de tipos |
| `npm run build` | Build de producción en `dist/` |

## Estructura

- `src/data`: textos y contenido.
- `src/config/site.ts`: nombre, SEO e ids de sección.
- `src/components/sections`: secciones de la landing.
- `src/components/islands`: componentes React con interacción.
- `src/components/ui`: piezas reutilizables.
- `src/schemas`: validación con Zod. `src/stores`: estado con Zustand.

## Dominio

`SITE_URL` define el dominio para canonical, sitemap y Open Graph. En Netlify se usa `URL` si no está definida.

## Pendiente

- **Formulario:** conectar el envío en `onSubmit` de `ContactForm.tsx`.
- **Better Auth** (instalado, sin configurar): crear `src/lib/auth.ts`, `src/lib/auth-client.ts` (`better-auth/react`), `src/middleware.ts` y la ruta `src/pages/api/auth/[...all].ts` con `prerender = false`. Requiere `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL` y normalmente una base de datos. Las páginas privadas también deben llevar `prerender = false`.
