// The GitHub connector used to publish this repo only accepts UTF-8 files,
// so binary images are stored base64-encoded and decoded into dist at build.
import { readFileSync, writeFileSync } from 'node:fs'
for (const name of ['og-image.png', 'favicon.ico', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png']) {
  const encoded = readFileSync(`public/${name}.b64`, 'utf8')
  writeFileSync(`dist/${name}`, Buffer.from(encoded, 'base64'))
  console.log(`assets: decoded ${name} into dist`)
}
