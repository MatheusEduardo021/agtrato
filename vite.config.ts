import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { imagetools } from 'vite-imagetools'

/**
 * Presets de imagem (ver README):
 *  - `?picture` → fotos: AVIF + WebP + JPG em 3 larguras
 *  - `?logo`    → marcas com transparência: WebP + PNG
 */
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    imagetools({
      defaultDirectives: (url) => {
        if (url.searchParams.has('picture')) {
          return new URLSearchParams({
            w: '640;1080;1600',
            format: 'avif;webp;jpg',
            quality: '72',
            as: 'picture',
          })
        }
        if (url.searchParams.has('logo')) {
          return new URLSearchParams({ w: '400;800', format: 'webp;png', as: 'picture' })
        }
        return new URLSearchParams()
      },
    }),
  ],
})
