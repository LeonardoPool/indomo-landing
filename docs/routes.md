# Arquitectura de Rutas y Pendientes de Validación — INDOMO

## 1. Rutas implementadas

| Ruta | Archivo | Estado |
|---|---|---|
| `/` | `app/page.tsx` | Implementada (Home completa) |
| `/nosotros` | `app/nosotros/page.tsx` | Implementada (Nosotros completa) |
| `/desarrollos` | `app/desarrollos/page.tsx` | Implementada (Catálogo de desarrollos) |
| `/desarrollos/salina` | `app/desarrollos/salina/page.tsx` | Implementada (con datos base verificados) |
| `/desarrollos/solha` | `app/desarrollos/solha/page.tsx` | Implementada (con datos base verificados) |
| `404` | `app/not-found.tsx` | Implementada (con enlace funcional a `/`) |

## 2. Rutas futuras pendientes de contenido y mapeo

Se mantienen deshabilitadas (`href: null`) en [data/site.ts](file:///c:/Users/thegr/OneDrive/Documentos/GitHub/indomo-landing/data/site.ts) y [data/projects.ts](file:///c:/Users/thegr/OneDrive/Documentos/GitHub/indomo-landing/data/projects.ts) hasta validación de contenido:

- `/noticias` (Navbar)
- `/asesores` (Navbar y Footer)
- `/contact` (Navbar `"Contáctanos"`, Footer `"Contacto"`, botones `"Descubre tu próxima inversión"` y `"Cotizar"`)
- Salvara (`Próximamente` — sin ruta ni descripción adicional en la exportación)

## 3. Enlaces legales, sociales y datos pendientes

- **TikTok** y **YouTube** en `Footer`: sin URL en exportación (`href: null`).
- **Aviso de privacidad** y **Términos y condiciones** en `Footer`: sin URL en exportación (`href: null`).
- **Cifras en `/nosotros`** ([data/nosotros.ts](file:///c:/Users/thegr/OneDrive/Documentos/GitHub/indomo-landing/data/nosotros.ts)): `"Proyectos"` (`+0`) y `"Años de experiencia"` (`+0`) conservan los valores literales capturados en la exportación hasta confirmación del cliente.
- **Fichas extendidas de Salina Oasis y Solhá:** pendientes de datos adicionales (amenidades, precios, ubicación exacta, galería) si el proyecto requiere más secciones.
- **Newsletter en `Footer`**: interfaz exclusivamente visual; sin endpoint ni envío.
