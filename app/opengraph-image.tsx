import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'Lighting Studio — Simulador de iluminación para retratos con vista 3D'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: 'linear-gradient(135deg, #0f0f14 0%, #1a1a2e 50%, #0f0f14 100%)',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'system-ui, sans-serif',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Decorative light beams */}
        <div
          style={{
            position: 'absolute',
            top: '-100px',
            left: '200px',
            width: '300px',
            height: '800px',
            background: 'linear-gradient(180deg, rgba(99,102,241,0.15) 0%, transparent 100%)',
            transform: 'rotate(25deg)',
            display: 'flex',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: '-100px',
            right: '250px',
            width: '200px',
            height: '800px',
            background: 'linear-gradient(180deg, rgba(129,140,248,0.1) 0%, transparent 100%)',
            transform: 'rotate(-20deg)',
            display: 'flex',
          }}
        />

        {/* Circle representing head/subject */}
        <div
          style={{
            width: '120px',
            height: '120px',
            borderRadius: '50%',
            background: 'radial-gradient(circle at 40% 35%, #d4a574 0%, #a57548 70%, #6b3a2a 100%)',
            marginBottom: '32px',
            boxShadow: '0 0 60px rgba(99,102,241,0.3), -20px 0 40px rgba(99,102,241,0.15)',
            display: 'flex',
          }}
        />

        {/* Title */}
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            gap: '16px',
            marginBottom: '16px',
          }}
        >
          <span style={{ color: '#6366f1', fontSize: '56px', fontWeight: 700, letterSpacing: '2px' }}>
            LIGHTING
          </span>
          <span style={{ color: '#8888aa', fontSize: '56px', fontWeight: 700, letterSpacing: '2px' }}>
            STUDIO
          </span>
        </div>

        {/* Subtitle */}
        <p style={{ color: '#8888aa', fontSize: '24px', margin: 0, textAlign: 'center', maxWidth: '800px' }}>
          Simulador de iluminación para retratos con vista 3D en tiempo real
        </p>

        {/* Features bar */}
        <div
          style={{
            display: 'flex',
            gap: '24px',
            marginTop: '32px',
            color: '#555',
            fontSize: '16px',
          }}
        >
          <span>14 Modificadores</span>
          <span>·</span>
          <span>9 Presets</span>
          <span>·</span>
          <span>Vista 3D</span>
          <span>·</span>
          <span>Diagrama interactivo</span>
          <span>·</span>
          <span>Gratuito</span>
        </div>
      </div>
    ),
    { ...size }
  )
}
