// COUNT: how many files the outer loader gets. INNER=0: no loader runs inside importModule().
import { mkdirSync, rmSync, writeFileSync } from 'node:fs'

const count = Number(process.env.COUNT ?? 100)
const hasInner = process.env.INNER !== '0'
const ids = Array.from({ length: count }, (_, id) => id)

// Turbopack's cache of an earlier build would hide the hang.
rmSync('.next', { recursive: true, force: true })
rmSync('generated', { recursive: true, force: true })
mkdirSync('generated')
for (const id of ids) {
  writeFileSync(`generated/${id}.outer`, '')
  writeFileSync(`generated/${id}.data`, `value ${id}`)
  writeFileSync(
    `generated/${id}.js`,
    hasInner
      ? `import data from './${id}.data'\nexport const value = data\n`
      : `export const value = 'value ${id}'\n`
  )
}
writeFileSync(
  'generated/all.js',
  `${ids.map((id) => `import v${id} from './${id}.outer'`).join('\n')}\nexport default [${ids.map((id) => `v${id}`).join(', ')}]\n`
)
