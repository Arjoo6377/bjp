import { readFileSync } from 'node:fs'

const msg = readFileSync(0, 'utf8')
const cleaned = msg
  .split(/\r?\n/)
  .filter((line) => !/Co-authored-by:\s*Cursor/i.test(line))
  .join('\n')

process.stdout.write(cleaned)
