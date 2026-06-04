# PRD — Sitio Web MetalPrest Group
**Versión:** 1.0  
**Fecha:** Mayo 2026  
**Propósito:** Rediseño completo del sitio web corporativo de MetalPrest Group como herramienta comercial de prospección, demostración de capacidad técnica y presentación del portafolio de servicios.  
**Destinatario de implementación:** Opencode / Equipo de Desarrollo

---

## 1. Contexto del Proyecto

MetalPrest Group es una empresa colombiana con **40 años de trayectoria** en soluciones de ingeniería metalmecánica, con sede principal en Cartagena y operaciones en Zona Franca y Barrancabermeja. La empresa está certificada bajo estándares ISO 9001, ISO 14001 e ISO 45001, y cuenta con reconocimiento ASME y The National Board.

El sitio actual (`www.metalprest.com.co`) se encuentra **en construcción**, aunque existen rutas de servicio activas. Este PRD define los requisitos para construir un sitio moderno, funcional y de alta conversión, fiel a la identidad de marca existente.

### 1.1 Objetivo Principal
Crear un sitio web profesional que:
- Represente la solidez y trayectoria de 40 años en la industria.
- Comunique claramente el portafolio de servicios a clientes industriales B2B.
- Genere leads a través de múltiples puntos de contacto (WhatsApp, formulario, mapa).
- Posicione a MetalPrest como referente en el sector metalmecánico en Colombia.

### 1.2 Audiencia Objetivo
- Directores y gerentes de mantenimiento de empresas industriales (Oil & Gas, petroquímica, energía, manufactura).
- Ingenieros de proyectos y compras en Cartagena, Barrancabermeja y Colombia en general.
- Potenciales socios o clientes en Zona Franca.

---

## 2. Recopilación de Información — Instrucciones para Opencode

> **ACCIÓN REQUERIDA AL INICIO:** Antes de comenzar el desarrollo, el equipo de Opencode debe ejecutar las siguientes acciones de extracción de contenido:

### 2.1 Fuentes a Consultar
| Fuente | URL | Qué extraer |
|--------|-----|-------------|
| Sitio actual | `https://www.metalprest.com.co` | Cualquier sección activa, textos, metadatos |
| Servicios activos | `https://www.metalprest.com.co/servicios/linea-metalmecanica` | Descripción, productos listados, imágenes |
| Servicios activos | `https://www.metalprest.com.co/servicios/mecanizados-en-sitio` | Descripción, videos embed |
| Servicios activos | `https://www.metalprest.com.co/servicios/linea-intercambiadores-de-calor` | Descripción técnica |
| Servicios activos | `https://www.metalprest.com.co/servicios/servicios-relacionados-con-el-sector` | Lista de servicios adicionales |
| Instagram | `https://www.instagram.com/metalprest/` | Descripciones de publicaciones, highlights, categorías (Mecanizados, Sector, Repuestos, Fugas, Aniversario, L de calor, En sitio) |
| YouTube | `https://www.youtube.com/@metalprest2212` | Títulos de videos, thumbnails, categorías |
| Google / LinkedIn | Buscar "MetalPrest Cartagena Colombia" | Reseñas, menciones de prensa, proyectos destacados |

### 2.2 Estrategia de Imágenes
Dado que el cliente **no puede suministrar multimedia directamente**, se adopta la siguiente convención:

**Convención de nomenclatura de imágenes:**
- Todas las imágenes deben estar en la carpeta `/public/images/` del proyecto.
- Usar nombres descriptivos en snake_case con el prefijo de sección.
- Si la imagen no se puede extraer automáticamente, colocar un **placeholder con descripción** en el código usando el siguiente formato en comentario:

```html
<!-- 
  IMAGE_REQUIRED: hero_portada_principal.jpg
  DESCRIPCIÓN: Foto panorámica del taller de mecanizado CNC de MetalPrest, mostrando
  máquinas CNC en operación, operarios con EPP completo (casco, gafas, overol verde).
  Ambiente industrial de alta tecnología. Formato: 1920x1080px. Origen: Instagram @metalprest
  o sesión fotográfica en planta Cartagena.
-->
<img src="/images/hero_portada_principal.jpg" alt="Taller CNC MetalPrest Cartagena" />
```

### 2.3 Inventario Completo de Imágenes Requeridas

| Nombre de Archivo | Sección | Descripción |
|-------------------|---------|-------------|
| `hero_portada_principal.jpg` | Hero / Inicio | Vista amplia del taller de mecanizado CNC, operarios con EPP, máquinas en operación. 1920×1080px. |
| `hero_portada_secundaria.jpg` | Hero (slide 2) | Primer plano de pieza metálica terminada con acabado de alta precisión, reflejo brillante. 1920×1080px. |
| `hero_portada_campo.jpg` | Hero (slide 3) | Técnicos de MetalPrest realizando mecanizado en sitio (in-house) en planta industrial. 1920×1080px. |
| `nosotros_equipo_cartagena.jpg` | Nosotros | Foto grupal del equipo de Cartagena en el taller o área administrativa. Preferiblemente con logo visible. 1200×800px. |
| `nosotros_planta_exterior.jpg` | Nosotros | Vista exterior de la planta/taller MetalPrest Cartagena, fachada con letrero. 1200×800px. |
| `nosotros_historia_40anos.jpg` | Nosotros / Timeline | Collage histórico o foto de hito de aniversario 40 años. Puede ser captura del post de Instagram de aniversario. 800×600px. |
| `servicio_metalmecanica_cnc.jpg` | Línea Metalmecánica | Máquina CNC en plena operación con viruta cayendo, pieza rotando. 800×600px. |
| `servicio_metalmecanica_pieza.jpg` | Línea Metalmecánica | Pieza metálica terminada de alta precisión (eje, brida, cuerpo de bomba). 800×600px. |
| `servicio_metalmecanica_convencional.jpg` | Línea Metalmecánica | Torno convencional en operación, operario concentrado midiendo pieza. 800×600px. |
| `servicio_mecanizado_sitio_campo.jpg` | Mecanizados en Sitio | Técnico operando equipo portátil de mecanizado en tubería o brida en sitio. 800×600px. |
| `servicio_mecanizado_sitio_equipo.jpg` | Mecanizados en Sitio | Equipo de técnicos con herramientas portátiles en instalaciones del cliente. 800×600px. |
| `servicio_intercambiador_fabricacion.jpg` | Intercambiadores de Calor | Intercambiador de calor en proceso de fabricación o ya terminado en taller. 800×600px. |
| `servicio_intercambiador_instalacion.jpg` | Intercambiadores de Calor | Equipo instalando intercambiador en planta de cliente. 800×600px. |
| `servicio_bombas_valvulas.jpg` | Servicios Relacionados | Mantenimiento de bomba industrial o válvula en proceso de inspección/reparación. 800×600px. |
| `servicio_balanceo_dinamico.jpg` | Servicios Relacionados | Equipo de balanceo dinámico en operación con elemento rotativo. 800×600px. |
| `servicio_alineacion_laser.jpg` | Servicios Relacionados | Técnico con equipo de alineación láser sobre acoplamiento de bomba-motor. 800×600px. |
| `servicio_tapones_fugas.jpg` | Servicios Relacionados / Fugas | Trabajo de taponamiento de fugas en tubería a presión, técnico con EPP. 800×600px. |
| `servicio_termografia.jpg` | Servicios Relacionados | Cámara termográfica apuntando a tablero eléctrico o tubería con imagen térmica visible. 800×600px. |
| `calidad_iso_certificados.jpg` | Calidad | Diplomas/certificados ISO en pared de oficina MetalPrest o equipo con certificados. 800×600px. |
| `calidad_bureau_veritas_logo.png` | Calidad | Logo oficial Bureau Veritas (extraer de web o usar versión pública). 300×150px PNG transparente. |
| `calidad_national_board_logo.png` | Calidad | Logo The National Board of Boiler and Pressure Vessel Inspectors. 300×150px PNG transparente. |
| `calidad_asme_logo.png` | Calidad | Logo ASME Setting the Standard. 300×150px PNG transparente. |
| `logo_metalprest_color.png` | Global | Logo principal MetalPrest Group (color, fondo transparente). Provisto por cliente. |
| `logo_metalprest_blanco.png` | Global (footer/dark) | Logo MetalPrest Group en blanco (fondo transparente). Provisto por cliente. |
| `logo_metalprest_isotipo.png` | Global / Favicon | Solo el isotipo ///P en verde lima (fondo transparente). Provisto por cliente. |
| `contacto_oficina_cartagena.jpg` | Contacto | Vista interior de la oficina o sala de reuniones de Cartagena. 800×500px. |
| `og_image_metalprest.jpg` | SEO / Meta | Imagen Open Graph: logo sobre fondo oscuro con tagline. 1200×630px. |

---

## 3. Identidad de Marca

### 3.1 Paleta de Colores

| Token | Nombre | HEX | Uso |
|-------|--------|-----|-----|
| `--color-primary` | Verde Lima MetalPrest | `#C8D400` | Acentos, CTAs, íconos activos, subrayados |
| `--color-dark` | Azul Carbón | `#1E2235` | Fondos primarios, navbar, footer, textos heading |
| `--color-dark-alt` | Gris Oscuro Industrial | `#2D3142` | Fondos secundarios, tarjetas dark |
| `--color-white` | Blanco Puro | `#FFFFFF` | Textos sobre fondo oscuro, fondos de sección clara |
| `--color-gray-light` | Gris Claro | `#F4F5F7` | Fondos de sección alternada clara |
| `--color-gray-mid` | Gris Medio | `#8B8FA8` | Textos secundarios, subtítulos |
| `--color-black` | Negro | `#000000` | Contraste puro, sombras |

### 3.2 Tipografía

```css
/* Display / Headings */
font-family: 'Barlow Condensed', sans-serif; /* Industrial, dinámico, mayúsculas */
/* Weights: 700 (Bold), 600 (SemiBold) para H1-H3 */

/* Body / UI */
font-family: 'DM Sans', sans-serif; /* Moderno, limpio, legible */
/* Weights: 400 (Regular), 500 (Medium) para body, labels */

/* Monospace / Datos técnicos */
font-family: 'Space Mono', monospace; /* Para datos, especificaciones, números */
```

> Importar desde Google Fonts: `Barlow+Condensed:wght@600;700&family=DM+Sans:wght@400;500&family=Space+Mono:wght@400`

### 3.3 Estilo Visual General
- **Estética:** Industrial-Tecnológico. Dark-first con secciones claras intercaladas.
- **Geometría:** Uso de líneas diagonales (reflejo del isotipo ///P), formas cortadas en ángulo (clip-path).
- **Texturas:** Sutil textura metálica o de ruido en fondos oscuros.
- **Animaciones:** Entradas suaves con fade+translateY al hacer scroll (Intersection Observer). Sin animaciones excesivas.
- **Bordes y accents:** Línea de 3px en `--color-primary` como elemento decorativo recurrente.
- **Espaciado:** Generoso. Secciones con `padding: 100px 0` en desktop, `60px 0` en mobile.

### 3.4 Íconos
- Librería: **Lucide Icons** o **Phosphor Icons** (estilo línea, trazo fino).
- Tamaño estándar: 24px en UI, 48px en feature cards.
- Color: `--color-primary` (#C8D400) sobre fondos oscuros / `--color-dark` sobre fondos claros.

---

## 4. Arquitectura del Sitio

```
metalprest.com.co/
├── / (Inicio)
├── /nosotros (Quiénes Somos)
├── /servicios (Portafolio — overview)
│   ├── /servicios/linea-metalmecanica
│   ├── /servicios/mecanizados-en-sitio
│   ├── /servicios/linea-intercambiadores-de-calor
│   └── /servicios/servicios-relacionados-con-el-sector
├── /calidad (Calidad ISO y Certificaciones)
├── /contacto (Formulario + Mapa + Datos)
└── /404 (Página de error personalizada)
```

**Tecnología recomendada:** Next.js 14+ (App Router) con Tailwind CSS, o Astro si se prefiere sitio estático optimizado. Animaciones con Framer Motion (React) o CSS nativo.

---

## 5. Especificaciones por Página

---

### 5.1 PÁGINA: INICIO (`/`)

#### SECCIÓN 1: NAVBAR (Fija / Sticky)

**Comportamiento:**
- Fondo transparente sobre el Hero. Al hacer scroll > 80px, se vuelve `--color-dark` con `backdrop-filter: blur(8px)`.
- En mobile: hamburger menu con slide-in panel desde la derecha.

**Contenido:**
```
[Logo: logo_metalprest_color.png] [logo blanco al hacer scroll]
                    INICIO | SERVICIOS ▼ | NOSOTROS | CALIDAD | CONTACTO
                                                        [Botón CTA] COTIZAR AHORA →
```

**Dropdown Servicios:**
```
┌─────────────────────────────────────┐
│ ▸ Línea Metalmecánica               │
│ ▸ Mecanizados en Sitio              │
│ ▸ Intercambiadores de Calor         │
│ ▸ Servicios Relacionados            │
│ ▸ Taponamiento de Fugas             │
└─────────────────────────────────────┘
```

**Botón CTA navbar:**
- Fondo: `--color-primary`
- Texto: Negro, Barlow Condensed Bold
- Enlaza a: `#contacto` o `/contacto`

---

#### SECCIÓN 2: HERO

**Diseño:** Slider/Carousel de 3 slides. Autoplay 6 segundos. Sin controles visibles (solo dots sutiles en la parte inferior).

**Estructura visual de cada slide:**
```
┌─────────────────────────────────────────────────────────┐
│  [Imagen de fondo a pantalla completa con overlay       │
│   oscuro gradiente: rgba(30,34,53,0.75)]                │
│                                                         │
│  Esquina superior izquierda: líneas decorativas ///     │
│  (SVG del isotipo, sutil, baja opacidad)               │
│                                                         │
│  CENTRO-IZQUIERDA:                                      │
│  ─────────────────────────────                          │  ← línea en verde lima 3px
│  SUBTÍTULO EN VERDE LIMA (DM Sans, caps)                │
│  H1 GRANDE EN BLANCO (Barlow Condensed Bold)            │
│  Párrafo descriptivo (DM Sans Regular, gris claro)      │
│                                                         │
│  [BOTÓN PRIMARIO] [BOTÓN SECUNDARIO outline]            │
│                                                         │
│  ·  ·  ●  (dots paginación)                            │
└─────────────────────────────────────────────────────────┘
```

**Contenido Slide 1:**
- Imagen fondo: `hero_portada_principal.jpg`
- Eyebrow: `40 AÑOS DE CONFIABILIDAD INDUSTRIAL`
- H1: `SOLUCIONES DE INGENIERÍA METALMECÁNICA`
- Body: `Fabricación de componentes de alta precisión, mecanizados CNC y soluciones especializadas para la industria en Cartagena, Zona Franca y Barrancabermeja.`
- CTA Primario: `VER SERVICIOS →` → `/servicios`
- CTA Secundario: `CONTACTAR` → `/contacto`

**Contenido Slide 2:**
- Imagen fondo: `hero_portada_secundaria.jpg`
- Eyebrow: `PRECISIÓN EN CADA DETALLE`
- H1: `MECANIZADOS CNC Y CONVENCIONAL DE ALTA PRECISIÓN`
- Body: `Tecnología de vanguardia al servicio de la industria. Fabricamos y reparamos piezas metalmecánicas bajo estrictos estándares de calidad ISO.`
- CTA Primario: `CONOCER LÍNEA CNC →` → `/servicios/linea-metalmecanica`
- CTA Secundario: `CERTIFICACIONES` → `/calidad`

**Contenido Slide 3:**
- Imagen fondo: `hero_portada_campo.jpg`
- Eyebrow: `MECANIZADOS EN SITIO`
- H1: `LLEVAMOS LA PRECISIÓN DIRECTAMENTE A TUS INSTALACIONES`
- Body: `Eliminamos las complicaciones logísticas. Nuestro equipo y maquinaria portátil llegan hasta donde se necesita la solución.`
- CTA Primario: `SABER MÁS →` → `/servicios/mecanizados-en-sitio`
- CTA Secundario: `CONTACTAR` → `https://api.whatsapp.com/send/?phone=573002392523`

---

#### SECCIÓN 3: STRIP DE CONFIANZA (Stats)

**Diseño:** Franja horizontal oscura (`--color-dark-alt`), 4 columnas. Borde superior e inferior en verde lima de 3px.

```
┌──────────────┬──────────────┬──────────────┬──────────────┐
│      40+     │     ISO      │      3       │   +1000      │
│     AÑOS     │  CERTIFICADO │   SEDES      │  PROYECTOS   │
│  Experiencia │ 9001 · 14001 │ CTA · ZF · │  Ejecutados  │
│              │    · 45001   │   Bcmja     │              │
└──────────────┴──────────────┴──────────────┴──────────────┘
```
> Nota: El número "+1000 proyectos" es estimado basado en 40 años de operación. Ajustar si el cliente provee cifra exacta.

**Animación:** Contadores animados (count-up) al entrar en viewport.

---

#### SECCIÓN 4: SOBRE NOSOTROS (Preview)

**Diseño:** Layout 2 columnas (texto izquierda, imagen derecha). Fondo claro `--color-gray-light`.

**Lado izquierdo (texto):**
```
QUIÉNES SOMOS                              ← Eyebrow verde lima
40 AÑOS HACIENDO PAÍS                      ← H2 Barlow Condensed
CON SOLUCIONES DE INGENIERÍA              
─────────────────                          ← línea verde 3px / 60px

MetalPrest Group es una empresa colombiana especializada en 
soluciones de ingeniería basadas en la confiabilidad. Con más 
de cuatro décadas de experiencia, servimos a la industria 
desde Cartagena, Zona Franca y Barrancabermeja, siendo un 
aliado estratégico para el sector Oil & Gas, petroquímico, 
energético y de manufactura.

[CONOCER MÁS →]                            ← botón outline dark
```

**Lado derecho:**
- Imagen: `nosotros_equipo_cartagena.jpg`
- Con decoración: rectángulo en verde lima detrás de la imagen (offset -15px, -15px), visible en esquina.

---

#### SECCIÓN 5: LÍNEAS DE NEGOCIO (Servicios Overview)

**Diseño:** Fondo oscuro `--color-dark`. Grid de 2×2 en desktop, 1 columna en mobile. Cards grandes con imagen de fondo y overlay.

**Header de sección:**
```
NUESTROS SERVICIOS                  ← Eyebrow
LÍNEAS DE NEGOCIO                   ← H2 blanco
Soluciones integrales para la industria  ← subtítulo gris
```

**Estructura de Card de Servicio:**
```
┌──────────────────────────────────┐
│  [Imagen de fondo con overlay    │
│   gradiente oscuro en hover]     │
│                                  │
│  [Ícono en verde lima]           │
│  NOMBRE DEL SERVICIO             │ ← H3 Barlow Condensed blanco
│  Descripción breve 2 líneas      │ ← DM Sans gris claro
│                                  │
│  [VER MÁS →]                    │ ← aparece en hover
└──────────────────────────────────┘
```

**Cards:**

| # | Ícono | Título | Descripción | Imagen | Link |
|---|-------|--------|-------------|--------|------|
| 1 | `settings` | LÍNEA METALMECÁNICA | Fabricación de componentes de alta precisión con tecnología CNC y convencional. | `servicio_metalmecanica_cnc.jpg` | `/servicios/linea-metalmecanica` |
| 2 | `wrench` | MECANIZADOS EN SITIO | Soluciones ágiles directamente en tus instalaciones, sin complicaciones logísticas. | `servicio_mecanizado_sitio_campo.jpg` | `/servicios/mecanizados-en-sitio` |
| 3 | `thermometer` | INTERCAMBIADORES DE CALOR | Ingeniería, fabricación, mantenimiento e instalación para la industria en general. | `servicio_intercambiador_fabricacion.jpg` | `/servicios/linea-intercambiadores-de-calor` |
| 4 | `shield-check` | SERVICIOS RELACIONADOS | Balanceo dinámico, alineación láser, termografía, pruebas hidrostáticas y más. | `servicio_bombas_valvulas.jpg` | `/servicios/servicios-relacionados-con-el-sector` |

---

#### SECCIÓN 6: VIDEO DESTACADO

**Diseño:** Fondo oscuro. Video embed de YouTube con thumbnail personalizado. Centrado.

**Header:**
```
EN ACCIÓN                          ← Eyebrow verde lima
CONOCE NUESTRO TRABAJO             ← H2 blanco
```

**Componente video:**
- Embed del canal YouTube: `https://www.youtube.com/@metalprest2212`
- Opencode debe extraer el video más reciente o más relevante del canal.
- Usar iframe embed responsive con `aspect-ratio: 16/9`.
- Botón play personalizado en verde lima sobre thumbnail.

```html
<!-- 
  VIDEO_REQUIRED: Extraer ID del video más representativo del canal 
  https://www.youtube.com/@metalprest2212
  Sugerencia de búsqueda: video de proceso de mecanizado CNC o mecanizado en sitio.
  Embed: https://www.youtube.com/embed/{VIDEO_ID}
-->
```

---

#### SECCIÓN 7: STRIP DE CALIDAD (Banner)

**Diseño:** Franja en verde lima (`--color-primary`). Texto oscuro. Layout 3 columnas con logos de certificación.

```
CERTIFICADOS INTERNACIONALMENTE
┌────────────────┬────────────────┬────────────────┐
│ [Bureau Veritas│  [ASME Logo]   │[National Board]│
│    Logo]       │                │     Logo]      │
│ ISO 9001:2015  │  Setting the   │  Inspectores   │
│ ISO 14001:2015 │   Standard     │  de Calderas   │
│ ISO 45001:2018 │                │  y Recipientes │
└────────────────┴────────────────┴────────────────┘
```

---

#### SECCIÓN 8: INSTAGRAM FEED (Grid)

**Diseño:** Grid de 6 publicaciones recientes. Fondo blanco.

**Header:**
```
SÍGUENOS EN INSTAGRAM              ← Eyebrow
@METALPREST                        ← H2 link a Instagram
```

**Componente:**
- Si se puede integrar con Instagram Basic Display API: mostrar últimas 6 fotos.
- Si no: Galería estática con las 6 imágenes más representativas del feed (extraer de Instagram).
- Hover: overlay oscuro con ícono de Instagram e indicador de "ver en Instagram".
- Botón inferior: `[VER PERFIL COMPLETO →]` → `https://www.instagram.com/metalprest/`

**Imágenes del feed (extraer de Instagram):**
```
<!-- 
  INSTAGRAM_FEED: Extraer las 6 publicaciones más recientes o más representativas de
  https://www.instagram.com/metalprest/
  Guardar como:
  - instagram_feed_01.jpg
  - instagram_feed_02.jpg
  - instagram_feed_03.jpg
  - instagram_feed_04.jpg
  - instagram_feed_05.jpg
  - instagram_feed_06.jpg
  (Dimensiones: 600×600px mínimo, cuadradas)
-->
```

---

#### SECCIÓN 9: CONTACTO RÁPIDO (Preview)

**Diseño:** Fondo oscuro. Layout 2 columnas. CTA de WhatsApp prominente.

```
¿TIENES UN PROYECTO EN MENTE?
Nuestro equipo está listo para atenderte.

[Ícono WhatsApp] ESCRÍBENOS AL WHATSAPP →        [Ir a página de Contacto →]
  +57 300 239 2523
```

**Enlace WhatsApp:**
`https://api.whatsapp.com/send/?phone=573002392523&text=Hola%2C+me+gustar%C3%ADa+solicitar+informaci%C3%B3n+sobre+los+servicios+de+MetalPrest.`

---

#### SECCIÓN 10: FOOTER

**Diseño:** Fondo `--color-dark`. Logo blanco. 4 columnas.

```
┌──────────────┬──────────────┬──────────────┬──────────────┐
│ [Logo Blanco]│   SERVICIOS  │   EMPRESA    │  CONTACTO   │
│              │              │              │             │
│ MetalPrest   │ Metalmecánica│ Inicio       │ Cartagena   │
│ Group        │ Mec. en Sitio│ Nosotros     │ Bosque Transv│
│              │ Intercamb.   │ Servicios    │ 54 N°28-100 │
│ 40 años      │ Servicios    │ Calidad      │ Cel Ceballos│
│ haciendo     │ Relacionados │ Contacto     │             │
│ país.        │              │              │ 6673777     │
│              │              │              │ 6677046     │
│ [Instagram]  │              │              │ 6673775     │
│ [YouTube]    │              │              │ 312-659-4440│
│ [LinkedIn]   │              │              │             │
└──────────────┴──────────────┴──────────────┴──────────────┘

Línea separadora en verde lima (1px)
© 2025 Metal Prest Group. Todos los derechos reservados.
ISO 9001 | ISO 14001 | ISO 45001  ·  Cartagena, Colombia
```

---

### 5.2 PÁGINA: NOSOTROS (`/nosotros`)

**Header de página:**
- Imagen fondo: `nosotros_planta_exterior.jpg` con overlay oscuro.
- H1: `NUESTRA HISTORIA`
- Breadcrumb: `Inicio > Nosotros`

#### Sección: Quiénes Somos

```
QUIÉNES SOMOS
────────────────────

MetalPrest Group es una empresa colombiana con más de 40 años de experiencia 
en el sector metalmecánico e industrial. Fundada en Cartagena, hemos crecido 
para servir a la industria nacional e internacional desde nuestras sedes en 
Cartagena, Zona Franca y Barrancabermeja.

Nuestra filosofía se basa en la confiabilidad: ofrecemos soluciones de 
ingeniería que nuestros clientes pueden respaldar con resultados medibles, 
cumplimiento de estándares internacionales y un equipo humano comprometido.

[Imagen: nosotros_equipo_cartagena.jpg]
DESCRIPCIÓN: Foto del equipo de MetalPrest en el taller o sala de conferencias.
```

#### Sección: Timeline 40 Años (opcional, agregar si hay datos)

```
<!-- Si Opencode encuentra fechas o hitos históricos en web/prensa, 
     construir un timeline vertical con los hitos clave de la empresa. 
     Si no hay datos, omitir esta sección. -->
```

#### Sección: Misión, Visión y Valores

**Diseño:** 3 cards en fondo claro.

| Card | Ícono | Título | Texto |
|------|-------|--------|-------|
| 1 | `target` | MISIÓN | Proveer soluciones de ingeniería metalmecánica de alta precisión y confiabilidad a la industria colombiana, contribuyendo al desarrollo productivo del país. |
| 2 | `eye` | VISIÓN | Ser el aliado estratégico preferido de la industria en Colombia y la región, reconocidos por nuestra excelencia técnica, calidad certificada y servicio integral. |
| 3 | `star` | VALORES | Confiabilidad · Calidad · Innovación · Compromiso · Seguridad · Trabajo en equipo |

> **Nota:** Si el cliente tiene declaraciones formales de misión/visión, reemplazar el texto anterior con las versiones oficiales. Opencode debe buscarlas en el sitio actual o en documentos públicos.

#### Sección: Presencia Nacional

**Diseño:** Mapa de Colombia SVG destacando las 3 ciudades + cards de ubicación.

```
Cartagena (HQ)          Zona Franca              Barrancabermeja
Bosque Transv. 54       Zona Franca Industrial   Operaciones en sitio
N°28-100, Ceballos      Cartagena                Magdalena Medio
Tel: 6673777
```

---

### 5.3 PÁGINA: SERVICIOS OVERVIEW (`/servicios`)

**Header de página:**
- H1: `PORTAFOLIO DE SERVICIOS`
- Subtítulo: `Soluciones integrales de ingeniería metalmecánica para la industria`
- Breadcrumb: `Inicio > Servicios`

**Contenido:** Grid de 5 tarjetas grandes (una por línea de negocio), cada una con:
- Imagen representativa
- Título de la línea
- Descripción de 3-4 líneas
- Lista de 3-5 capacidades clave (íconos check verde)
- CTA: `VER DETALLE →`

---

### 5.4 PÁGINA: LÍNEA METALMECÁNICA (`/servicios/linea-metalmecanica`)

**Header de página:**
- Imagen fondo: `servicio_metalmecanica_cnc.jpg`
- H1: `LÍNEA METALMECÁNICA`
- Eyebrow: `FABRICACIÓN DE ALTA PRECISIÓN`

**Sección Principal:**
```
Especializados en la fabricación de componentes de alta precisión, nos 
destacamos por la perfección en cada detalle. Nuestro compromiso con la 
calidad se refleja en rigurosos estándares de fabricación y reparación 
de piezas metalmecánicas para la industria.

Con un enfoque especializado en mecanizados por arranque de viruta mediante 
tecnología CNC y convencional, ofrecemos soluciones de vanguardia para 
todas tus necesidades industriales.
```

**Capacidades (grid 3 columnas):**

| Ícono | Capacidad |
|-------|-----------|
| `cpu` | Mecanizado CNC de alta velocidad |
| `tool` | Torno convencional de precisión |
| `layers` | Fresado CNC multieje |
| `disc` | Rectificado cilíndrico y plano |
| `zap` | Corte y conformado de metales |
| `check-circle` | Control de calidad dimensional |

**Galería de Productos:**
- Grid de 3 columnas con lightbox.
- Imágenes: `servicio_metalmecanica_pieza.jpg`, `servicio_metalmecanica_convencional.jpg`

```
<!-- 
  GALERÍA METALMECÁNICA: Extraer de Instagram @metalprest las publicaciones 
  etiquetadas o relacionadas con "Mecanizados" (hay un highlight con ese nombre).
  Guardar como: metalmecanica_galeria_01.jpg, _02.jpg... hasta _06.jpg
  También revisar el highlight "Repuestos" en Instagram.
-->
```

**CTA de contacto al final:** Formulario rápido (nombre, empresa, mensaje) + botón WhatsApp.

---

### 5.5 PÁGINA: MECANIZADOS EN SITIO (`/servicios/mecanizados-en-sitio`)

**Header de página:**
- Imagen fondo: `servicio_mecanizado_sitio_campo.jpg`
- H1: `MECANIZADOS EN SITIO`
- Eyebrow: `IN-HOUSE · SIN COMPLICACIONES LOGÍSTICAS`

**Sección Principal:**
```
Nuestra oferta de mecanizados EN SITIO (In House) brinda soluciones 
personalizadas y ágiles para tus necesidades metalmecánicas. Eliminamos 
las complicaciones logísticas al permitir que nuestros expertos realicen 
los mecanizados directamente en tus instalaciones.

Ya sea para reparaciones, ajustes o proyectos especializados, contamos 
con un equipo altamente capacitado y equipamiento de última generación 
para garantizar resultados precisos y oportunos.
```

**¿Cuándo elegir mecanizado en sitio? (Accordion o cards)**
- Equipos que no pueden ser desmontados
- Urgencias de mantenimiento sin tiempo de traslado
- Proyectos en locaciones remotas (offshore, campo)
- Reducción de costos logísticos
- Minimización de tiempo de parada de planta

**Video de YouTube:**
```
<!-- 
  VIDEO_MECANIZADO_SITIO: Buscar en https://www.youtube.com/@metalprest2212
  el video más relevante que muestre mecanizado en sitio o en campo.
  Embed responsive centrado en esta sección.
-->
```

**Galería:**
```
<!-- 
  Extraer de Instagram @metalprest highlight "En sitio" (existe en perfil).
  Guardar como: mecanizado_sitio_galeria_01.jpg hasta _06.jpg
-->
```

---

### 5.6 PÁGINA: INTERCAMBIADORES DE CALOR (`/servicios/linea-intercambiadores-de-calor`)

**Header:** Imagen `servicio_intercambiador_fabricacion.jpg`

**H1:** `INTERCAMBIADORES DE CALOR`

**Contenido de la sección:**
```
Ofrecemos desarrollo de ingeniería, fabricación, mantenimiento, instalación 
y puesta en marcha de intercambiadores de calor para la industria en general.

Contamos con un equipo de profesionales preparados para ejecutar proyectos 
integrales, así como para la comercialización, importación, exportación y 
representación técnica de materiales, herramientas y repuestos relacionados.
```

**Servicios Específicos (grid íconos):**

| Servicio |
|---------|
| Desarrollo de ingeniería y diseño |
| Fabricación de intercambiadores nuevos |
| Mantenimiento predictivo y correctivo |
| Instalación y puesta en marcha |
| Limpieza química y mecánica |
| Pruebas hidrostáticas y de hermeticidad |
| Comercialización e importación de repuestos |
| Representación técnica de marcas |

**Galería:**
```
<!-- 
  Extraer de Instagram @metalprest las publicaciones del highlight "L de calor"
  (aparece en el perfil). Guardar como: intercambiador_galeria_01.jpg hasta _04.jpg
-->
```

---

### 5.7 PÁGINA: SERVICIOS RELACIONADOS (`/servicios/servicios-relacionados-con-el-sector`)

**Header:** Imagen `servicio_bombas_valvulas.jpg`

**H1:** `SERVICIOS RELACIONADOS CON EL SECTOR`

**Grid de servicios (2 columnas desktop, 1 mobile):**

Cada card incluye: Ícono + Título + Descripción breve de 2 líneas.

| # | Ícono | Servicio | Descripción |
|---|-------|---------|-------------|
| 1 | `activity` | Mantenimiento de Bombas Industriales y Pruebas Hidrostáticas | Diagnóstico, reparación y puesta en marcha de bombas industriales con pruebas de presión certificadas. |
| 2 | `toggle-right` | Mantenimiento y Pruebas Hidrostáticas de Válvulas | Mantenimiento integral de válvulas industriales y verificación de hermeticidad bajo presión. |
| 3 | `rotate-cw` | Balanceo Dinámico de Elementos Rotativos | Corrección de desbalances en rotores, turbinas, ventiladores e impulsores para extender vida útil. |
| 4 | `pen-tool` | Diseño de Componentes Mecánicos | Ingeniería aplicada al diseño de piezas y sistemas mecánicos a la medida de cada proyecto. |
| 5 | `crosshair` | Alineación Láser | Alineación de alta precisión de acoplamientos bomba-motor mediante tecnología láser. |
| 6 | `droplet` | Taponamiento de Fugas y Recuperación de Espesores | Soluciones en caliente y en frío para fugas en tuberías y equipos en operación. |
| 7 | `bar-chart-2` | Análisis de Vibraciones | Diagnóstico predictivo de maquinaria rotativa mediante análisis espectral de vibraciones. |
| 8 | `sun` | Termografía Industrial | Inspección no destructiva con cámara termográfica para detección de fallas eléctricas y mecánicas. |

**Galería por servicio:**
```
<!-- 
  Extraer de Instagram highlight "Fugas" para taponamiento de fugas.
  Buscar publicaciones de termografía, balanceo, alineación láser.
  Guardar como: servicio_relacionado_galeria_01.jpg hasta _06.jpg
-->
```

---

### 5.8 PÁGINA: CALIDAD (`/calidad`)

**Header de página:**
- H1: `COMPROMISO CON LA CALIDAD`
- Subtítulo: `Certificados internacionalmente en los más altos estándares`

**Sección Principal:**
```
COMPROMETIDOS CON LA CALIDAD Y LA MEJORA CONTINUA

En METALPREST estamos comprometidos con la calidad y la mejora continua 
de nuestros procesos y servicios, con el objetivo de asegurar la 
satisfacción plena de nuestros clientes.

Fabricamos y gestionamos nuestro proceso productivo bajo los lineamientos 
de las normas ISO 9001 - ISO 14001 - ISO 45001, garantizando excelencia 
en calidad, responsabilidad ambiental y seguridad laboral.
```

**Grid de Certificaciones (3 columnas):**

| Logo | Certificación | Descripción |
|------|---------------|-------------|
| `calidad_bureau_veritas_logo.png` | **ISO 9001:2015** | Sistema de Gestión de Calidad. Garantía de procesos productivos bajo estándares internacionales de excelencia. |
| `calidad_bureau_veritas_logo.png` | **ISO 14001:2015** | Sistema de Gestión Ambiental. Compromiso con la protección del medio ambiente y la sostenibilidad. |
| `calidad_bureau_veritas_logo.png` | **ISO 45001:2018** | Sistema de Gestión de Seguridad y Salud en el Trabajo. Seguridad de nuestros colaboradores, siempre. |
| `calidad_national_board_logo.png` | **National Board** | Inspectores de calderas y recipientes a presión. Certificación de la máxima autoridad en equipos a presión en Norteamérica. |
| `calidad_asme_logo.png` | **ASME** | American Society of Mechanical Engineers. Setting the Standard en ingeniería mecánica mundial. |

**Política de Calidad:**
```
<!-- 
  Opencode: Buscar la política de calidad de MetalPrest en el sitio web actual
  o en documentos públicos. Si no se encuentra, dejar placeholder:
  [INSERTAR POLÍTICA DE CALIDAD OFICIAL DE METALPREST]
-->
```

---

### 5.9 PÁGINA: CONTACTO (`/contacto`)

**Header:** H1 `CONTÁCTANOS` sobre fondo oscuro con imagen `contacto_oficina_cartagena.jpg`.

**Layout:** 2 columnas en desktop.

**Columna Izquierda — Formulario de Contacto:**

```
ENVÍANOS UN MENSAJE
─────────────────────

[Nombre completo*]
[Empresa]
[Email*]
[Teléfono / WhatsApp]
[Servicio de interés] ← Select: Metalmecánica / Mecanizados en Sitio / 
                                 Intercambiadores / Servicios Relacionados / Otro
[Mensaje*]

[ENVIAR MENSAJE →]  ← Botón verde lima
```

**Columna Derecha — Información de Contacto:**

```
OFICINA CARTAGENA
─────────────────────

📍 Bosque Transv. 54 N°28-100
   Sector Ceballos, Cartagena

📞 Teléfonos: 6673777 · 6677046 · 6673775
📱 Celular: 312-659-4440
📱 WhatsApp: +57 300 239 2523

🕐 Horarios de Atención
   Lunes a Viernes: 8:00 am – 5:00 pm
   Sábados: 8:00 am – 4:30 pm

[Ícono WhatsApp] CHATEAR POR WHATSAPP →
Respuesta inmediata
```

**Mapa Google Maps (sección completa inferior):**
- Mapa embebido de Google Maps de la dirección: `Bosque Transv. 54 N°28-100, Sector Ceballos, Cartagena`
- Código embed:
```html
<iframe
  src="https://www.google.com/maps/embed/v1/place?key=YOUR_API_KEY&q=MetalPrest+Cartagena+Colombia"
  width="100%"
  height="400"
  style="border:0;"
  allowfullscreen=""
  loading="lazy"
  referrerpolicy="no-referrer-when-downgrade">
</iframe>
```
> Opencode debe usar el API key de Google Maps del cliente o configurarlo. Alternativamente usar el iframe estático sin API key:
> `https://maps.google.com/maps?q=Bosque+Transv.+54+N%C2%B028-100+Cartagena+Colombia&output=embed`

---

## 6. Componentes Globales

### 6.1 Botón WhatsApp Flotante

**Siempre visible** en esquina inferior derecha. Animación de pulso en verde.

```html
<!-- WhatsApp Float Button -->
<a href="https://api.whatsapp.com/send/?phone=573002392523&text=Hola%2C+me+gustar%C3%ADa+solicitar+informaci%C3%B3n+sobre+sus+servicios." 
   target="_blank" 
   class="whatsapp-float"
   aria-label="Contactar por WhatsApp">
  [Ícono WhatsApp SVG]
</a>
```

**Estilos:**
```css
.whatsapp-float {
  position: fixed;
  bottom: 32px;
  right: 32px;
  width: 60px;
  height: 60px;
  background-color: #25D366;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 20px rgba(37, 211, 102, 0.4);
  z-index: 9999;
  animation: pulse-whatsapp 2s infinite;
}

@keyframes pulse-whatsapp {
  0% { box-shadow: 0 0 0 0 rgba(37, 211, 102, 0.5); }
  70% { box-shadow: 0 0 0 12px rgba(37, 211, 102, 0); }
  100% { box-shadow: 0 0 0 0 rgba(37, 211, 102, 0); }
}
```

### 6.2 Cookie Banner (GDPR/HABEAS DATA)

Banner inferior básico para cumplimiento de ley colombiana de protección de datos (Ley 1581).

```
Este sitio utiliza cookies para mejorar tu experiencia. Al continuar navegando, 
aceptas nuestra política de privacidad.  [ACEPTAR] [RECHAZAR]
```

### 6.3 Meta Tags y SEO

```html
<title>MetalPrest Group | Soluciones de Ingeniería Metalmecánica | Cartagena</title>
<meta name="description" content="40 años de experiencia en mecanizados CNC, intercambiadores de calor y soluciones metalmecánicas en Cartagena, Zona Franca y Barrancabermeja. Certificados ISO 9001 · 14001 · 45001." />
<meta name="keywords" content="metalprest, mecanizados CNC cartagena, metalmecanica colombia, intercambiadores de calor, mecanizados en sitio, ingenieria industrial cartagena" />
<meta property="og:title" content="MetalPrest Group | Ingeniería Metalmecánica" />
<meta property="og:description" content="40 años haciendo país con soluciones de ingeniería basadas en la confiabilidad." />
<meta property="og:image" content="/images/og_image_metalprest.jpg" />
<meta property="og:url" content="https://www.metalprest.com.co" />
<meta property="og:type" content="website" />
<link rel="canonical" href="https://www.metalprest.com.co" />

<!-- Schema.org LocalBusiness -->
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "MetalPrest Group",
  "description": "Soluciones de ingeniería metalmecánica con 40 años de experiencia",
  "url": "https://www.metalprest.com.co",
  "telephone": "+576673777",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Bosque Transv. 54 N°28-100, Sector Ceballos",
    "addressLocality": "Cartagena",
    "addressRegion": "Bolívar",
    "addressCountry": "CO"
  },
  "openingHours": ["Mo-Fr 08:00-17:00", "Sa 08:00-16:30"],
  "sameAs": [
    "https://www.instagram.com/metalprest/",
    "https://www.youtube.com/@metalprest2212"
  ]
}
</script>
```

---

## 7. Integraciones Técnicas

| Integración | URL / Config | Notas |
|------------|-------------|-------|
| WhatsApp Business | `https://api.whatsapp.com/send/?phone=573002392523` | Botón flotante + CTAs múltiples en el sitio |
| Google Maps Embed | API Key requerido o iframe estático | Página de contacto |
| YouTube Embed | Canal: `https://www.youtube.com/@metalprest2212` | Sección video en Inicio y páginas de servicio |
| Instagram Feed | `https://www.instagram.com/metalprest/` | Galería en Inicio. Evaluar Instagram Basic Display API |
| Google Analytics 4 | Configurar con cliente | Tag Manager recomendado |
| Formulario de contacto | EmailJS o backend simple | Enviar a email del cliente |

---

## 8. Requisitos Técnicos

### 8.1 Performance
- Lighthouse score objetivo: **≥ 90** en Performance, Accesibilidad, Buenas Prácticas, SEO.
- Imágenes: formato **WebP** con fallback JPG. Lazy loading nativo.
- Fuentes: preload de las 2 fuentes principales.
- Core Web Vitals: LCP < 2.5s, CLS < 0.1, FID < 100ms.

### 8.2 Responsividad
- **Mobile-first**. Breakpoints: 375px / 768px / 1024px / 1280px / 1440px.
- Navbar colapsable en mobile (hamburger).
- Hero con altura mínima `100svh` en mobile.
- Grids que colapsan a 1 columna en mobile.

### 8.3 Accesibilidad
- WCAG 2.1 nivel AA.
- Alt text en todas las imágenes.
- Contraste mínimo 4.5:1 en texto normal.
- Focus visible en todos los elementos interactivos.
- Aria-labels en botones de ícono.

### 8.4 Seguridad
- HTTPS obligatorio (SSL/TLS).
- Headers de seguridad: CSP, X-Frame-Options, HSTS.
- Formulario con CAPTCHA (hCaptcha o Google reCAPTCHA v3).
- Sanitización de inputs del formulario de contacto.

### 8.5 Stack Recomendado
```
Framework:    Next.js 14+ (App Router) o Astro 4+
CSS:          Tailwind CSS v3
Animaciones:  Framer Motion (si Next.js) o CSS nativo
Iconos:       Lucide React o Phosphor Icons
Fuentes:      Google Fonts (Barlow Condensed + DM Sans + Space Mono)
Deploy:       Vercel o Netlify (recomendado) / Hosting propio
CMS (opc.):   Sanity.io o Contentful para gestión de contenido futuro
```

---

## 9. Estructura de Archivos del Proyecto

```
/
├── public/
│   ├── images/
│   │   ├── hero_portada_principal.jpg        ← Ver descripción §2.3
│   │   ├── hero_portada_secundaria.jpg
│   │   ├── hero_portada_campo.jpg
│   │   ├── nosotros_equipo_cartagena.jpg
│   │   ├── nosotros_planta_exterior.jpg
│   │   ├── nosotros_historia_40anos.jpg
│   │   ├── servicio_metalmecanica_cnc.jpg
│   │   ├── servicio_metalmecanica_pieza.jpg
│   │   ├── servicio_metalmecanica_convencional.jpg
│   │   ├── servicio_mecanizado_sitio_campo.jpg
│   │   ├── servicio_mecanizado_sitio_equipo.jpg
│   │   ├── servicio_intercambiador_fabricacion.jpg
│   │   ├── servicio_intercambiador_instalacion.jpg
│   │   ├── servicio_bombas_valvulas.jpg
│   │   ├── servicio_balanceo_dinamico.jpg
│   │   ├── servicio_alineacion_laser.jpg
│   │   ├── servicio_tapones_fugas.jpg
│   │   ├── servicio_termografia.jpg
│   │   ├── calidad_iso_certificados.jpg
│   │   ├── contacto_oficina_cartagena.jpg
│   │   ├── instagram_feed_01.jpg             ← Extraer de @metalprest
│   │   ├── instagram_feed_02.jpg
│   │   ├── instagram_feed_03.jpg
│   │   ├── instagram_feed_04.jpg
│   │   ├── instagram_feed_05.jpg
│   │   ├── instagram_feed_06.jpg
│   │   ├── metalmecanica_galeria_01.jpg      ← Highlight "Mecanizados"
│   │   ├── mecanizado_sitio_galeria_01.jpg   ← Highlight "En sitio"
│   │   ├── intercambiador_galeria_01.jpg     ← Highlight "L de calor"
│   │   └── servicio_relacionado_galeria_01.jpg ← Highlight "Fugas"
│   ├── logos/
│   │   ├── logo_metalprest_color.png         ← PROVISTO POR CLIENTE
│   │   ├── logo_metalprest_blanco.png        ← PROVISTO POR CLIENTE
│   │   ├── logo_metalprest_isotipo.png       ← PROVISTO POR CLIENTE
│   │   ├── calidad_bureau_veritas_logo.png
│   │   ├── calidad_national_board_logo.png
│   │   └── calidad_asme_logo.png
│   └── favicon.ico                           ← Isotipo ///P convertido
├── src/
│   ├── app/ (o pages/)
│   │   ├── page.tsx                          ← Inicio
│   │   ├── nosotros/page.tsx
│   │   ├── servicios/
│   │   │   ├── page.tsx
│   │   │   ├── linea-metalmecanica/page.tsx
│   │   │   ├── mecanizados-en-sitio/page.tsx
│   │   │   ├── linea-intercambiadores-de-calor/page.tsx
│   │   │   └── servicios-relacionados-con-el-sector/page.tsx
│   │   ├── calidad/page.tsx
│   │   └── contacto/page.tsx
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   └── Footer.tsx
│   │   ├── ui/
│   │   │   ├── Button.tsx
│   │   │   ├── ServiceCard.tsx
│   │   │   ├── StatCounter.tsx
│   │   │   ├── WhatsAppFloat.tsx
│   │   │   ├── ImageGallery.tsx
│   │   │   └── YouTubeEmbed.tsx
│   │   └── sections/
│   │       ├── Hero.tsx
│   │       ├── TrustStrip.tsx
│   │       ├── ServicesGrid.tsx
│   │       ├── InstagramFeed.tsx
│   │       ├── QualityBanner.tsx
│   │       └── ContactPreview.tsx
│   └── styles/
│       └── globals.css                       ← Variables CSS, tipografía, reset
└── .env.local
    NEXT_PUBLIC_GOOGLE_MAPS_KEY=
    NEXT_PUBLIC_WA_NUMBER=573002392523
    NEXT_PUBLIC_EMAILJS_SERVICE_ID=
    NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=
    NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=
```

---

## 10. Checklist de Entrega

### Fase 1 — Setup y Diseño Base
- [ ] Repositorio creado y configurado
- [ ] Sistema de diseño (colores, tipografía, espaciados) implementado en CSS/Tailwind
- [ ] Componentes base: Navbar, Footer, Button, Section Header
- [ ] Página 404 personalizada

### Fase 2 — Página de Inicio
- [ ] Hero Slider (3 slides) con placeholders de imagen
- [ ] Trust Strip con contadores animados
- [ ] Sección Sobre Nosotros preview
- [ ] Grid de Líneas de Negocio (4 cards)
- [ ] Sección Video YouTube
- [ ] Strip de Calidad con logos
- [ ] Instagram Feed (galería estática o API)
- [ ] Contacto Rápido CTA
- [ ] WhatsApp flotante

### Fase 3 — Páginas Interiores
- [ ] `/nosotros` completa
- [ ] `/servicios` overview completa
- [ ] `/servicios/linea-metalmecanica`
- [ ] `/servicios/mecanizados-en-sitio`
- [ ] `/servicios/linea-intercambiadores-de-calor`
- [ ] `/servicios/servicios-relacionados-con-el-sector`
- [ ] `/calidad`
- [ ] `/contacto` con formulario + mapa

### Fase 4 — Optimización y Lanzamiento
- [ ] Optimización de imágenes (WebP + lazy load)
- [ ] SEO: meta tags, schema.org, sitemap.xml, robots.txt
- [ ] Formulario de contacto funcional
- [ ] Google Analytics configurado
- [ ] Test de responsive en móvil, tablet y desktop
- [ ] Lighthouse audit ≥ 90
- [ ] Revisión de accesibilidad WCAG 2.1 AA
- [ ] Deploy en producción

---

## 11. Notas Finales para el Equipo de Opencode

1. **Prioridad de extracción de contenido:** Antes de maquetar, ejecutar el scraping de las URLs indicadas en §2.1. Toda imagen extraída de Instagram debe guardarse con los nombres exactos de la tabla §2.3.

2. **Placeholders de imagen:** Donde no se encuentre la imagen, usar un placeholder con fondo gris `#2D3142` + ícono + texto descriptivo visible solo en modo desarrollo. En producción, mostrar un degradado del color de marca mientras se carga.

3. **Contenido "Nosotros":** Es la sección con menos contenido disponible. Opencode debe hacer búsqueda web activa de noticias, eventos o menciones de MetalPrest para enriquecer esta sección (búsquedas sugeridas: "MetalPrest Cartagena Colombia", "MetalPrest Group ingeniería", "MetalPrest 40 años").

4. **Logos de certificación:** Los logos de Bureau Veritas, ASME y National Board son marcas públicas. Opencode puede obtenerlos de las webs oficiales de dichas organizaciones para uso referencial, o solicitar versiones al cliente.

5. **Consistencia de URLs:** Las rutas de servicio definidas en este PRD (`/servicios/linea-metalmecanica`, etc.) deben coincidir exactamente con las del sitio actual, para no perder posicionamiento SEO existente.

6. **WhatsApp Business:** El número `+57 300 239 2523` debe tener un mensaje de apertura personalizado según la sección desde donde se accede (ej.: desde Intercambiadores: `"Hola, me gustaría información sobre intercambiadores de calor."`).

7. **Idioma:** El sitio es 100% en español colombiano. Sin inglés excepto en términos técnicos de uso habitual (CNC, ISO, ASME, In-House, etc.).

---

*Documento preparado como insumo comercial de prospección. Sujeto a ajustes según feedback del cliente MetalPrest Group.*
