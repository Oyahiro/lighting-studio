import { create } from 'zustand'
import { StudioLight, ModifierType, ModelConfig, Locale } from '@/lib/types'
import { PRESETS } from '@/lib/presets'

interface LightingState {
  lights: StudioLight[]
  selectedLightId: string | null
  backgroundColor: string
  ambientIntensity: number
  showGrid: boolean
  modelConfig: ModelConfig
  locale: Locale
  subjectDistance: number // 0-6 meters from background wall

  addLight: (modifier: ModifierType) => void
  removeLight: (id: string) => void
  updateLight: (id: string, updates: Partial<StudioLight>) => void
  selectLight: (id: string | null) => void
  duplicateLight: (id: string) => void
  loadPreset: (presetIndex: number) => void
  setBackgroundColor: (color: string) => void
  setAmbientIntensity: (intensity: number) => void
  toggleGrid: () => void
  clearAll: () => void
  updateModelConfig: (updates: Partial<ModelConfig>) => void
  setLocale: (locale: Locale) => void
  setSubjectDistance: (d: number) => void
}

let nextId = Date.now()

function createLight(modifier: ModifierType, overrides?: Partial<Omit<StudioLight, 'id'>>): StudioLight {
  const id = `light-${nextId++}`
  return {
    id,
    name: overrides?.name ?? `Luz ${id.slice(-4)}`,
    modifier,
    angle: 0,
    distance: 4,
    height: 1.5,
    intensity: 100,
    colorTemp: 5500,
    color: '#ffffff',
    enabled: true,
    feather: 0,
    gridAttached: false,
    gridDegrees: 20,
    ...overrides,
  }
}

function getSavedLocale(): Locale {
  if (typeof window === 'undefined') return 'es'
  return (localStorage.getItem('ls-locale') as Locale) || 'es'
}

export const useLightingStore = create<LightingState>((set) => ({
  lights: PRESETS[0].lights.map((l) => createLight(l.modifier, l)),
  selectedLightId: null,
  backgroundColor: '#1a1a2e',
  ambientIntensity: 0.05,
  showGrid: true,
  modelConfig: {
    skinTone: '#d4a574',
    eyeColor: '#4a3728',
    showEars: true,
  },
  locale: getSavedLocale(),
  subjectDistance: 2,

  addLight: (modifier) =>
    set((state) => {
      const light = createLight(modifier)
      return { lights: [...state.lights, light], selectedLightId: light.id }
    }),

  removeLight: (id) =>
    set((state) => ({
      lights: state.lights.filter((l) => l.id !== id),
      selectedLightId: state.selectedLightId === id ? null : state.selectedLightId,
    })),

  updateLight: (id, updates) =>
    set((state) => ({
      lights: state.lights.map((l) => (l.id === id ? { ...l, ...updates } : l)),
    })),

  selectLight: (id) => set({ selectedLightId: id }),

  duplicateLight: (id) =>
    set((state) => {
      const source = state.lights.find((l) => l.id === id)
      if (!source) return state
      const newLight = createLight(source.modifier, {
        ...source,
        name: `${source.name} (copia)`,
        angle: source.angle + 15,
      })
      return { lights: [...state.lights, newLight], selectedLightId: newLight.id }
    }),

  loadPreset: (presetIndex) =>
    set(() => {
      const preset = PRESETS[presetIndex]
      if (!preset) return {}
      return {
        lights: preset.lights.map((l) => createLight(l.modifier, l)),
        selectedLightId: null,
      }
    }),

  setBackgroundColor: (color) => set({ backgroundColor: color }),
  setAmbientIntensity: (intensity) => set({ ambientIntensity: intensity }),
  toggleGrid: () => set((state) => ({ showGrid: !state.showGrid })),
  clearAll: () => set({ lights: [], selectedLightId: null }),
  updateModelConfig: (updates) =>
    set((state) => ({ modelConfig: { ...state.modelConfig, ...updates } })),
  setLocale: (locale) => {
    if (typeof window !== 'undefined') localStorage.setItem('ls-locale', locale)
    set({ locale })
  },
  setSubjectDistance: (d) => set({ subjectDistance: d }),
}))
