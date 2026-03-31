import type { Metadata, Viewport } from 'next'
import './globals.css'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://lighting-studio-eight.vercel.app'
const SITE_NAME = 'Lighting Studio'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0f0f14',
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Lighting Studio — Simulador de Iluminación para Retratos | Portrait Lighting Simulator',
    template: '%s | Lighting Studio',
  },
  description:
    'Simulador interactivo de iluminación para fotografía de retrato. Diseña esquemas de luz con softbox, beauty dish, stripbox y más modificadores en tiempo real con vista 3D. Free online portrait lighting simulator with real-time 3D preview.',
  keywords: [
    // Spanish
    'simulador de iluminación',
    'iluminación para retratos',
    'esquema de iluminación',
    'fotografía de retrato',
    'diagrama de luces',
    'modificadores de luz',
    'softbox simulador',
    'beauty dish',
    'stripbox',
    'iluminación Rembrandt',
    'iluminación butterfly',
    'iluminación split',
    'estudio fotográfico virtual',
    'planificador de iluminación',
    'herramienta de iluminación fotográfica',
    // English
    'portrait lighting simulator',
    'lighting setup tool',
    'virtual lighting studio',
    'photography lighting diagram',
    'light modifier simulator',
    'softbox simulator',
    'beauty dish lighting',
    'rembrandt lighting setup',
    'butterfly lighting setup',
    'split lighting',
    'loop lighting',
    'clamshell lighting',
    'studio lighting planner',
    'free lighting simulator',
    '3D lighting preview',
    'portrait photography tool',
    'online lighting studio',
    'photography education tool',
  ],
  authors: [{ name: 'Christian Chunga', url: 'https://christianchunga.com' }],
  creator: 'Christian Chunga',
  publisher: 'Christian Chunga',
  applicationName: 'Lighting Studio',
  category: 'Photography',
  classification: 'Photography Tools',

  openGraph: {
    type: 'website',
    locale: 'es_ES',
    alternateLocale: 'en_US',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: 'Lighting Studio — Simulador de Iluminación para Retratos',
    description:
      'Diseña esquemas de iluminación para fotografía de retrato con vista 3D en tiempo real. 14 modificadores de luz, 9 presets profesionales, diagramas interactivos y exportación PNG.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Lighting Studio — Simulador de iluminación para retratos con vista 3D',
        type: 'image/png',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Lighting Studio — Portrait Lighting Simulator',
    description:
      'Free interactive portrait lighting simulator with real-time 3D preview. Design lighting setups with 14 modifiers, 9 pro presets, and interactive diagrams.',
    images: ['/og-image.png'],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  alternates: {
    canonical: SITE_URL,
    languages: {
      'es': SITE_URL,
      'en': SITE_URL,
    },
  },

  manifest: '/manifest.json',

  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-touch-icon.png',
  },

  other: {
    'mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-status-bar-style': 'black-translucent',
  },
}

function JsonLd() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        '@id': `${SITE_URL}/#app`,
        name: 'Lighting Studio',
        alternateName: ['Portrait Lighting Simulator', 'Simulador de Iluminación para Retratos', 'Virtual Lighting Studio'],
        description:
          'Interactive portrait lighting simulator with real-time 3D preview. Design lighting setups with 14 professional modifiers including softbox, beauty dish, stripbox, fresnel, and more. Features 9 classic presets like Rembrandt, Butterfly, Split, and Clamshell lighting.',
        url: SITE_URL,
        applicationCategory: 'PhotographyApplication',
        operatingSystem: 'Any',
        browserRequirements: 'Requires WebGL support',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        featureList: [
          'Real-time 3D lighting preview',
          'Interactive 2D lighting diagram',
          '14 professional light modifiers',
          '9 classic lighting presets',
          'Honeycomb grid attachment support',
          'Color temperature control (2000-10000K)',
          'Adjustable light intensity, height, distance, and feather',
          'Customizable skin tone and eye color',
          'Background distance control',
          'Export as PNG',
          'Spanish and English interface',
          'Responsive design for desktop and mobile',
        ],
        screenshot: `${SITE_URL}/og-image.png`,
        inLanguage: ['es', 'en'],
        isAccessibleForFree: true,
        author: {
          '@type': 'Person',
          name: 'Christian Chunga',
          url: 'https://christianchunga.com',
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        description: 'Free online portrait lighting simulator with real-time 3D preview',
        inLanguage: ['es', 'en'],
      },
      {
        '@type': 'FAQPage',
        '@id': `${SITE_URL}/#faq`,
        mainEntity: [
          {
            '@type': 'Question',
            name: '¿Qué es Lighting Studio?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Lighting Studio es un simulador gratuito de iluminación para fotografía de retrato. Permite diseñar esquemas de luz con 14 modificadores profesionales y ver el resultado en tiempo real con una vista 3D interactiva.',
            },
          },
          {
            '@type': 'Question',
            name: 'What is Lighting Studio?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Lighting Studio is a free portrait photography lighting simulator. It lets you design lighting setups with 14 professional modifiers and see results in real-time with an interactive 3D preview.',
            },
          },
          {
            '@type': 'Question',
            name: '¿Qué modificadores de luz están disponibles?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Softbox (pequeño, mediano, grande), Octabox, Stripbox, Beauty Dish, Paraguas Difusor, Paraguas Reflectivo, Snoot, Barn Doors, Fresnel, Ring Light, Bombilla Desnuda y Scrim. Además, los softboxes, octabox, stripbox y beauty dish soportan panales (honeycomb grids) de 10°, 20°, 30° y 40°.',
            },
          },
          {
            '@type': 'Question',
            name: 'What lighting presets are included?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Rembrandt, Butterfly/Paramount, Split, Loop, Clamshell, Rim/Backlight, High Key, Dramatic Low Key, and Film Noir. Each preset is a professionally designed starting point that you can customize.',
            },
          },
        ],
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  )
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <JsonLd />
      </head>
      <body>{children}</body>
    </html>
  )
}
