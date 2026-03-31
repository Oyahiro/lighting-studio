'use client'

import { useState } from 'react'
import { useLightingStore } from '@/store/useLightingStore'
import { MODIFIERS, MODIFIER_CATEGORIES, getModifierName, getModifierDesc } from '@/lib/modifiers'
import { ModifierType } from '@/lib/types'
import { PRESETS } from '@/lib/presets'
import { t } from '@/lib/i18n'

export default function AddLightMenu() {
  const [showAdd, setShowAdd] = useState(false)
  const [showPresets, setShowPresets] = useState(false)
  const addLight = useLightingStore((s) => s.addLight)
  const loadPreset = useLightingStore((s) => s.loadPreset)
  const locale = useLightingStore((s) => s.locale)

  return (
    <div className="flex gap-2 relative">
      {/* Add Light */}
      <div className="relative">
        <button
          onClick={() => { setShowAdd(!showAdd); setShowPresets(false) }}
          className="px-3 py-1.5 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm font-medium transition-colors flex items-center gap-1"
        >
          <span className="text-lg leading-none">+</span>
          <span className="hidden sm:inline">{t(locale, 'header.addLight')}</span>
        </button>

        {showAdd && (
          <div className="absolute z-50 top-full left-0 mt-2 bg-[var(--bg-secondary)] border border-[var(--border)] rounded-lg shadow-xl w-[280px] max-h-[400px] overflow-y-auto">
            {MODIFIER_CATEGORIES.map((cat) => {
              const mods = Object.entries(MODIFIERS).filter(([, v]) => v.category === cat)
              if (mods.length === 0) return null
              return (
                <div key={cat}>
                  <div className="px-3 py-1.5 text-xs text-[var(--accent)] font-semibold sticky top-0 bg-[var(--bg-secondary)] border-b border-[var(--border)]/50">{cat}</div>
                  {mods.map(([key, mod]) => (
                    <button
                      key={key}
                      onClick={() => { addLight(key as ModifierType); setShowAdd(false) }}
                      className="w-full text-left px-3 py-2 text-sm hover:bg-[var(--bg-tertiary)] flex items-start gap-2 transition-colors"
                    >
                      <span className="w-5 text-center text-base flex-shrink-0 mt-0.5">{mod.icon}</span>
                      <div>
                        <div>{getModifierName(mod, locale)}</div>
                        <div className="text-[10px] text-[#555] mt-0.5">{getModifierDesc(mod, locale)}</div>
                      </div>
                    </button>
                  ))}
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Presets */}
      <div className="relative">
        <button
          onClick={() => { setShowPresets(!showPresets); setShowAdd(false) }}
          className="px-3 py-1.5 rounded-lg bg-[var(--bg-tertiary)] hover:bg-[var(--border)] text-sm transition-colors"
        >
          {t(locale, 'header.presets')}
        </button>

        {showPresets && (
          <div className="absolute z-50 top-full left-0 mt-2 bg-[var(--bg-secondary)] border border-[var(--border)] rounded-lg shadow-xl w-[260px] max-h-[400px] overflow-y-auto">
            {PRESETS.map((preset, i) => (
              <button
                key={i}
                onClick={() => { loadPreset(i); setShowPresets(false) }}
                className="w-full text-left px-3 py-2.5 hover:bg-[var(--bg-tertiary)] transition-colors border-b border-[var(--border)]/30 last:border-0"
              >
                <div className="text-sm font-medium">{locale === 'en' ? preset.nameEn : preset.name}</div>
                <div className="text-[10px] text-[#555] mt-0.5">{locale === 'en' ? preset.descriptionEn : preset.description}</div>
                <div className="text-[10px] text-[var(--accent)] mt-0.5">
                  {preset.lights.length} {preset.lights.length === 1 ? t(locale, 'light') : t(locale, 'lights')}
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Backdrop */}
      {(showAdd || showPresets) && <div className="fixed inset-0 z-40" onClick={() => { setShowAdd(false); setShowPresets(false) }} />}
    </div>
  )
}
