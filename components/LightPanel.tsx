'use client'

import { useLightingStore } from '@/store/useLightingStore'
import { MODIFIERS, MODIFIER_CATEGORIES, kelvinToHex, getModifierName, getModifierDesc } from '@/lib/modifiers'
import { ModifierType } from '@/lib/types'
import { t } from '@/lib/i18n'
import { useState } from 'react'

function Slider({
  label,
  value,
  min,
  max,
  step = 1,
  unit = '',
  onChange,
}: {
  label: string
  value: number
  min: number
  max: number
  step?: number
  unit?: string
  onChange: (v: number) => void
}) {
  return (
    <div className="flex flex-col gap-1">
      <div className="flex justify-between text-xs">
        <span className="text-[var(--text-secondary)]">{label}</span>
        <span className="text-[var(--text-primary)] font-mono">
          {value}{unit}
        </span>
      </div>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(parseFloat(e.target.value))} />
    </div>
  )
}

function ModifierPicker({ current, onSelect }: { current: ModifierType; onSelect: (m: ModifierType) => void }) {
  const [open, setOpen] = useState(false)
  const locale = useLightingStore((s) => s.locale)

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left px-3 py-2 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border)] hover:border-[var(--accent)] transition-colors text-sm flex items-center justify-between"
      >
        <span>
          <span className="mr-2">{MODIFIERS[current].icon}</span>
          {getModifierName(MODIFIERS[current], locale)}
        </span>
        <span className="text-[var(--text-secondary)]">▾</span>
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute z-50 top-full left-0 right-0 mt-1 bg-[var(--bg-secondary)] border border-[var(--border)] rounded-lg shadow-xl max-h-[300px] overflow-y-auto">
            {MODIFIER_CATEGORIES.map((cat) => {
              const mods = Object.entries(MODIFIERS).filter(([, v]) => v.category === cat)
              if (mods.length === 0) return null
              return (
                <div key={cat}>
                  <div className="px-3 py-1 text-xs text-[var(--accent)] font-semibold sticky top-0 bg-[var(--bg-secondary)]">{cat}</div>
                  {mods.map(([key, mod]) => (
                    <button
                      key={key}
                      onClick={() => { onSelect(key as ModifierType); setOpen(false) }}
                      className={`w-full text-left px-3 py-1.5 text-sm hover:bg-[var(--bg-tertiary)] flex items-center gap-2 ${key === current ? 'text-[var(--accent-hover)]' : ''}`}
                    >
                      <span className="w-5 text-center">{mod.icon}</span>
                      <span>{getModifierName(mod, locale)}</span>
                    </button>
                  ))}
                </div>
              )
            })}
          </div>
        </>
      )}
    </div>
  )
}

export default function LightPanel() {
  const lights = useLightingStore((s) => s.lights)
  const selectedLightId = useLightingStore((s) => s.selectedLightId)
  const selectLight = useLightingStore((s) => s.selectLight)
  const updateLight = useLightingStore((s) => s.updateLight)
  const removeLight = useLightingStore((s) => s.removeLight)
  const duplicateLight = useLightingStore((s) => s.duplicateLight)
  const locale = useLightingStore((s) => s.locale)

  const selectedLight = lights.find((l) => l.id === selectedLightId)

  return (
    <div className="h-full flex flex-col overflow-hidden">
      {/* Light list */}
      <div className="px-3 py-2 border-b border-[var(--border)]">
        <div className="text-xs text-[var(--text-secondary)] uppercase tracking-wider mb-2">
          {t(locale, 'panel.lights')} ({lights.length})
        </div>
        <div className="flex flex-col gap-1 max-h-[150px] overflow-y-auto">
          {lights.map((light) => (
            <button
              key={light.id}
              onClick={() => selectLight(light.id)}
              className={`flex items-center gap-2 px-2 py-1.5 rounded text-sm transition-colors ${
                light.id === selectedLightId ? 'bg-[var(--accent)]/20 text-[var(--accent-hover)]' : 'hover:bg-[var(--bg-tertiary)]'
              }`}
            >
              <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: light.enabled ? kelvinToHex(light.colorTemp) : '#333' }} />
              <span className="truncate flex-1 text-left">{light.name}</span>
              <span className="text-[10px] text-[var(--text-secondary)] font-mono">{MODIFIERS[light.modifier].icon}</span>
            </button>
          ))}
          {lights.length === 0 && <div className="text-xs text-[#555] text-center py-3">{t(locale, 'panel.addHint')}</div>}
        </div>
      </div>

      {/* Selected light controls */}
      {selectedLight ? (
        <div className="flex-1 overflow-y-auto px-3 py-3 space-y-3">
          {/* Name */}
          <input
            type="text"
            value={selectedLight.name}
            onChange={(e) => updateLight(selectedLight.id, { name: e.target.value })}
            className="w-full bg-[var(--bg-secondary)] border border-[var(--border)] rounded px-2 py-1.5 text-sm focus:outline-none focus:border-[var(--accent)]"
          />

          {/* Modifier */}
          <div>
            <label className="text-xs text-[var(--text-secondary)] mb-1 block">{t(locale, 'panel.modifier')}</label>
            <ModifierPicker current={selectedLight.modifier} onSelect={(m) => updateLight(selectedLight.id, { modifier: m })} />
            <p className="text-[10px] text-[#555] mt-1">{getModifierDesc(MODIFIERS[selectedLight.modifier], locale)}</p>
          </div>

          {/* Position sliders */}
          <Slider label={t(locale, 'panel.angle')} value={selectedLight.angle} min={0} max={360} unit="°" onChange={(v) => updateLight(selectedLight.id, { angle: v })} />
          <Slider label={t(locale, 'panel.distance')} value={selectedLight.distance} min={1} max={10} step={0.1} unit="m" onChange={(v) => updateLight(selectedLight.id, { distance: v })} />
          <Slider label={t(locale, 'panel.height')} value={selectedLight.height} min={-2} max={4} step={0.1} unit="m" onChange={(v) => updateLight(selectedLight.id, { height: v })} />
          <Slider label={t(locale, 'panel.feather')} value={selectedLight.feather} min={-45} max={45} unit="°" onChange={(v) => updateLight(selectedLight.id, { feather: v })} />

          {/* Intensity & Color */}
          <Slider label={t(locale, 'panel.intensity')} value={selectedLight.intensity} min={0} max={200} unit="%" onChange={(v) => updateLight(selectedLight.id, { intensity: v })} />
          <div>
            <Slider label={t(locale, 'panel.temperature')} value={selectedLight.colorTemp} min={2000} max={10000} step={100} unit="K" onChange={(v) => updateLight(selectedLight.id, { colorTemp: v })} />
            <div className="h-2 rounded mt-1" style={{ background: `linear-gradient(to right, ${kelvinToHex(2000)}, ${kelvinToHex(5500)}, ${kelvinToHex(10000)})` }} />
          </div>
          <div className="flex items-center gap-2">
            <label className="text-xs text-[var(--text-secondary)]">{t(locale, 'panel.color')}</label>
            <input type="color" value={selectedLight.color} onChange={(e) => updateLight(selectedLight.id, { color: e.target.value })} />
            {selectedLight.color !== '#ffffff' && (
              <button onClick={() => updateLight(selectedLight.id, { color: '#ffffff' })} className="text-[10px] text-[var(--accent)] hover:text-[var(--accent-hover)]">Reset</button>
            )}
          </div>

          {/* Toggles + Grid — grouped at bottom */}
          <div className="pt-2 border-t border-[var(--border)] space-y-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={selectedLight.enabled} onChange={(e) => updateLight(selectedLight.id, { enabled: e.target.checked })} className="accent-[var(--accent)]" />
              <span className="text-sm">{selectedLight.enabled ? t(locale, 'panel.on') : t(locale, 'panel.off')}</span>
            </label>

            {MODIFIERS[selectedLight.modifier].supportsGrid && (
              <div className="bg-[var(--bg-secondary)] rounded-lg p-2 space-y-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={selectedLight.gridAttached} onChange={(e) => updateLight(selectedLight.id, { gridAttached: e.target.checked })} className="accent-[var(--accent)]" />
                  <span className="text-xs">{t(locale, 'panel.grid')}</span>
                </label>
                {selectedLight.gridAttached && (
                  <>
                    <div className="flex gap-1">
                      {[10, 20, 30, 40].map((deg) => (
                        <button
                          key={deg}
                          onClick={() => updateLight(selectedLight.id, { gridDegrees: deg })}
                          className={`flex-1 text-[11px] py-1 rounded transition-colors ${
                            selectedLight.gridDegrees === deg ? 'bg-[var(--accent)] text-white' : 'bg-[var(--bg-tertiary)] text-[var(--text-secondary)] hover:text-white'
                          }`}
                        >
                          {deg}°
                        </button>
                      ))}
                    </div>
                    <p className="text-[10px] text-[#555]">{t(locale, 'panel.gridDesc')}</p>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            <button onClick={() => duplicateLight(selectedLight.id)} className="flex-1 text-xs py-1.5 rounded bg-[var(--bg-tertiary)] hover:bg-[var(--border)] transition-colors">
              {t(locale, 'panel.duplicate')}
            </button>
            <button onClick={() => removeLight(selectedLight.id)} className="flex-1 text-xs py-1.5 rounded bg-red-950/30 text-red-400 hover:bg-red-950/50 transition-colors">
              {t(locale, 'panel.delete')}
            </button>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center text-[#555] text-xs text-center px-4">
          {t(locale, 'panel.noSelection')}
        </div>
      )}
    </div>
  )
}
