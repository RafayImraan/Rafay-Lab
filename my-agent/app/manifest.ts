import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'NextDigital - Web Design & Development',
    short_name: 'NextDigital',
    description: 'Professional web design, development, SEO, and branding services',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#1F3A8A',
    icons: [
      {
        src: '/images/photo1768483680.jpg',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'maskable',
      },
      {
        src: '/images/photo1768483681.jpg',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  };
}