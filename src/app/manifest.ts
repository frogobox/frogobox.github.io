import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'PT Frogobox Media Indonesia',
    short_name: 'Frogobox',
    description: 'PT Frogobox Media Indonesia (Frogobox / Frogobox ID) - We Build Scalable Digital Solutions Beyond The Box',
    start_url: '/',
    display: 'standalone',
    background_color: '#0b2a23',
    theme_color: '#0b2a23',
    icons: [
      {
        src: '/icon-192x192.svg',
        sizes: '192x192',
        type: 'image/svg+xml',
      },
      {
        src: '/icon-512x512.svg',
        sizes: '512x512',
        type: 'image/svg+xml',
      },
    ],
  }
}
