import { readFileSync, writeFileSync } from 'node:fs'
import { render } from '../dist-ssr/entry-server.js'

const indexPath = new URL('../dist/index.html', import.meta.url)
const html = readFileSync(indexPath, 'utf8')
const appHtml = render()
if (!html.includes('<div id="root"></div>')) {
  throw new Error('prerender: root placeholder not found in dist/index.html')
}
if (!appHtml.includes('Reply to the next customer')) {
  throw new Error('prerender: rendered HTML is missing hero content')
}
writeFileSync(indexPath, html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`))
console.log(`prerender: injected ${appHtml.length} bytes of homepage HTML`)
