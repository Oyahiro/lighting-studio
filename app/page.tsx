import dynamic from 'next/dynamic'

const LightingStudio = dynamic(() => import('@/components/LightingStudio'), { ssr: false })

export default function Home() {
  return (
    <>
      {/* Server-rendered SEO content — visible to crawlers, hidden when app loads */}
      <div id="seo-content" className="seo-content">
        <header>
          <h1>Lighting Studio — Simulador de Iluminación para Retratos</h1>
          <p>
            Herramienta gratuita para diseñar esquemas de iluminación de fotografía de retrato con
            vista previa 3D en tiempo real. Free portrait photography lighting simulator with
            real-time 3D preview.
          </p>
        </header>

        <main>
          <section>
            <h2>Simulador de Iluminación Interactivo / Interactive Lighting Simulator</h2>
            <p>
              Lighting Studio es un simulador de iluminación fotográfica que permite visualizar cómo
              diferentes modificadores de luz afectan el rostro en tiempo real. Ideal para fotógrafos
              que quieren planificar sus esquemas de iluminación antes de la sesión, o para
              estudiantes de fotografía que quieren aprender los fundamentos de la iluminación de
              retrato.
            </p>
            <p>
              Lighting Studio is a photography lighting simulator that lets you visualize how
              different light modifiers affect the face in real time. Perfect for photographers
              planning their lighting setups before a session, or photography students learning
              portrait lighting fundamentals.
            </p>
          </section>

          <section>
            <h2>14 Modificadores de Luz Profesionales / 14 Professional Light Modifiers</h2>
            <ul>
              <li><strong>Softbox</strong> (Pequeño 60cm, Mediano 90cm, Grande 120cm) — Luz suave y direccional con forma cuadrada</li>
              <li><strong>Octabox</strong> — Catchlight circular con luz envolvente y natural</li>
              <li><strong>Stripbox</strong> (30×120cm) — Luz rectangular estrecha para contornos y rim light</li>
              <li><strong>Beauty Dish</strong> — Luz semi-dura con centro brillante, ideal para moda</li>
              <li><strong>Paraguas Difusor</strong> (Shoot-Through Umbrella) — Luz amplia y suave</li>
              <li><strong>Paraguas Reflectivo</strong> (Reflective Umbrella) — Luz amplia con más dirección</li>
              <li><strong>Snoot</strong> — Haz estrecho y concentrado para zonas específicas</li>
              <li><strong>Barn Doors</strong> — Banderas ajustables para recortar la luz</li>
              <li><strong>Fresnel</strong> — Lente Fresnel, luz dura enfocable estilo cine</li>
              <li><strong>Ring Light</strong> — Luz anular frontal con sombras mínimas</li>
              <li><strong>Bombilla Desnuda</strong> (Bare Bulb) — Luz dura omnidireccional</li>
              <li><strong>Scrim / Difusor</strong> — Panel para suavizar cualquier fuente de luz</li>
            </ul>
          </section>

          <section>
            <h2>9 Presets de Iluminación Clásica / 9 Classic Lighting Presets</h2>
            <ul>
              <li><strong>Rembrandt</strong> — Triángulo de luz en la mejilla opuesta (Rembrandt lighting)</li>
              <li><strong>Butterfly / Paramount</strong> — Sombra de mariposa bajo la nariz (butterfly lighting)</li>
              <li><strong>Split</strong> — Mitad del rostro iluminada (split lighting)</li>
              <li><strong>Loop</strong> — Sombra de loop en la nariz (loop lighting)</li>
              <li><strong>Clamshell</strong> — Dos luces envolventes, clásico de belleza (clamshell lighting)</li>
              <li><strong>Rim / Contraluz</strong> — Halo de luz alrededor del sujeto (rim lighting)</li>
              <li><strong>High Key</strong> — Iluminación brillante y uniforme (high key lighting)</li>
              <li><strong>Low Key Dramático</strong> — Una luz lateral, máximo contraste (dramatic low key)</li>
              <li><strong>Cine Noir</strong> — Fresnel lateral, estilo film noir (film noir lighting)</li>
            </ul>
          </section>

          <section>
            <h2>Funcionalidades / Features</h2>
            <ul>
              <li>Vista previa 3D en tiempo real con Three.js (Real-time 3D preview)</li>
              <li>Diagrama 2D interactivo de posición de luces (Interactive 2D lighting diagram)</li>
              <li>Panal / honeycomb grid ajustable en 10°, 20°, 30° y 40° para softboxes, octabox, stripbox y beauty dish</li>
              <li>Control de temperatura de color de 2000K a 10000K (Color temperature control)</li>
              <li>Ajuste de intensidad, altura, distancia, ángulo y feather por cada luz</li>
              <li>Personalización del modelo: tono de piel y color de ojos (Customizable skin tone and eye color)</li>
              <li>Control de distancia sujeto-fondo (Subject to background distance)</li>
              <li>Exportar como imagen PNG (Export as PNG)</li>
              <li>Interfaz en español e inglés (Spanish and English interface)</li>
              <li>Diseño responsive para escritorio, tablet y móvil (Responsive design)</li>
              <li>Gratuito y sin registro (Free, no sign-up required)</li>
            </ul>
          </section>

          <section>
            <h2>¿Para quién es? / Who is it for?</h2>
            <p>
              Fotógrafos profesionales que planifican sesiones de estudio. Estudiantes de fotografía
              aprendiendo iluminación de retrato. Directores de fotografía y videógrafos. Cualquier
              persona interesada en entender cómo la luz moldea el rostro.
            </p>
            <p>
              Professional photographers planning studio sessions. Photography students learning
              portrait lighting. Cinematographers and videographers. Anyone interested in
              understanding how light shapes the face.
            </p>
          </section>

          <section>
            <h2>Alternativa a Virtual Lighting Studio</h2>
            <p>
              Lighting Studio es una alternativa moderna y gratuita a herramientas como Virtual
              Lighting Studio, con más modificadores de luz, vista 3D en tiempo real, soporte para
              panales (grids), formas de luz realistas (rectangular para stripbox, cuadrada para
              softbox), y una interfaz más intuitiva y responsive.
            </p>
          </section>
        </main>
      </div>

      {/* Interactive app — replaces SEO content visually */}
      <LightingStudio />
    </>
  )
}
