# Inventario Completo de Rutas — Sitio Original Framer (`INDOMO`)

- **URL base inspeccionada:** `https://trusting-moments-439066.framer.app/`
- **Dominio canónico declarado:** `https://indomodesarrollos.com`
- **Sitemap XML:** `https://trusting-moments-439066.framer.app/sitemap.xml` (HTTP 200 — lista `/noticias`, `/contact` y 3 entradas CMS `/noticias/collection/*`)
- **Robots.txt:** `https://trusting-moments-439066.framer.app/robots.txt` (HTTP 200 — `Allow: /`)
- **Método de inspección:** Inspección técnica sobre SSR HTML, `sitemap.xml`, `robots.txt` y exportación `indomo-nextjs(1).zip`.
- **Limitación documentada:** Chrome DevTools MCP no pudo conectarse al navegador (`Could not find DevToolsActivePort`). Por ello, el **comportamiento visual en vivo, animaciones no presentes en CSS estático y composición responsive por breakpoint** en páginas internas no inspeccionadas en Chrome quedan marcados como **Pendiente de inspección visual en navegador**.

---

## 1. Resumen de Rutas Descubiertas (16 rutas)

| # | Ruta Original | Ruta Next.js | HTTP | Estado en Proyecto Actual |
|---|---|---|---|---|
| 1 | `/` | `/` | 200 | Implementada (`app/page.tsx`) |
| 2 | `/nosotros` | `/nosotros` | 200 | Implementada (`app/nosotros/page.tsx`) |
| 3 | `/desarrollos` | `/desarrollos` | 200 | Implementada parcialmente (3 proyectos; faltan 4 del sitio vivo) |
| 4 | `/desarrollos/salina` | `/desarrollos/salina` | 200 | Implementada parcialmente (faltan amenidades, mapa y relacionados) |
| 5 | `/desarrollos/solha` | `/desarrollos/solha` | 200 | Implementada parcialmente (faltan amenidades, mapa y relacionados) |
| 6 | `/desarrollos/martell` | `/desarrollos/martell` | 200 | **No implementada** |
| 7 | `/desarrollos/suno` | `/desarrollos/suno` | 200 | **No implementada** |
| 8 | `/desarrollos/lakuun` | `/desarrollos/lakuun` | 200 | **No implementada** |
| 9 | `/desarrollos/monarca` | `/desarrollos/monarca` | 200 | **No implementada** |
| 10 | `/noticias` | `/noticias` | 200 | **No implementada** |
| 11 | `/noticias/collection/crecimiento-en-merida` | `/noticias/collection/crecimiento-en-merida` | 200 | **No implementada** |
| 12 | `/noticias/collection/inversion-inteligente` | `/noticias/collection/inversion-inteligente` | 200 | **No implementada** |
| 13 | `/noticias/collection/asegura-tu-futuro` | `/noticias/collection/asegura-tu-futuro` | 200 | **No implementada** |
| 14 | `/asesores` | `/asesores` | 200 | **No implementada** |
| 15 | `/contact` | `/contact` | 200 | **No implementada** |
| 16 | `/404` | `not-found.tsx` | 404 | Implementada (`app/not-found.tsx`) |

> **Rutas verificadas como 404 en Framer:** `/contacto`, `/aviso-de-privacidad`, `/terminos-y-condiciones`, `/desarrollos/salvara`, `/desarrollos/savana`.

---

## 2. Detalle por Página

### 1. `/` — Página Principal (Home)
- **URL original:** `https://trusting-moments-439066.framer.app/` | **Canónica:** `https://indomodesarrollos.com/`
- **Título / Meta:** `Indomo` — *"Creamos proyectos con alma, ubicados estratégicamente en el sureste de México..."*
- **Navbar:** Transparente fija con gradiente oscuro (`.nav`) + botón `"Contáctanos"` (`./contact`).
- **Secciones:**
  1. Hero con video (`https://cdn.pixabay.com/video/2021/02/18/65560-515098344.mp4`), H1 `"Invierte en tierra, invierte con certeza."`, H5 y botón cinético `"Descubre tu próxima inversión"`.
  2. Sección institucional `"INDOMO"` / `"Transparencia, confianza y visión a largo plazo"` + imagen + botón oscuro.
  3. `"EXPLORA"` / `"Proyectos Destacados"`: Salina Oasis (`342` Lotes → `./desarrollos/salina`), Solhá (`167` Lotes → `./desarrollos/solha`), Salvara (`Próximamente`).
  4. Banner CTA: `"¿Estás listo para invertir en tu futuro?"` + `"Cotizar"`.
  5. `"Preguntas frecuentes"`: Acordeón de 5 ítems (`01`–`05`).
  6. Footer + Botón flotante WhatsApp (`https://walink.co/5mk5ce`).
- **Animaciones / Scroll:** `Reveal` (`.rv-1`: `1488ms`, `[0.44,0,0.15,1]`, `-30px`) en tarjetas de proyectos; Footer con scroll-linked `translateY(-500px → 0)` y `perspective(1200px)`.
- **Responsive:** Pendiente de inspección visual en navegador (exportación sin media queries).

### 2. `/nosotros` — Página Institucional
- **URL original:** `https://trusting-moments-439066.framer.app/nosotros` | **Canónica:** `https://indomodesarrollos.com/nosotros`
- **Título:** `Indomo`
- **Navbar:** Blanco sólido fijo (`.nav-2`).
- **Secciones:**
  1. Hero: `"Una empresa familiar con visión humana."` + imagen + botón `"Descubre tu próxima inversión"`.
  2. Presentación: `"Unimos experiencia en bienes raíces"` + imagen.
  3. `"VALORES"`: 4 tarjetas (`Trato humano`, `Transparencia`, `Ubicaciones privilegiadas`, `Proyectos con ROI comprobable`) con iconos distintos y `Reveal` (`.rv-3`, `.rv-4`, `.rv-4`, `.rv-1`).
  4. Imagen intermedia cuadrada (`1024×1024`).
  5. `"DATOS"` / `"Nuestra experiencia en cifras"`: `Proyectos`, `Metros cuadrados` (`+48,000`), `Años de experiencia`. *(En exportación quedaron `+0` en Proyectos y Años; validar cifras reales en navegador).*
- **Responsive:** Pendiente de inspección visual en navegador.

### 3. `/desarrollos` — Catálogo de Desarrollos
- **URL original:** `https://trusting-moments-439066.framer.app/desarrollos` | **Canónica:** `https://indomodesarrollos.com/desarrollos`
- **Título:** `Indomo` | **Navbar:** Blanco sólido.
- **Hallazgo crítico:** Contiene **7 desarrollos**, no solo los 3 de Home:
  1. **Salina oasis** — `"Naturaleza y crecimiento a minutos de la ciudad"` → `./desarrollos/salina`
  2. **Solhá** — `"Inversión inteligente en una zona con alta proyección."` → `./desarrollos/solha`
  3. **Martell** — `"Donde la modernidad convive con la naturaleza, la seguridad y la calidad de vida"` → `./desarrollos/martell`
  4. **Suno** — `"El primer Residence Club de lujo frente al mar en Yucatán"` → `./desarrollos/suno`
  5. **Lakuun** — `"Un espacio diseñado para disfrutar cada día"` → `./desarrollos/lakuun`
  6. **Monarca** — `"Departamentos premium en Temozón Norte"` *(sin enlace enlazado en tarjetas o pendiente confirmar `./desarrollos/monarca`)*
  7. **Salvara** — `"Diseño urbano pensado para el futuro."` *(sin página individual; `/desarrollos/salvara` devuelve 404)*
- **Diferencia con proyecto actual:** Nuestra página `/desarrollos` solo muestra los 3 proyectos de `Home`; requiere ampliarse con los 7 proyectos cuando se apruebe la etapa.

### 4–9. Páginas Individuales de Desarrollos (`/desarrollos/*`)
Todas comparten una estructura base verificada en SSR HTML:
1. Hero con logotipo propio del desarrollo, título H1, subtítulo H5 e imagen principal.
2. Grid de **6 características / amenidades** (todas comparten `Certeza Jurídica` y `Alta Plusvalía` + 4 específicas).
3. Sección `"Un lugar de alta plusvalía"` con enlaces/vistas de **`Google maps`** y **`Master Plan`** (excepto Suno sin Master Plan en headings), más galería de imágenes (`7` a `22` imágenes por proyecto).
4. Sección `"Descubre desarrollos que pueden interesarte"` con 2 tarjetas relacionadas.

| Ruta | Título en Framer | Imágenes | Relacionados enlazados |
|---|---|---|---|
| `/desarrollos/salina` | `Indomo - Salina` | 7 | `Solhá` (`./solha`), `Savana` |
| `/desarrollos/solha` | `Indomo - Solhá` | 8 | `Salina Oasis` (`./salina`), `Martell` (`./martell`) |
| `/desarrollos/martell` | `Indomo - Martell` | 19 | `Solhá` (`./solha`), `Suno` (`./suno`) |
| `/desarrollos/suno` | `Indomo - Suno` | 17 | `Martell`, `Lakuun` |
| `/desarrollos/lakuun` | `Indomo - Martell` *(typo original)* | 19 | `Suno`, `Monarca` |
| `/desarrollos/monarca` | `Indomo - Martell` *(typo original)* | 22 | `Lakuun`, `Salina Oasis` |

### 10. `/noticias` — Listado de Noticias
- **URL original:** `https://trusting-moments-439066.framer.app/noticias` | **Canónica:** `https://indomodesarrollos.com/noticias`
- **Título:** `Indomo`
- **Estructura:**
  - Encabezado: `"Actualízate, inspírate, invierte con conocimiento."`
  - 3 tarjetas CMS:
    1. `"Crecimiento inmobiliario en Mérida"` → `./noticias/collection/crecimiento-en-merida`
    2. `"Inversión inteligente en bienes raíces"` → `./noticias/collection/inversion-inteligente`
    3. `"Terrenos: la inversión inteligente para asegurar tu futuro financiero"` → `./noticias/collection/asegura-tu-futuro`
  - Banner CTA: `"¿Estás listo para invertir en tu futuro?"` + `"Descubre las oportunidades de inversión que tenemos para ti."`

### 11–13. Artículos CMS (`/noticias/collection/*`)
- **Título original:** `Scapia | <Título del artículo>` *(conserva prefijo de plantilla original en Framer)*
- **Meta description:** `{{I5OvzXUC2}}` *(placeholder sin resolver en plantilla Framer)*
- **Estructura común:** Artículo con título H3, subtítulos H3/H4/H5, galería (`Gallery`, 6 imágenes en total por página) y sección `"Explora nuestros artículos relacionados"` enlazando a los otros 2 artículos (`./...`).

### 14. `/asesores` — Página de Asesores / Brokers
- **URL original:** `https://trusting-moments-439066.framer.app/asesores` | **Canónica:** `https://indomodesarrollos.com/asesores`
- **Título:** `Indomo` | **Imágenes:** 3
- **Estructura:**
  1. Hero: `"Brokers de confianza"`
  2. `"Beneficios para nuestros brokers asociados"`
  3. `"Unimos experiencia en bienes raíces"` + 4 valores (`Trato humano`, `Transparencia`, `Ubicaciones privilegiadas`, `Proyectos con ROI comprobable`)
  4. `"Se parte de nuestro equipo"` con **formulario** (`Name`, `Email Address`, `Teléfono`)

### 15. `/contact` — Página de Contacto
- **URL original:** `https://trusting-moments-439066.framer.app/contact` | **Canónica:** `https://indomodesarrollos.com/contact`
- **Título:** `Indomo` | **Imágenes:** 0
- **Estructura:**
  - Encabezado: `"Contáctanos"` / `"Queremos escucharte"` / `"Completa el formulario y un asesor de Indomo te contactará para guiarte personalmente en tu proceso de inversión."`
  - Formulario: `Nombre`, `Correo Electrónico`, `Teléfono`, `Asunto`
  - Footer (incluye `"Envíanos un mensaje"` con input `Email`)

### 16. `/404` — Página No Encontrada
- **Título:** `Indomo | 404` | **Canónica:** `https://indomodesarrollos.com/404`
- **Estructura:** `"Página no encontrada"`, `"404"`, botón `"Regresar al inicio"`. Implementada en `app/not-found.tsx`.

---

## 3. Interacciones Especiales y Elementos Globales

- **Navbar (`.nav` / `.nav-2`):** `position: fixed`, `z-index: 10`, altura `118px`. Enlaces reales en el sitio vivo: `./nosotros`, `./desarrollos`, `./asesores`, `./noticias`, CTA `./contact`.
- **Footer (`.desktop-3`):** Scroll-linked reveal (`translateY(-500px → 0)`, `perspective(1200px)`). Formulario newsletter (`Email`, solo visual en nuestra réplica).
- **Botón WhatsApp (`.social-media`):** `position: fixed`, `bottom: 20px`, `right: 20px`, `z-index: 4`, enlace `https://walink.co/5mk5ce`.
- **Acordeón FAQ (Home):** 5 preguntas interactivas.
- **Botones animados (`RollingTextButton`):** Efecto rolling vertical en hover/focus.
- **Carruseles / Galerías / Mapas / Contadores animados:** Presentes en `/desarrollos/*`, `/noticias/collection/*` y `/nosotros` — **requieren inspección visual en navegador** para confirmar interacción exacta (lightbox, slider, embed de Google Maps o botón externo).
