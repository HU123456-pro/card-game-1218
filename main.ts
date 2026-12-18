import { cpSync, mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { buildDossier } from './vendor/makefun-game.ts'

const out = process.env.MAKEFUN_OUTPUT_DIR || '/output'
mkdirSync(out, {recursive:true})
for (const folder of ['game','screenshots'])
  cpSync(join(import.meta.dirname,folder),join(out,folder),{recursive:true})
const dossier = buildDossier(out,{
  text_max_bytes:163840, game_max_files:993, game_max_bytes:48*1024*1024,
  game_path_max_bytes:1000, screenshots:{max:4,max_bytes:256*1024}
})
if(dossier.length>1572864) throw Error('Dossier exceeds 1.5 MiB')
writeFileSync(join(out,'dossier.json'), dossier)
