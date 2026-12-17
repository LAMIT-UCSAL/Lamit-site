// Prévias de compartilhamento por página (WhatsApp, Instagram, LinkedIn…) e sitemap.xml.
// O site é uma SPA e os robôs dessas redes não rodam JavaScript: eles só leem o HTML inicial.
// Depois do `vite build`, este script copia dist/index.html para dist/<rota>.html trocando título,
// descrição e capa. No Cloudflare (assets com html_handling padrão) /diretoria serve diretoria.html
// e /projetos/<slug> serve projetos/<slug>.html; o React Router assume a partir daí como sempre.
//
// Projetos (src/data/projects.js): uma página por projeto, com a capa convertida para JPG 1200×630
// em dist/og/projetos/<slug>.jpg (WebP não é lido por todos os robôs, e o recorte garante a
// proporção da prévia). O sitemap.xml também sai daqui, com as páginas fixas e todos os projetos.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { projects } from '../src/data/projects.js'

// Endereço público do site (domínio oficial)
export const SITE_URL = 'https://lamitsite.com.br'

const OG_WIDTH = 1200
const OG_HEIGHT = 630

const PAGES = {
  diretoria: {
    title: 'Diretoria | LAMIT',
    description: 'Conheça quem lidera as frentes da LAMIT, a Liga Acadêmica de Maratonas, Inovação e Tecnologia da UCSal.',
    image: '/og/diretoria.jpg',
  },
  projetos: {
    title: 'Projetos | LAMIT',
    description: 'Conheça os projetos que ligantes da LAMIT criaram em hackathons: o problema, a solução, a equipe e as premiações.',
    // Capa própria da página ainda não existe: reaproveita a da Home
    image: '/og/home.jpg',
  },
  contato: {
    title: 'Contato | LAMIT',
    description: 'Fale com a LAMIT: envie uma mensagem pelo formulário ou escreva para contato.lamit@gmail.com.',
    image: '/og/contato.jpg',
  },
  shop: {
    title: 'Shop | LAMIT',
    description: 'A loja oficial da LAMIT está chegando.',
    image: '/og/shop.jpg',
  },
  lamitrack: {
    title: 'LamiTrack | LAMIT',
    description: 'LamiTrack: a vitrine de eventos da LAMIT está chegando.',
    image: '/og/lamitrack.jpg',
  },
}

// Páginas no sitemap (shop e lamitrack ficam de fora enquanto forem "em breve")
const SITEMAP_PAGES = [
  { path: '/', priority: '1.0' },
  { path: '/diretoria', priority: '0.8' },
  { path: '/projetos', priority: '0.8' },
  { path: '/contato', priority: '0.6' },
]

const escapeAttr = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// Descrições de prévia ficam boas até ~200 caracteres; corta na última palavra inteira
function truncate(text, max = 200) {
  if (text.length <= max) return text
  return `${text.slice(0, max - 1).replace(/\s+\S*$/, '')}…`
}

function setMeta(html, attr, key, value) {
  const pattern = new RegExp(`(<meta ${attr}="${key.replace(/[:.]/g, '\\$&')}" content=")[^"]*(")`)
  if (!pattern.test(html)) throw new Error(`meta ${attr}="${key}" não encontrada no index.html`)
  return html.replace(pattern, `$1${escapeAttr(value)}$2`)
}

function renderPage(base, { path, title, description, image }) {
  const url = `${SITE_URL}/${path}`
  let html = base.replace(/<title>[^<]*<\/title>/, `<title>${escapeAttr(title)}</title>`)
  html = setMeta(html, 'name', 'description', description)
  html = setMeta(html, 'property', 'og:title', title)
  html = setMeta(html, 'property', 'og:description', description)
  html = setMeta(html, 'property', 'og:image', `${SITE_URL}${image}`)
  html = setMeta(html, 'property', 'og:url', url)
  html = setMeta(html, 'name', 'twitter:title', title)
  html = setMeta(html, 'name', 'twitter:description', description)
  html = setMeta(html, 'name', 'twitter:image', `${SITE_URL}${image}`)
  return html.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
}

const root = fileURLToPath(new URL('..', import.meta.url))
const dist = join(root, 'dist')

try {
  const base = readFileSync(join(dist, 'index.html'), 'utf8')

  for (const [route, page] of Object.entries(PAGES)) {
    writeFileSync(join(dist, `${route}.html`), renderPage(base, { path: route, ...page }))
  }

  mkdirSync(join(dist, 'projetos'), { recursive: true })
  mkdirSync(join(dist, 'og', 'projetos'), { recursive: true })

  for (const project of projects) {
    const image = `/og/projetos/${project.slug}.jpg`
    // Capa lida de public/ e recortada pelo centro para 1200×630
    await sharp(join(root, 'public', project.cover.src))
      .resize(OG_WIDTH, OG_HEIGHT, { fit: 'cover', position: 'centre' })
      .jpeg({ quality: 85, mozjpeg: true })
      .toFile(join(dist, image))

    const html = renderPage(base, {
      path: `projetos/${project.slug}`,
      title: `${project.name} | LAMIT`,
      description: truncate(`${project.name}, criado por ligantes da LAMIT no ${project.hackathon} ${project.year}. ${project.problem}`),
      image,
    })
    writeFileSync(join(dist, 'projetos', `${project.slug}.html`), html)
  }

  const urls = [
    ...SITEMAP_PAGES.map(({ path, priority }) => ({ loc: `${SITE_URL}${path}`, priority })),
    ...projects.map((project) => ({ loc: `${SITE_URL}/projetos/${project.slug}`, priority: '0.6' })),
  ]
  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map(({ loc, priority }) => `  <url>\n    <loc>${escapeAttr(loc)}</loc>\n    <priority>${priority}</priority>\n  </url>`),
    '</urlset>',
    '',
  ].join('\n')
  writeFileSync(join(dist, 'sitemap.xml'), sitemap)

  console.log(`prévias geradas: ${Object.keys(PAGES).map((r) => `${r}.html`).join(', ')}`)
  console.log(`projetos: ${projects.length} página(s) em projetos/ e capas em og/projetos/; sitemap com ${urls.length} URLs`)
} catch (error) {
  console.error('Error in og-pages:', error)
  throw new Error(`Failed to generate page previews: ${error.message}`)
}
