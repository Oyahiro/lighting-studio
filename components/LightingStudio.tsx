'use client'

import { useState, useCallback } from 'react'
import Scene3D, { exportCanvasAsPNG } from './Scene3D'
import DiagramView from './DiagramView'
import LightPanel from './LightPanel'
import AddLightMenu from './AddLightMenu'
import { useLightingStore } from '@/store/useLightingStore'
import { t } from '@/lib/i18n'

const SKIN_TONES = [
  { name: 'Claro', color: '#f5deb3' },
  { name: 'Medio claro', color: '#d4a574' },
  { name: 'Medio', color: '#c68642' },
  { name: 'Oliva', color: '#a57548' },
  { name: 'Medio oscuro', color: '#8d5524' },
  { name: 'Oscuro', color: '#6b3a2a' },
]

const EYE_COLORS = [
  { name: 'Marrón', color: '#4a3728' },
  { name: 'Avellana', color: '#8b6914' },
  { name: 'Verde', color: '#2e6b3a' },
  { name: 'Azul', color: '#2e5b8b' },
  { name: 'Gris', color: '#6b7b8b' },
  { name: 'Negro', color: '#1a1410' },
]

type MobileTab = '3d' | 'diagram' | 'controls'

export default function LightingStudio() {
  const [showModelPanel, setShowModelPanel] = useState(false)
  const [mobileTab, setMobileTab] = useState<MobileTab>('3d')

  const backgroundColor = useLightingStore((s) => s.backgroundColor)
  const setBackgroundColor = useLightingStore((s) => s.setBackgroundColor)
  const ambientIntensity = useLightingStore((s) => s.ambientIntensity)
  const setAmbientIntensity = useLightingStore((s) => s.setAmbientIntensity)
  const toggleGrid = useLightingStore((s) => s.toggleGrid)
  const showGrid = useLightingStore((s) => s.showGrid)
  const clearAll = useLightingStore((s) => s.clearAll)
  const modelConfig = useLightingStore((s) => s.modelConfig)
  const updateModelConfig = useLightingStore((s) => s.updateModelConfig)
  const locale = useLightingStore((s) => s.locale)
  const setLocale = useLightingStore((s) => s.setLocale)
  const subjectDistance = useLightingStore((s) => s.subjectDistance)
  const setSubjectDistance = useLightingStore((s) => s.setSubjectDistance)

  const handleExport = useCallback(() => exportCanvasAsPNG(), [])

  return (
    <div className="h-screen flex flex-col no-select">
      {/* Header */}
      <header className="h-12 bg-[var(--bg-secondary)] border-b border-[var(--border)] flex items-center justify-between px-2 sm:px-4 flex-shrink-0 gap-2 overflow-x-auto">
        <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
          <h1 className="text-sm font-semibold tracking-wide hidden sm:block">
            <span className="text-[var(--accent)]">{t(locale, 'app.lighting')}</span>{' '}
            <span className="text-[var(--text-secondary)]">{t(locale, 'app.studio')}</span>
          </h1>
          <AddLightMenu />
        </div>

        <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
          {/* Background color */}
          <div className="flex items-center gap-1">
            <label className="text-xs text-[var(--text-secondary)] hidden md:inline">{t(locale, 'header.background')}</label>
            <input type="color" value={backgroundColor} onChange={(e) => setBackgroundColor(e.target.value)} />
          </div>

          {/* Ambient */}
          <div className="hidden sm:flex items-center gap-1">
            <label className="text-xs text-[var(--text-secondary)]">{t(locale, 'header.ambient')}</label>
            <input type="range" min={0} max={0.5} step={0.01} value={ambientIntensity} onChange={(e) => setAmbientIntensity(parseFloat(e.target.value))} className="w-14" />
            <span className="text-[10px] text-[#555] font-mono w-6">{Math.round(ambientIntensity * 100)}%</span>
          </div>

          {/* Subject distance */}
          <div className="hidden md:flex items-center gap-1">
            <label className="text-xs text-[var(--text-secondary)]">{t(locale, 'header.bgDist')}</label>
            <input type="range" min={0} max={6} step={0.5} value={subjectDistance} onChange={(e) => setSubjectDistance(parseFloat(e.target.value))} className="w-14" />
            <span className="text-[10px] text-[#555] font-mono w-6">{subjectDistance}m</span>
          </div>

          {/* Model */}
          <button
            onClick={() => setShowModelPanel(!showModelPanel)}
            className={`text-xs px-2 py-1 rounded transition-colors ${
              showModelPanel ? 'bg-[var(--accent)]/20 text-[var(--accent-hover)]' : 'bg-[var(--bg-tertiary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {t(locale, 'header.model')}
          </button>

          {/* Grid toggle */}
          <button
            onClick={toggleGrid}
            className={`text-xs px-2 py-1 rounded ${showGrid ? 'bg-[var(--accent)]/20 text-[var(--accent-hover)]' : 'bg-[var(--bg-tertiary)] text-[#555]'}`}
          >
            {t(locale, 'header.grid')}
          </button>

          {/* Export */}
          <button onClick={handleExport} className="text-xs px-2 py-1 rounded bg-[var(--bg-tertiary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">
            {t(locale, 'header.export')}
          </button>

          {/* Clear */}
          <button onClick={clearAll} className="text-xs px-2 py-1 rounded bg-[var(--bg-tertiary)] text-[#555] hover:text-red-400 hover:bg-red-950/20 transition-colors">
            {t(locale, 'header.clear')}
          </button>

          {/* Language */}
          <button
            onClick={() => setLocale(locale === 'es' ? 'en' : 'es')}
            className="text-xs px-2 py-1 rounded bg-[var(--bg-tertiary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] font-mono transition-colors"
          >
            {locale === 'es' ? 'EN' : 'ES'}
          </button>
        </div>
      </header>

      {/* Mobile tab bar */}
      <div className="lg:hidden flex border-b border-[var(--border)] bg-[var(--bg-secondary)]">
        {(['3d', 'diagram', 'controls'] as MobileTab[]).map((tab) => (
          <button
            key={tab}
            onClick={() => setMobileTab(tab)}
            className={`flex-1 py-2 text-xs uppercase tracking-wider transition-colors ${
              mobileTab === tab ? 'text-[var(--accent)] border-b-2 border-[var(--accent)]' : 'text-[var(--text-secondary)]'
            }`}
          >
            {tab === '3d' ? '3D' : tab === 'diagram' ? t(locale, 'diagram.title') : t(locale, 'panel.properties')}
          </button>
        ))}
      </div>

      {/* Main content — Desktop: 3-column, Mobile: tabs */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left: Diagram (desktop) */}
        <div className={`flex-shrink-0 border-r border-[var(--border)] bg-[var(--bg-primary)] flex-col w-[280px] xl:w-[340px] ${mobileTab === 'diagram' ? 'flex lg:flex' : 'hidden lg:flex'}`}>
          <div className="hidden lg:flex items-center px-3 py-2 border-b border-[var(--border)]">
            <span className="text-xs text-[var(--text-secondary)] uppercase tracking-wider">{t(locale, 'diagram.title')}</span>
          </div>
          <div className="flex-1 p-3 flex items-start justify-center overflow-auto">
            <DiagramView />
          </div>
        </div>

        {/* Center: 3D Preview */}
        <div className={`flex-1 relative ${mobileTab === '3d' ? 'flex lg:flex' : 'hidden lg:flex'} flex-col`}>
          <Scene3D />

          {/* Model customization overlay */}
          {showModelPanel && (
            <div className="absolute top-3 right-3 bg-[var(--bg-primary)]/95 backdrop-blur-sm rounded-lg border border-[var(--border)] p-3 w-[200px] space-y-3 z-10">
              <div className="text-xs text-[var(--text-secondary)] uppercase tracking-wider">{t(locale, 'model.title')}</div>
              <div>
                <label className="text-[11px] text-[var(--text-secondary)] block mb-1">{t(locale, 'model.skin')}</label>
                <div className="flex gap-1.5 flex-wrap">
                  {SKIN_TONES.map((tone) => (
                    <button
                      key={tone.color}
                      onClick={() => updateModelConfig({ skinTone: tone.color })}
                      className={`w-6 h-6 rounded-full border-2 transition-transform hover:scale-110 ${
                        modelConfig.skinTone === tone.color ? 'border-[var(--accent)] scale-110' : 'border-transparent'
                      }`}
                      style={{ backgroundColor: tone.color }}
                      title={tone.name}
                    />
                  ))}
                </div>
              </div>
              <div>
                <label className="text-[11px] text-[var(--text-secondary)] block mb-1">{t(locale, 'model.eyes')}</label>
                <div className="flex gap-1.5 flex-wrap">
                  {EYE_COLORS.map((eye) => (
                    <button
                      key={eye.color}
                      onClick={() => updateModelConfig({ eyeColor: eye.color })}
                      className={`w-6 h-6 rounded-full border-2 transition-transform hover:scale-110 ${
                        modelConfig.eyeColor === eye.color ? 'border-[var(--accent)] scale-110' : 'border-transparent'
                      }`}
                      style={{ backgroundColor: eye.color }}
                      title={eye.name}
                    />
                  ))}
                </div>
              </div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={modelConfig.showEars} onChange={(e) => updateModelConfig({ showEars: e.target.checked })} className="accent-[var(--accent)]" />
                <span className="text-xs">{t(locale, 'model.ears')}</span>
              </label>

              {/* Subject distance (also accessible here for mobile) */}
              <div className="md:hidden">
                <label className="text-[11px] text-[var(--text-secondary)] block mb-1">{t(locale, 'header.bgDist')}</label>
                <div className="flex items-center gap-2">
                  <input type="range" min={0} max={6} step={0.5} value={subjectDistance} onChange={(e) => setSubjectDistance(parseFloat(e.target.value))} className="flex-1" />
                  <span className="text-[10px] text-[#555] font-mono">{subjectDistance}m</span>
                </div>
              </div>
            </div>
          )}

          <div className="absolute bottom-3 left-3 text-[10px] text-[#555] font-mono hidden sm:flex items-center gap-2">
            <span>{t(locale, 'scene.hint')}</span>
            <span>·</span>
            <a href="https://christianchunga.com" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--text-secondary)] transition-colors">christianchunga.com</a>
          </div>
        </div>

        {/* Right: Controls (desktop) */}
        <div className={`flex-shrink-0 border-l border-[var(--border)] bg-[var(--bg-primary)] w-[260px] xl:w-[280px] flex-col ${mobileTab === 'controls' ? 'flex lg:flex' : 'hidden lg:flex'}`}>
          <div className="hidden lg:block px-3 py-2 border-b border-[var(--border)]">
            <span className="text-xs text-[var(--text-secondary)] uppercase tracking-wider">{t(locale, 'panel.properties')}</span>
          </div>
          <LightPanel />
        </div>
      </div>
    </div>
  )
}
