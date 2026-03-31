export type Locale = 'es' | 'en'

export type ModifierType =
  | 'softbox-small'
  | 'softbox-medium'
  | 'softbox-large'
  | 'octabox'
  | 'stripbox'
  | 'beauty-dish'
  | 'umbrella-shoot-through'
  | 'umbrella-reflective'
  | 'snoot'
  | 'barn-doors'
  | 'fresnel'
  | 'ring-light'
  | 'bare-bulb'
  | 'scrim'

export interface ModifierConfig {
  name: string
  nameEn: string
  category: string
  icon: string
  angle: number
  penumbra: number
  intensityMult: number
  decay: number
  description: string
  descriptionEn: string
  isPointLight?: boolean
  supportsGrid?: boolean
  lightMap?: 'strip' | 'square'
}

export interface StudioLight {
  id: string
  name: string
  modifier: ModifierType
  angle: number
  distance: number
  height: number
  intensity: number
  colorTemp: number
  color: string
  enabled: boolean
  feather: number
  gridAttached: boolean
  gridDegrees: number
}

export type StudioLightPreset = Omit<StudioLight, 'id' | 'gridAttached' | 'gridDegrees'> & {
  gridAttached?: boolean
  gridDegrees?: number
}

export interface LightingPreset {
  name: string
  nameEn: string
  description: string
  descriptionEn: string
  lights: StudioLightPreset[]
}

export interface ModelConfig {
  skinTone: string
  eyeColor: string
  showEars: boolean
}
