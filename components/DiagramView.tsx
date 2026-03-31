'use client'

import { useRef, useCallback, useState, useEffect } from 'react'
import { useLightingStore } from '@/store/useLightingStore'
import { MODIFIERS } from '@/lib/modifiers'
import { t } from '@/lib/i18n'

const DIAGRAM_SIZE = 400
const CENTER = DIAGRAM_SIZE / 2
const MAX_DISTANCE = 10
const SCALE = (DIAGRAM_SIZE - 60) / (MAX_DISTANCE * 2)

function angleToPx(angleDeg: number, distance: number): { x: number; y: number } {
  const rad = ((angleDeg - 90) * Math.PI) / 180
  return {
    x: CENTER + Math.cos(rad) * distance * SCALE,
    y: CENTER - Math.sin(rad) * distance * SCALE,
  }
}

function pxToAngleDistance(px: number, py: number): { angle: number; distance: number } {
  const dx = px - CENTER
  const dy = py - CENTER
  const distance = Math.sqrt(dx * dx + dy * dy) / SCALE
  let angle = (Math.atan2(dy, dx) * 180) / Math.PI
  angle = 90 - angle
  if (angle < 0) angle += 360
  if (angle > 360) angle -= 360
  return {
    angle: Math.round(angle),
    distance: Math.min(MAX_DISTANCE, Math.max(1, Math.round(distance * 10) / 10)),
  }
}

export default function DiagramView() {
  const svgRef = useRef<SVGSVGElement>(null)
  const [dragging, setDragging] = useState<string | null>(null)
  const lights = useLightingStore((s) => s.lights)
  const selectedLightId = useLightingStore((s) => s.selectedLightId)
  const selectLight = useLightingStore((s) => s.selectLight)
  const updateLight = useLightingStore((s) => s.updateLight)
  const showGrid = useLightingStore((s) => s.showGrid)
  const locale = useLightingStore((s) => s.locale)
  const subjectDistance = useLightingStore((s) => s.subjectDistance)

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!dragging) return
      const svg = svgRef.current
      if (!svg) return
      const rect = svg.getBoundingClientRect()
      const px = ((e.clientX - rect.left) / rect.width) * DIAGRAM_SIZE
      const py = ((e.clientY - rect.top) / rect.height) * DIAGRAM_SIZE
      const { angle, distance } = pxToAngleDistance(px, py)
      updateLight(dragging, { angle, distance })
    },
    [dragging, updateLight]
  )

  const handleMouseUp = useCallback(() => setDragging(null), [])

  useEffect(() => {
    if (dragging) {
      window.addEventListener('mousemove', handleMouseMove)
      window.addEventListener('mouseup', handleMouseUp)
      return () => {
        window.removeEventListener('mousemove', handleMouseMove)
        window.removeEventListener('mouseup', handleMouseUp)
      }
    }
  }, [dragging, handleMouseMove, handleMouseUp])

  // Touch support
  const handleTouchMove = useCallback(
    (e: TouchEvent) => {
      if (!dragging) return
      const svg = svgRef.current
      if (!svg) return
      e.preventDefault()
      const touch = e.touches[0]
      const rect = svg.getBoundingClientRect()
      const px = ((touch.clientX - rect.left) / rect.width) * DIAGRAM_SIZE
      const py = ((touch.clientY - rect.top) / rect.height) * DIAGRAM_SIZE
      const { angle, distance } = pxToAngleDistance(px, py)
      updateLight(dragging, { angle, distance })
    },
    [dragging, updateLight]
  )

  const handleTouchEnd = useCallback(() => setDragging(null), [])

  useEffect(() => {
    if (dragging) {
      window.addEventListener('touchmove', handleTouchMove, { passive: false })
      window.addEventListener('touchend', handleTouchEnd)
      return () => {
        window.removeEventListener('touchmove', handleTouchMove)
        window.removeEventListener('touchend', handleTouchEnd)
      }
    }
  }, [dragging, handleTouchMove, handleTouchEnd])

  const gridRings = [2, 4, 6, 8]

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${DIAGRAM_SIZE} ${DIAGRAM_SIZE}`}
      className="w-full h-auto max-h-full"
    >
      <rect width={DIAGRAM_SIZE} height={DIAGRAM_SIZE} fill="#12121a" rx="8" />

      {/* Grid */}
      {showGrid && (
        <g opacity="0.15">
          {gridRings.map((r) => (
            <circle key={r} cx={CENTER} cy={CENTER} r={r * SCALE} fill="none" stroke="#6366f1" strokeWidth="0.5" />
          ))}
          <line x1={CENTER} y1={20} x2={CENTER} y2={DIAGRAM_SIZE - 20} stroke="#6366f1" strokeWidth="0.5" />
          <line x1={20} y1={CENTER} x2={DIAGRAM_SIZE - 20} y2={CENTER} stroke="#6366f1" strokeWidth="0.5" />
          {[45, 135].map((a) => {
            const rad = (a * Math.PI) / 180
            const r = DIAGRAM_SIZE / 2 - 20
            return (
              <line
                key={a}
                x1={CENTER - Math.cos(rad) * r}
                y1={CENTER - Math.sin(rad) * r}
                x2={CENTER + Math.cos(rad) * r}
                y2={CENTER + Math.sin(rad) * r}
                stroke="#6366f1"
                strokeWidth="0.3"
              />
            )
          })}
        </g>
      )}

      {showGrid &&
        gridRings.map((r) => (
          <text key={`l-${r}`} x={CENTER + r * SCALE + 3} y={CENTER - 3} fill="#6366f188" fontSize="9" fontFamily="monospace">
            {r}m
          </text>
        ))}

      {/* Subject */}
      <g>
        <circle cx={CENTER} cy={CENTER} r="14" fill="#d4a574" />
        <circle cx={CENTER} cy={CENTER + 3} r="10" fill="#c49564" />
        <polygon points={`${CENTER},${CENTER + 18} ${CENTER - 4},${CENTER + 12} ${CENTER + 4},${CENTER + 12}`} fill="#d4a574" />
        <text x={CENTER} y={CENTER - 22} fill="#888" fontSize="9" textAnchor="middle" fontFamily="monospace">
          {t(locale, 'diagram.subject')}
        </text>
      </g>

      {/* Labels */}
      <text x={CENTER} y={DIAGRAM_SIZE - 6} fill="#555" fontSize="9" textAnchor="middle" fontFamily="monospace">
        {t(locale, 'diagram.front')}
      </text>
      <text x={CENTER} y={16} fill="#555" fontSize="9" textAnchor="middle" fontFamily="monospace">
        {t(locale, 'diagram.back')}
      </text>
      <text x={10} y={CENTER + 3} fill="#555" fontSize="9" textAnchor="start" fontFamily="monospace">
        {t(locale, 'diagram.left')}
      </text>
      <text x={DIAGRAM_SIZE - 10} y={CENTER + 3} fill="#555" fontSize="9" textAnchor="end" fontFamily="monospace">
        {t(locale, 'diagram.right')}
      </text>

      {/* Background wall — behind subject (top of diagram) */}
      {(() => {
        const wallDist = 3 + subjectDistance // wall distance from subject in meters
        const wallY = CENTER - wallDist * SCALE // Y position (up = behind)
        if (wallY < 10) return null // off-diagram
        const wallHalfWidth = Math.min(5 * SCALE, CENTER - 15) // 10m wide wall, clamped
        return (
          <g>
            <line
              x1={CENTER - wallHalfWidth}
              y1={wallY}
              x2={CENTER + wallHalfWidth}
              y2={wallY}
              stroke="#555"
              strokeWidth="2"
              strokeDasharray="6 3"
            />
            <text x={CENTER} y={wallY - 5} fill="#555" fontSize="8" textAnchor="middle" fontFamily="monospace">
              {locale === 'en' ? 'WALL' : 'FONDO'} ({(wallDist).toFixed(1)}m)
            </text>
          </g>
        )
      })()}

      {/* Beams */}
      {lights.map((light) => {
        if (!light.enabled) return null
        const mod = MODIFIERS[light.modifier]
        const pos = angleToPx(light.angle, light.distance)
        const beamAngle = mod.angle * 30
        const dirRad = Math.atan2(CENTER - pos.y, CENTER - pos.x)
        const featherOffset = (light.feather * Math.PI) / 180
        const aimRad = dirRad + featherOffset
        const beamLen = Math.min(light.distance * SCALE * 0.8, 80)

        const lRad = aimRad - (beamAngle * Math.PI) / 180
        const rRad = aimRad + (beamAngle * Math.PI) / 180

        return (
          <polygon
            key={`beam-${light.id}`}
            points={`${pos.x},${pos.y} ${pos.x + Math.cos(lRad) * beamLen},${pos.y + Math.sin(lRad) * beamLen} ${pos.x + Math.cos(rRad) * beamLen},${pos.y + Math.sin(rRad) * beamLen}`}
            fill={light.color === '#ffffff' ? '#ffeebb' : light.color}
            opacity={light.id === selectedLightId ? 0.25 : 0.12}
          />
        )
      })}

      {/* Light icons */}
      {lights.map((light) => {
        const pos = angleToPx(light.angle, light.distance)
        const isSelected = light.id === selectedLightId
        const mod = MODIFIERS[light.modifier]

        return (
          <g
            key={light.id}
            opacity={light.enabled ? 1 : 0.3}
            style={{ cursor: 'grab' }}
            onMouseDown={(e) => {
              e.preventDefault()
              selectLight(light.id)
              setDragging(light.id)
            }}
            onTouchStart={(e) => {
              selectLight(light.id)
              setDragging(light.id)
            }}
            onClick={(e) => {
              e.stopPropagation()
              selectLight(light.id)
            }}
          >
            {isSelected && (
              <circle cx={pos.x} cy={pos.y} r="16" fill="none" stroke="#6366f1" strokeWidth="2" strokeDasharray="4 2" />
            )}
            <circle
              cx={pos.x}
              cy={pos.y}
              r="11"
              fill={isSelected ? '#6366f1' : '#333345'}
              stroke={isSelected ? '#818cf8' : '#555'}
              strokeWidth="1.5"
            />
            <text x={pos.x} y={pos.y + 4} textAnchor="middle" fontSize="11" fill="white">
              {mod.icon}
            </text>
            <text x={pos.x} y={pos.y - 16} textAnchor="middle" fontSize="8" fill={isSelected ? '#818cf8' : '#888'} fontFamily="monospace">
              {light.name}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
