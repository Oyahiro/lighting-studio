import { ModifierType, ModifierConfig } from './types'

export const MODIFIERS: Record<ModifierType, ModifierConfig> = {
  'softbox-small': {
    name: 'Softbox Pequeño',
    nameEn: 'Small Softbox',
    category: 'Softbox',
    icon: '▪',
    angle: 0.4,
    penumbra: 0.75,
    intensityMult: 1.0,
    decay: 2,
    description: '60×60cm — Luz suave direccional, ideal para retratos con contraste moderado',
    descriptionEn: '60×60cm — Soft directional light, ideal for portraits with moderate contrast',
    supportsGrid: true,
    lightMap: 'square',
  },
  'softbox-medium': {
    name: 'Softbox Mediano',
    nameEn: 'Medium Softbox',
    category: 'Softbox',
    icon: '▪',
    angle: 0.6,
    penumbra: 0.85,
    intensityMult: 1.0,
    decay: 2,
    description: '90×90cm — Luz suave y envolvente, el clásico para retratos',
    descriptionEn: '90×90cm — Soft wrapping light, the classic for portraits',
    supportsGrid: true,
    lightMap: 'square',
  },
  'softbox-large': {
    name: 'Softbox Grande',
    nameEn: 'Large Softbox',
    category: 'Softbox',
    icon: '▪',
    angle: 0.9,
    penumbra: 0.95,
    intensityMult: 1.0,
    decay: 2,
    description: '120×120cm — Luz muy suave, sombras casi imperceptibles',
    descriptionEn: '120×120cm — Very soft light, nearly imperceptible shadows',
    supportsGrid: true,
    lightMap: 'square',
  },
  'octabox': {
    name: 'Octabox',
    nameEn: 'Octabox',
    category: 'Softbox',
    icon: '⬡',
    angle: 0.85,
    penumbra: 0.9,
    intensityMult: 1.0,
    decay: 2,
    description: 'Catchlight circular, luz envolvente y natural',
    descriptionEn: 'Circular catchlight, wrapping and natural light',
    supportsGrid: true,
  },
  'stripbox': {
    name: 'Stripbox',
    nameEn: 'Stripbox',
    category: 'Softbox',
    icon: '▏',
    angle: 0.5,
    penumbra: 0.7,
    intensityMult: 0.9,
    decay: 2,
    description: '30×120cm — Luz estrecha rectangular para acentuar contornos y crear rim light',
    descriptionEn: '30×120cm — Narrow rectangular light for contouring and rim lighting',
    supportsGrid: true,
    lightMap: 'strip',
  },
  'beauty-dish': {
    name: 'Beauty Dish',
    nameEn: 'Beauty Dish',
    category: 'Dish',
    icon: '◉',
    angle: 0.5,
    penumbra: 0.45,
    intensityMult: 1.2,
    decay: 2,
    description: 'Luz semi-dura con centro brillante, ideal para moda y belleza',
    descriptionEn: 'Semi-hard light with bright center, ideal for fashion and beauty',
    supportsGrid: true,
  },
  'umbrella-shoot-through': {
    name: 'Paraguas Difusor',
    nameEn: 'Shoot-Through Umbrella',
    category: 'Paraguas',
    icon: '☂',
    angle: 1.1,
    penumbra: 0.95,
    intensityMult: 0.7,
    decay: 2,
    description: 'Luz muy amplia y suave, difusión en todas direcciones',
    descriptionEn: 'Very broad and soft light, diffusion in all directions',
  },
  'umbrella-reflective': {
    name: 'Paraguas Reflectivo',
    nameEn: 'Reflective Umbrella',
    category: 'Paraguas',
    icon: '☂',
    angle: 0.9,
    penumbra: 0.8,
    intensityMult: 0.85,
    decay: 2,
    description: 'Luz amplia con más dirección que el difusor',
    descriptionEn: 'Broad light with more direction than shoot-through',
  },
  'snoot': {
    name: 'Snoot',
    nameEn: 'Snoot',
    category: 'Control',
    icon: '◸',
    angle: 0.12,
    penumbra: 0.15,
    intensityMult: 1.3,
    decay: 2,
    description: 'Haz muy estrecho y concentrado, para iluminar zonas específicas',
    descriptionEn: 'Very narrow concentrated beam for specific areas',
  },
  'barn-doors': {
    name: 'Barn Doors',
    nameEn: 'Barn Doors',
    category: 'Control',
    icon: '⊟',
    angle: 0.45,
    penumbra: 0.15,
    intensityMult: 1.0,
    decay: 2,
    description: 'Banderas ajustables para recortar la luz con precisión',
    descriptionEn: 'Adjustable flags for precise light shaping',
  },
  'fresnel': {
    name: 'Fresnel',
    nameEn: 'Fresnel',
    category: 'Óptico',
    icon: '◎',
    angle: 0.25,
    penumbra: 0.1,
    intensityMult: 1.5,
    decay: 1.5,
    description: 'Lente Fresnel — luz dura y enfocable, estilo cine',
    descriptionEn: 'Fresnel lens — hard focusable light, cinema style',
  },
  'ring-light': {
    name: 'Ring Light',
    nameEn: 'Ring Light',
    category: 'Especial',
    icon: '○',
    angle: 0.6,
    penumbra: 0.9,
    intensityMult: 0.8,
    decay: 2,
    description: 'Luz anular frontal, sombras mínimas y catchlight circular',
    descriptionEn: 'Frontal ring light, minimal shadows and circular catchlight',
  },
  'bare-bulb': {
    name: 'Bombilla Desnuda',
    nameEn: 'Bare Bulb',
    category: 'Especial',
    icon: '●',
    angle: Math.PI,
    penumbra: 0,
    intensityMult: 1.0,
    decay: 2,
    description: 'Sin modificador — luz dura omnidireccional',
    descriptionEn: 'No modifier — hard omnidirectional light',
    isPointLight: true,
  },
  'scrim': {
    name: 'Scrim / Difusor',
    nameEn: 'Scrim / Diffuser',
    category: 'Especial',
    icon: '□',
    angle: 1.2,
    penumbra: 0.98,
    intensityMult: 0.5,
    decay: 2,
    description: 'Panel difusor — suaviza cualquier fuente de luz',
    descriptionEn: 'Diffusion panel — softens any light source',
  },
}

export const MODIFIER_CATEGORIES = [
  'Softbox',
  'Dish',
  'Paraguas',
  'Control',
  'Óptico',
  'Especial',
] as const

export function kelvinToHex(kelvin: number): string {
  const temp = kelvin / 100
  let r: number, g: number, b: number

  if (temp <= 66) {
    r = 255
    g = Math.min(255, Math.max(0, 99.4708025861 * Math.log(temp) - 161.1195681661))
  } else {
    r = Math.min(255, Math.max(0, 329.698727446 * Math.pow(temp - 60, -0.1332047592)))
    g = Math.min(255, Math.max(0, 288.1221695283 * Math.pow(temp - 60, -0.0755148492)))
  }

  if (temp >= 66) {
    b = 255
  } else if (temp <= 19) {
    b = 0
  } else {
    b = Math.min(255, Math.max(0, 138.5177312231 * Math.log(temp - 10) - 305.0447927307))
  }

  const toHex = (n: number) => Math.round(n).toString(16).padStart(2, '0')
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`
}

export function getModifierName(mod: ModifierConfig, locale: string): string {
  return locale === 'en' ? mod.nameEn : mod.name
}

export function getModifierDesc(mod: ModifierConfig, locale: string): string {
  return locale === 'en' ? mod.descriptionEn : mod.description
}
