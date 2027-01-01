import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { createServer, defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { NOT_FOUND, PAGES, SITE } from './src/seo.js'

const escapeHtml = (text) =>
  text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')

const meta = (attribute, name, content) =>
  `<meta ${attribute}="${name}" content="${escapeHtml(content)}" />`

function head(page) {
  const tags = [
    `<title>${escapeHtml(page.title)}</title>`,
    meta('name', 'description', page.description),
    page.url
      ? `<link rel="canonical" href="${page.url}" />`
      : meta('name', 'robots', 'noindex'),
    page.url && meta('name', 'robots', 'max-image-preview:large'),
    meta('name', 'author', 'Carlos A. Aguilera (Malavé)'),
    meta('property', 'og:type', page.type),
    meta('property', 'og:site_name', 'Carlos A. Aguilera (Malavé)'),
    meta('property', 'og:locale', 'es_MX'),
    page.url && meta('property', 'og:url', page.url),
    meta('property', 'og:title', page.title),
    meta('property', 'og:description', page.description),
    meta('property', 'og:image', page.image),
    meta('property', 'og:image:type', 'image/jpeg'),
    meta('property', 'og:image:width', '1200'),
    meta('property', 'og:image:height', '630'),
    meta('property', 'og:image:alt', page.imageAlt),
    meta('name', 'twitter:card', 'summary_large_image'),
    page.schema && `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': page.schema }).replaceAll('<', '\\u003c')}</script>`,
  ]
  return tags.filter(Boolean).join('\n    ')
}

const sitemap = (date) => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${PAGES.map(({ url }) => `  <url>\n    <loc>${url}</loc>\n    <lastmod>${date}</lastmod>\n  </url>`).join('\n')}
</urlset>
`

/* Escribe cada página con su contenido y su cabecera, para que buscadores y redes
   la lean sin ejecutar JavaScript. Si falta algo, la compilación falla en vez de
   publicar páginas vacías. */
function prerender() {
  let config

  return {
    name: 'prerender',
    apply: 'build',
    configResolved(resolved) {
      config = resolved
    },
    async closeBundle() {
      const outDir = path.resolve(config.root, config.build.outDir)
      const template = await readFile(path.join(outDir, 'index.html'), 'utf8')
      const server = await createServer({
        root: config.root,
        appType: 'custom',
        logLevel: 'error',
        // Sin esto, compilar estropea la caché de un `pnpm dev` abierto.
        cacheDir: 'node_modules/.vite-prerender',
        optimizeDeps: { noDiscovery: true },
        server: { middlewareMode: true, ws: false },
      })

      try {
        const { render } = await server.ssrLoadModule('/src/entry-server.jsx')
        for (const page of [...PAGES, NOT_FOUND]) {
          const content = render(page.path)
          if (!content.includes('<h1')) throw new Error(`${page.path} se ha generado sin contenido`)

          const html = template
            .replace(/<!-- seo:[\s\S]*<!-- \/seo -->/, () => head(page))
            .replace('<div id="root"></div>', () => `<div id="root">${content}</div>`)
          if (!html.includes(content) || !html.includes(escapeHtml(page.title))) {
            throw new Error(`index.html no tiene los huecos que necesita ${page.path}`)
          }

          const file = page === NOT_FOUND ? '404.html' : path.join(page.path, 'index.html')
          await mkdir(path.dirname(path.join(outDir, file)), { recursive: true })
          await writeFile(path.join(outDir, file), html)
        }
      } finally {
        await server.close()
      }

      await writeFile(path.join(outDir, 'sitemap.xml'), sitemap(new Date().toISOString().slice(0, 10)))
      await writeFile(path.join(outDir, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), prerender()],
})
