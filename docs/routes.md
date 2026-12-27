# Arquitectura de Rutas y Pendientes de Validación — INDOMO

## 1. Rutas implementadas

| Ruta | Archivo | Estado |
|---|---|---|
| `/` | `app/page.tsx` | Implementada (Home completa) |
| `/nosotros` | `app/nosotros/page.tsx` | Implementada (Nosotros completa) |
| 404 | `app/not-found.tsx` | Implementada (con enlace funcional a `/`) |

## 2. Rutas futuras pendientes de contenido y mapeo

En la exportación de Framer existían enlaces cruzados o sin página implementada. Se mantienen documentados y deshabilitados (`href: null`) en [data/site.ts](file:///c:/Users/thegr/indomo-landing/data/site.ts) y [data/projects.ts](file:///c:/Users/thegr/indomo-landing/data/projects.ts) hasta validación:

- `/desarrollos` (Navbar y Footer)
- `/desarrollos/salina` (Card Salina Oasis)
- `/desarrollos/solha` (Card Solhá)
- `/noticias` (Navbar)
- `/asesores` (Navbar y Footer)
- `/contact` (Navbar `"Contáctanos"`, Footer `"Contacto"`, botones `"Descubre tu próxima inversión"` y `"Cotizar"`)

## 3. Enlaces legales, sociales y datos pendientes

- **TikTok** y **YouTube** en `Footer`: sin URL en exportación (`href: null`).
- **Aviso de privacidad** y **Términos y condiciones** en `Footer`: sin URL en exportación (`href: null`).
- **Cifras en `/nosotros`** ([data/nosotros.ts](file:///c:/Users/thegr/indomo-landing/data/nosotros.ts)): `"Proyectos"` (`+0`) y `"Años de experiencia"` (`+0`) conservan los valores literales capturados en la exportación hasta confirmación del cliente.
- **Newsletter en `Footer`**: interfaz exclusivamente visual; sin endpoint ni envío.
