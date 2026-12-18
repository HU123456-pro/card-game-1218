import { cpSync, mkdirSync, statSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { buildDossier } from './vendor/makefun-game.ts'

const output = process.env.MAKEFUN_OUTPUT_DIR || '/output'
const required = [
  'game/index.html',
  'screenshots/1-start.jpg',
  'screenshots/2-play.jpg',
  'screenshots/3-end.jpg',
  'screenshots/4-loss.jpg',
]
for (const path of required) {
  const input = statSync(new URL(path, import.meta.url), { throwIfNoEntry: false })
  if (!input?.isFile() || !input.size) {
    throw new Error('Missing or empty game input: ' + path)
  }
}
mkdirSync(output, { recursive: true })
for (const folder of ['game', 'screenshots']) {
  const source = new URL('./' + folder, import.meta.url)
  cpSync(source, join(output, folder), { recursive: true })
}

const dossier = buildDossier(output, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
})
writeFileSync(join(output, 'dossier.json'), dossier)
