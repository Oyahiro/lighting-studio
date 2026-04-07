# Lighting Studio

Simulador interactivo de iluminación para fotografía de retrato con vista previa 3D en tiempo real.

**[Ver demo en vivo](https://lighting-studio-eight.vercel.app)**

---

## Sobre este proyecto

Este proyecto fue desarrollado completamente con AI (Claude) en una sola sesión de aproximadamente 30 minutos. No es un producto mantenido activamente, es solo una prueba.

---

## Qué hace

Lighting Studio permite diseñar esquemas de iluminación para fotografía de retrato y ver el resultado en tiempo real sobre un modelo 3D. Está pensado para fotógrafos que quieren planificar sus setups antes de una sesión, o para estudiantes aprendiendo los fundamentos de la iluminación de retrato.

### Funcionalidades

- **Vista 3D en tiempo real** — Modelo de cabeza renderizado con Three.js que responde en tiempo real a cambios de iluminación
- **Diagrama 2D interactivo** — Vista top-down donde puedes arrastrar las luces para reposicionarlas
- **14 modificadores de luz** — Softbox (3 tamaños), Octabox, Stripbox, Beauty Dish, Paraguas Difusor, Paraguas Reflectivo, Snoot, Barn Doors, Fresnel, Ring Light, Bombilla Desnuda, Scrim
- **9 presets clásicos** — Rembrandt, Butterfly, Split, Loop, Clamshell, Rim, High Key, Low Key Dramático, Cine Noir
- **Honeycomb grids** — Panales de 10°, 20°, 30° y 40° para softboxes, octabox, stripbox y beauty dish
- **Control de temperatura de color** — De 2000K a 10000K
- **Personalización del modelo** — Tono de piel y color de ojos ajustables
- **Distancia sujeto-fondo** — Control de separación entre el sujeto y la pared de fondo
- **Exportar como PNG** — Captura de la vista 3D
- **Interfaz bilingüe** — Español e inglés
- **Responsive** — Funciona en escritorio, tablet y móvil

---

## Stack técnico

| Capa | Tecnología |
|------|-----------|
| Framework | Next.js 14 (App Router) |
| Renderizado 3D | Three.js + @react-three/fiber + @react-three/drei |
| Estado | Zustand |
| Estilos | Tailwind CSS + CSS custom properties |
| Lenguaje | TypeScript |
| Deploy | Vercel |

---

## Desarrollo local

```bash
# Instalar dependencias
pnpm install

# Iniciar servidor de desarrollo
pnpm dev

# Build de producción
pnpm build
```

### Variables de entorno

Copiar `.env.example` a `.env.local`:

```bash
cp .env.example .env.local
```

La única variable es `NEXT_PUBLIC_SITE_URL`, usada para metadatos SEO (sitemap, canonical, Open Graph). Si se deja vacía, usa el URL de Vercel por defecto.

---

## Arquitectura

La aplicación es una single-page app renderizada completamente en el cliente. La página en `app/page.tsx` sirve contenido SEO estático y carga el componente interactivo con `next/dynamic` (SSR deshabilitado, ya que depende de WebGL).

```
app/
  page.tsx              # Página principal (SEO + carga dinámica del studio)
  layout.tsx            # Metadata, Open Graph, JSON-LD

components/
  LightingStudio.tsx    # Layout raíz: header, tabs móvil, 3 paneles
  Scene3D.tsx           # Canvas Three.js: modelo, luces, escenario
  DiagramView.tsx       # SVG interactivo: diagrama 2D con drag & drop
  LightPanel.tsx        # Panel derecho: lista de luces y controles
  AddLightMenu.tsx      # Menús dropdown: agregar luz o cargar preset

lib/
  types.ts              # Tipos TypeScript compartidos
  modifiers.ts          # Configuración de los 14 modificadores de luz
  presets.ts            # 9 presets de iluminación predefinidos
  i18n.ts               # Traducciones ES/EN

store/
  useLightingStore.ts   # Store Zustand con todo el estado de la app
```

---

## Licencia

Este proyecto es de código abierto. Úsalo como quieras.

---

## Autor

**Christian Chunga** — [christianchunga.com](https://christianchunga.com)
