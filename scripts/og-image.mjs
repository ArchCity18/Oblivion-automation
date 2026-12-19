// The GitHub connector used to publish this repo only accepts UTF-8 files,
// so the share image is stored base64-encoded and decoded into dist at build.
import { readFileSync, writeFileSync } from 'node:fs'
const encoded = readFileSync('public/og-image.png.b64', 'utf8')
writeFileSync('dist/og-image.png', Buffer.from(encoded, 'base64'))
console.log('og-image: decoded PNG share image into dist')
