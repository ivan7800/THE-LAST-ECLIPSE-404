import { readFileSync as file, writeFileSync as put } from 'node:fs'
import { build } from 'esbuild'
const data = (name, mime) => 'data:' + mime + ';base64,' + file('media/' + name).toString('base64')
const tracks = Array.from({ length: 13 }, (_, i) => data(i + '.mp3', 'audio/mpeg'))
const css = file('ui.css', 'utf8')
  .replace('./media/night.webp', data('night.webp', 'image/webp'))
  .replace('./media/title.woff2', data('title.woff2', 'font/woff2'))
  .replace('./media/text.woff2', data('text.woff2', 'font/woff2'))
let html = file('index.html', 'utf8')
  .replace('<link rel="manifest" href="./manifest.webmanifest">', '')
  .replace('./media/icon.svg', data('192.png', 'image/png'))
  .replace('<link rel="stylesheet" href="./ui.css">', '<style>' + css + '</style>')
const res = await build({
  entryPoints: ['src/main.js'],
  bundle: true,
  minify: true,
  write: false,
  define: { PORTABLE: 'true' },
})
let js = res.outputFiles[0].text.replaceAll('</script', '<\\/script')
html = html.replace(
  '<script src="./eclipse.js"></script>',
  () => '<script>window.tleScore=' + JSON.stringify(tracks) + ';' + js + '</script>',
)
put(
  'THE-LAST-ECLIPSE-404-beta.html',
  html + '\n<!--' + file('THIRD_PARTY_NOTICES.md', 'utf8').replaceAll('--', '—') + '-->',
)
