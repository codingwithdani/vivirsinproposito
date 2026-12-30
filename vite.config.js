import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { META } from './src/pages/VivirSinProposito/meta.js'

const escapeHtml = (text) =>
  text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')

/* Copia index.html a la ruta de la página cambiando sus etiquetas de cabecera.
   Si una etiqueta no aparece, la compilación falla en vez de publicar datos mal. */
function pageHtml({ path: route, url, title, description, image, imageAlt }) {
  let outDir

  const replacements = [
    [/(<title[^>]*>)[^<]*/, title],
    [/(<link [^>]*rel="canonical" href=")[^"]*/, url],
    [/(<meta [^>]*name="description" content=")[^"]*/, description],
    [/(<meta [^>]*property="og:type" content=")[^"]*/, 'book'],
    [/(<meta [^>]*property="og:url" content=")[^"]*/, url],
    [/(<meta [^>]*property="og:title" content=")[^"]*/, title],
    [/(<meta [^>]*property="og:description" content=")[^"]*/, description],
    [/(<meta [^>]*property="og:image" content=")[^"]*/, image],
    [/(<meta [^>]*property="og:image:alt" content=")[^"]*/, imageAlt],
    [/(<meta [^>]*name="twitter:title" content=")[^"]*/, title],
    [/(<meta [^>]*name="twitter:description" content=")[^"]*/, description],
    [/(<meta [^>]*name="twitter:image" content=")[^"]*/, image],
  ]

  return {
    name: 'page-html',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir)
    },
    async closeBundle() {
      let html = await readFile(path.join(outDir, 'index.html'), 'utf8')
      for (const [pattern, value] of replacements) {
        if (!pattern.test(html)) throw new Error(`index.html no contiene ${pattern}`)
        html = html.replace(pattern, (_, start) => start + escapeHtml(value))
      }
      const folder = path.join(outDir, route)
      await mkdir(folder, { recursive: true })
      await writeFile(path.join(folder, 'index.html'), html)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), pageHtml(META)],
})
