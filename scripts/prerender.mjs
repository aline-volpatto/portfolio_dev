import { readFile, rm, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

const root = resolve(process.cwd())
const templatePath = resolve(root, 'dist/index.html')
const serverPath = resolve(root, 'dist/server/entry-server.js')
const template = await readFile(templatePath, 'utf8')
const { render } = await import(`file://${serverPath}`)
const html = template.replace('<div id="root"></div>', `<div id="root">${render()}</div>`)

await writeFile(templatePath, html)
await rm(resolve(root, 'dist/server'), { recursive: true, force: true })
