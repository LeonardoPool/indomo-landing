# Auditoría Visual Real — Páginas Individuales de Desarrollos INDOMO

- **Método de inspección:** Navegador real **Google Chrome 159.0** (headless CDP, `1440×900` desktop, `768×1024` tablet y `390×844` móvil) con carga completa de fuentes e imágenes (`broken=0` en las 6 páginas), recorrido completo de scroll de arriba a abajo y prueba de interacción de carrusel (`Next`).
- **Nota sobre el video de referencia:** El archivo `20261229-0043-08.6257515.mp4` **no está disponible en los adjuntos del entorno**, por lo que no se ha podido visualizar ni comparar directamente. Se solicita al usuario una copia accesible si se requiere validar diferencias específicas respecto al video; toda la auditoría de **SOLHÁ** proviene de la fuente de verdad en vivo (`https://trusting-moments-439066.framer.app/desarrollos/solha`).
- **Inventario completo de medios (logos, videos, posters y galerías ordenadas):** ver [docs/development-assets.md](file:///c:/Users/thegr/OneDrive/Documentos/GitHub/indomo-landing/docs/development-assets.md).
- **Evidencia visual generada (30 capturas PNG en entorno de análisis):** `solha`, `salina`, `martell`, `suno`, `lakuun`, `monarca` × (`hero-1440`, `mid1-1440`, `mid2-1440`, `bottom-1440`, `mobile-390`).

---

## 1. Matriz de Inspección y Cobertura

| Desarrollo | URL abierta | Recorrido completo | Interacciones probadas | Responsive revisado | Evidencia |
|---|---|---|---|---|---|
| **SOLHÁ** | Sí (`HTTP 200`) | Sí (`4386px` alto) | Sí (carrusel `Next`, enlaces externos) | Sí (`1440`, `768`, `390`, overflow `0`) | 5 capturas PNG + DOM/CSS |
| **Salina Oasis** | Sí (`HTTP 200`) | Sí (`4386px` alto) | Sí (carrusel `Next`, enlaces externos) | Sí (`1440`, `768`, `390`, overflow `0`) | 5 capturas PNG + DOM/CSS |
| **Martell** | Sí (`HTTP 200`) | Sí (`4377px` alto) | Sí (carrusel `Next`, enlaces externos) | Sí (`1440`, `768`, `390`, overflow `0`) | 5 capturas PNG + DOM/CSS |
| **Suno** | Sí (`HTTP 200`) | Sí (`4504px` alto) | Sí (carrusel `Next`, enlaces externos) | Sí (`1440`, `768`, `390`, overflow `0`) | 5 capturas PNG + DOM/CSS |
| **Lakuun** | Sí (`HTTP 200`) | Sí (`4458px` alto) | Sí (carrusel `Next`, enlaces externos) | Sí (`1440`, `768`, `390`, overflow `0`) | 5 capturas PNG + DOM/CSS |
| **Monarca** | Sí (`HTTP 200`) | Sí (`4451px` alto) | Sí (carrusel `Next`, enlaces externos) | Sí (`1440`, `768`, `390`, overflow `0`) | 5 capturas PNG + DOM/CSS |

---

## 2. Arquitectura Compartida Observada en las 6 Páginas

Todas las páginas de desarrollos comparten esta estructura vertical base:
1. **Navbar sólido blanco** (`height: 118px` desktop, logo horizontal oscuro, 4 enlaces + CTA `"Contáctanos"`). En móvil (`390px`) muestra logo + icono hamburguesa.
2. **Hero en tarjeta redondeada (`16px` radius, `1325×684px` en 1440px) con VIDEO de fondo** y gradiente oscuro inferior:
   - Izquierda: `H1` título (`Geist`, `60px/60px`, `#FFFFFF`) + `H5` subtítulo.
   - Derecha: párrafo descriptivo + *(solo en Solhá y Salina Oasis)* botón blanco `"Ir al sitio web"`.
3. **Sección Identidad + 6 Características / Amenidades** (fondo blanco `#FFFFFF`):
   - Logotipo propio del desarrollo + párrafo descriptivo introductorio.
   - Grid de 6 tarjetas blancas con borde sutil (`Certeza Jurídica`, `Alta Plusvalía` + 4 características propias del desarrollo).
4. **Sección Galería / Carrusel**:
   - Carrusel horizontal redondeado a ancho de contenedor con botones circulares `Previous` (`<`) y `Next` (`>`) y paginación por puntos (`Scroll to page N` en Solhá, Martell, Suno, Lakuun, Monarca).
5. **Sección `"Un Lugar De Alta Plusvalía"`** (fondo azul suave `#F0F6FF`):
   - 2 tarjetas blancas lado a lado (o 1 en Suno):
     - **`Google maps`** con botón negro `"Ver ubicación"`.
     - **`Master Plan`** con botón negro `"Ver cotizador"` *(con variación importante según desarrollo, ver comparativa)*.
6. **Sección `"Recomendados / Descubre Desarrollos Que Pueden Interesarte"`** (fondo blanco):
   - Eyebrow azul (`#0A8DFF`), título centrado y 2 tarjetas `ProjectCard` lado a lado.
7. **Footer negro** con scroll reveal + **Botón flotante de WhatsApp** (`bottom-5 right-5`, `z-index` sobre contenido).

---

## 3. Ficha Individual por Desarrollo

### 3.1. SOLHÁ (`/desarrollos/solha`)
- **Título:** `Indomo - Solhá` | **Video Hero:** `https://cdn.pixabay.com/video/2021/02/18/65560-515098344.mp4` (poster `ZHIo0bkp4Mmxp1VUTMpOEvVYHc.png`).
- **Botón en Hero:** `"Ir al sitio web"` (visual sin `<a href>` en el DOM exportado/renderizado).
- **Logo propio:** `SOLHÁ RESIDENCIAL` (`2y4ZYOCIL5BS0LBAICKTaN0Eyg.png`, `286×103` px).
- **Intro:** *"Aquí el tiempo transcurre distinto: el viento, la arena y el sonido del mar se convierten en la banda sonora de una vida más plena ya que nos encontramos a minutos de las playas más bellas del estado."*
- **5 Características / Amenidades (layout 3 + 2 verificado en Chrome):**
  1. `Certeza Jurídica` — *"Tu inversión segura, con documentos en regla y respaldo legal."*
  2. `Alta Plusvalía` — *"Zona en constante crecimiento, ideal para hacer crecer tu patrimonio."*
  3. `A pocos minutos de la costa yucateca` — *"Espacios funcionales y accesibles para construir o invertir."*
  4. `A pocos minutos de Zona Hotelera` — *"A solo unos minutos del mar y con un acceso cómodo desde Mérida, Dzidzantún se consolida como una de las joyas emergentes de la costa yucateca."*
  5. `Zona Residencial y de alto rendimiento urbano` — *"Entorno planificado, con servicios y excelente conectividad."*
- **Carrusel:** `2` slides reales + botones `Previous`/`Next` + `2` dots (`Scroll to page 1..2`).
- **Alta Plusvalía:**
  - `Google maps` → `"Ver ubicación"` (`https://maps.app.goo.gl/GA7qdZkXTbM1nRBQ6`) — **enlace existente**.
  - `Master Plan` → `"Ver cotizador"` (`https://solha.mx/cotizador`) — **enlace existente**.
- **Recomendados:** `Salina Oasis` (`./salina`) y `Martell` (`./martell`).

### 3.2. Salina Oasis (`/desarrollos/salina`)
- **Título:** `Indomo - Salina` | **Video Hero:** `https://cdn.pixabay.com/video/2016/07/26/4006-176282263_large.mp4` (poster `UTF6UZSqjjncDqtPkMsiqcqBwDo.webp`).
- **Botón en Hero:** `"Ir al sitio web"` (blanco).
- **Logo propio:** `iCcpzEwzZ7CjRhU7M978pDYJSKc.png`.
- **6 Amenidades:** `Certeza Jurídica`, `Alta Plusvalía`, `Terrenos desde 129.50 m2`, `A pocos minutos de Zona Hotelera`, `Zona Residencial y de alto rendimiento urbano`, `Calles pavimentadas y energía eléctrica`.
- **Carrusel:** Botones `Previous`/`Next`, `10` imágenes cargadas (`0` rotas).
- **Alta Plusvalía:**
  - `Google maps` → `"Ver ubicación"` (`https://maps.app.goo.gl/KSib3cpnadujzPTM9`)
  - `Master Plan` → `"Ver cotizador"` (`https://www.salinaoasis.com/#masterplan`)
- **Recomendados:** `Solhá` (`./solha`) y `Savana` (`Próximamente`, enlazado a `../contact` en Framer).

### 3.3. Martell (`/desarrollos/martell`)
- **Título:** `Indomo - Martell` | **Video Hero:** `https://cdn.pixabay.com/video/2023/03/01/152740-803732906_small.mp4` (sin poster).
- **Botón en Hero:** **No tiene** `"Ir al sitio web"`.
- **Logo propio:** `dxD8DUG8CE4W00aGdZAZGg4973g.webp`.
- **6 Amenidades:** `Certeza Jurídica`, `Alta Plusvalía`, `Cerca de la playa`, `Seguridad 24/7`, `Casa club`, `Parques y áreas verdes`.
- **Carrusel:** Botones `Previous`/`Next` + múltiples páginas, `58` imágenes cargadas (`0` rotas).
- **Alta Plusvalía:**
  - `Google maps` → `"Ver ubicación"` (`https://maps.app.goo.gl/BjRSHseqNyD4yZjK8`)
  - `Master Plan` (sin enlace externo en botón/cotizador detectado en DOM).
- **Recomendados:** `Solhá` (`./solha`, con `167` lotes) y `Suno` (`./suno`).

### 3.4. Suno (`/desarrollos/suno`)
- **Título:** `Indomo - Suno` | **Video Hero:** `https://cdn.pixabay.com/video/2023/10/22/186115-877653483_small.mp4`.
- **Botón en Hero:** **No tiene** `"Ir al sitio web"`.
- **6 Amenidades:** `Certeza Jurídica`, `Alta Plusvalía`, `Patrimonio Real`, `Limpieza incluida`, `Membresía Elite Alliance`, `Ubicación privilegiada`.
- **Carrusel:** Botones `Previous`/`Next` + múltiples páginas, `57` imágenes cargadas (`0` rotas).
- **Alta Plusvalía:** **Solo tiene `Google maps`** (`https://maps.app.goo.gl/RPGQzJ6dAeGDXvBq7`) — **no tiene sección/tarjeta de `Master Plan`**.
- **Recomendados:** `Martell` (`./martell`) y `Lakuun` (`./lakuun`).

### 3.5. Lakuun (`/desarrollos/lakuun`)
- **Título:** `Indomo - Martell` *(typo de título en Framer)* | **Video Hero:** `https://cdn.pixabay.com/video/2024/12/29/249447_small.mp4` (poster `3Z998kZBkVYk8OUOkqvRsDgBKk.png`).
- **Botón en Hero:** **No tiene** `"Ir al sitio web"`.
- **6 Amenidades:** `Certeza Jurídica`, `Alta Plusvalía`, `Cerca de la playa`, `Seguridad`, `Casa club`, `3 Etapas`.
- **Carrusel:** Botones `Previous`/`Next` + 13 páginas (`Scroll to page 1..13`), `58` imágenes cargadas (`0` rotas).
- **Alta Plusvalía:** `Google maps` (`https://maps.app.goo.gl/QYFFub2vXMuXTCd56`) + `Master Plan` (sin enlace externo activo en DOM).
- **Recomendados:** `Suno` (`./suno`) y `Monarca` (`./monarca`).

### 3.6. Monarca (`/desarrollos/monarca`)
- **Título:** `Indomo - Martell` *(typo de título en Framer)* | **Video Hero:** `https://indomodesarrollos.s3.us-east-2.amazonaws.com/MONARCA_FINAL_2.mp4` *(hospedado en AWS S3, no en Pixabay)* (poster `A4bWZsGkyDwV9NGzommTRXEW0.png`).
- **Botón en Hero:** **No tiene** `"Ir al sitio web"`.
- **6 Amenidades:** `Certeza Jurídica`, `Alta Plusvalía`, `Al norte de Mérida`, `Seguridad`, `Rooftop con alberca y camastros`, `Coworking / Business center`.
- **Carrusel:** Botones `Previous`/`Next` + 16 páginas (`Scroll to page 1..16`), `70` imágenes cargadas (`0` rotas).
- **Alta Plusvalía:** `Google maps` (**bug en Framer:** URL duplicada `https://maps.app.goo.gl/https://maps.app.goo.gl/avV9YA7xEEcJPYDp6`) + `Master Plan` (sin enlace externo activo en DOM).
- **Recomendados:** `Lakuun` (`./lakuun`) y `Salina Oasis` (`./salina`).

---

## 4. Verificación de Interacciones, Enlaces y Errores de Framer

### 4.1. Controles interactivos probados en Chrome
- **Carrusel (`Previous`, `Next`, `Scroll to page N`):** En los 6 desarrollos los botones `Previous` y `Next` están presentes en DOM (`aria-label`), junto con `2` dots en Solhá, `13` en Lakuun, `16` en Monarca, etc. En Framer la transición se gestiona por estado interno de Motion/Framer sin mutar `ul.scrollLeft` directamente; en Next.js se implementará un carrusel accesible propio con `motion/react` que sincronice flechas, teclado y dots.
- **Botón Hero `"Ir al sitio web"` (Solhá y Salina Oasis):** Visualmente presente en ambas páginas, pero en el DOM de Framer no contiene `<a href>` (destino no expuesto / pendiente).
- **Navegación móvil (`390×844`):** Barra superior colapsa a logo + hamburguesa sin desbordamiento horizontal (`scrollWidth === 390`).

### 4.2. Clasificación de enlaces Google Maps y Master Plan

| Desarrollo | Google Maps | Master Plan |
|---|---|---|
| **SOLHÁ** | **Enlace existente:** `https://maps.app.goo.gl/GA7qdZkXTbM1nRBQ6` (`"Ver ubicación"`) | **Enlace existente:** `https://solha.mx/cotizador` (`"Ver cotizador"`) |
| **Salina Oasis** | **Enlace existente:** `https://maps.app.goo.gl/KSib3cpnadujzPTM9` (`"Ver ubicación"`) | **Enlace existente:** `https://www.salinaoasis.com/#masterplan` (`"Ver cotizador"`) |
| **Martell** | **Enlace existente:** `https://maps.app.goo.gl/BjRSHseqNyD4yZjK8` (`"Ver ubicación"`) | **Tarjeta sin enlace ni botón** (`href: null`, pendiente) |
| **Suno** | **Enlace existente:** `https://maps.app.goo.gl/RPGQzJ6dAeGDXvBq7` (`"Ver ubicación"`) | **No existe** en esta página |
| **Lakuun** | **Enlace existente:** `https://maps.app.goo.gl/QYFFub2vXMuXTCd56` (`"Ver ubicación"`) | **Tarjeta sin enlace ni botón** (`href: null`, pendiente) |
| **Monarca** | **Error en Framer:** URL duplicada `https://maps.app.goo.gl/https://maps.app.goo.gl/avV9YA7xEEcJPYDp6` *(corregir a `https://maps.app.goo.gl/avV9YA7xEEcJPYDp6` previa validación)* | **Tarjeta sin enlace ni botón** (`href: null`, pendiente) |

---

## 5. Propuesta de Arquitectura para las 6 Páginas

Sin convertirlas en una plantilla rígida idéntica, se propone separar **datos tipados por desarrollo** y **bloques modulares composables** que respeten las diferencias reales:

1. **Capa de datos (`data/developments.ts`):**
   - Diccionario tipado `DEVELOPMENTS: Record<DevelopmentSlug, DevelopmentData>` con:
     - `seo` (título propio corregido por desarrollo, descripción)
     - `hero` (`title`, `subtitle`, `description`, `videoUrl`, `posterUrl | null`, `websiteHref?: string | null`)
     - `identity` (`logoUrl`, `logoAlt`, `introText` — señalando para validación el copy-paste `"Salina Oasis..."` detectado en Martell)
     - `features` (array de `5` ítems en Solhá con layout `3 + 2`, y `6` ítems en los otros 5 desarrollos con layout `3 + 3`)
     - `gallery` (array ordenado de URLs; si tiene `> 1` muestra controles `<` `>` y paginación, si tiene `1` como Salina muestra imagen única sin flechas innecesarias)
     - `plusvalia` (`googleMapsUrl`, `masterPlan?: { ctaLabel?: string; href: string | null } | null` — `null` en Suno)
     - `recommendedSlugs` (2 desarrollos relacionados reales)
2. **Bloques reutilizables en `components/sections/development/`:**
   - `DevelopmentHero.tsx` (`"use client"` para video + `prefers-reduced-motion`, botón `"Ir al sitio web"` condicional)
   - `DevelopmentFeatures.tsx` (logo propio + intro + grid adaptativo `5` vs `6` tarjetas)
   - `DevelopmentGallery.tsx` (`"use client"` con `motion/react`, `Previous`, `Next`, dots y soporte teclado / `prefers-reduced-motion`)
   - `DevelopmentPlusvalia.tsx` (renderiza 1 o 2 tarjetas según `masterPlan`, manejando botones sin destino de forma segura)
   - `DevelopmentRecommended.tsx` (reutiliza `ProjectCard` existente)
3. **Rutas estáticas en `app/desarrollos/`:**
   - `salina/page.tsx`, `solha/page.tsx`, `martell/page.tsx`, `suno/page.tsx`, `lakuun/page.tsx`, `monarca/page.tsx` (o `[slug]/page.tsx` con `generateStaticParams`), sin crear `/desarrollos/salvara`.

---

## 6. Comparativa de Diferencias Clave (Resumen)

1. **Botón `"Ir al sitio web"` en Hero:** Solo presente en **Solhá** y **Salina Oasis**; ausente en Martell, Suno, Lakuun y Monarca.
2. **Origen del video Hero:** 5 usan CDN de Pixabay (`mp4`), mientras que **Monarca** usa un bucket S3 (`indomodesarrollos.s3.us-east-2.amazonaws.com/MONARCA_FINAL_2.mp4`).
3. **Master Plan y Cotizador:**
   - **Solhá** y **Salina Oasis** enlazan a cotizadores externos (`solha.mx/cotizador`, `salinaoasis.com/#masterplan`).
   - **Martell, Lakuun y Monarca** muestran la tarjeta `Master Plan` pero sin URL externa enlazada en el DOM.
   - **Suno** omite completamente `Master Plan` (solo `Google maps`).
4. **Volumen de galería:** Solhá (`2` páginas) y Salina (`10` imgs totales) tienen galerías compactas; Martell, Suno, Lakuun (`13` páginas) y Monarca (`16` páginas) tienen galerías extensas de renders.
5. **Errores detectados en el sitio original de Framer (para no replicar los bugs):**
   - Títulos `<title>` de Lakuun y Monarca dicen `"Indomo - Martell"`.
   - URL de Google Maps en Monarca está duplicada (`https://maps.app.goo.gl/https://maps.app.goo.gl/avV9YA7xEEcJPYDp6`).
   - En Salina Oasis, la 2da tarjeta recomendada muestra `"Savana"` (no existe `/desarrollos/savana`) apuntando a `../contact`.
