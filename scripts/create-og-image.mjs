import { execFileSync } from 'node:child_process'
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const folder = mkdtempSync(join(tmpdir(), 'portfolio-og-'))
const svg = join(folder, 'og-image.svg')
const output = join(process.cwd(), 'public/og-image.png')

writeFileSync(svg, `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#1E1B18"/>
  <text x="80" y="290" fill="#F3EDE4" font-family="Bricolage Grotesque, sans-serif" font-size="92" font-weight="800">Aline Volpatto</text>
  <text x="84" y="370" fill="#C98A50" font-family="DM Mono, monospace" font-size="28">Desenvolvedora Full Stack Júnior</text>
</svg>`)

execFileSync('/usr/bin/sips', ['-s', 'format', 'png', svg, '--out', output], { stdio: 'inherit' })
rmSync(folder, { recursive: true, force: true })
