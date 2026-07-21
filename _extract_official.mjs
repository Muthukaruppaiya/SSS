import fs from 'fs'
import path from 'path'

const dir = '_official'
const out = path.join(dir, 'extracted')
fs.mkdirSync(out, { recursive: true })

for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.html'))) {
  let html = fs.readFileSync(path.join(dir, f), 'utf8')
  html = html
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<!--[\s\S]*?-->/g, '')
  let text = html
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(p|li|h[1-6]|tr)>/gi, '\n')
    .replace(/<[^>]+>/g, '')
  text = text
    .replace(/&nbsp;/g, ' ')
    .replace(/&ldquo;/g, '"')
    .replace(/&rdquo;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/&#x203A;/g, '>')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
  fs.writeFileSync(path.join(out, f.replace('.html', '.txt')), text)
  console.log(f, text.length)
}
