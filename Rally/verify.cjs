const fs = require('node:fs')
const path = require('node:path')
const {spawnSync} = require('node:child_process')
const candidate = process.argv[2]
if (!['challenge', 'final'].includes(candidate)) {
  console.error('Usage: node verify.cjs challenge   or   node verify.cjs final')
  process.exit(2)
}
const dir = path.join(__dirname, candidate)
if (candidate === 'challenge') {
  for (const file of ['index.html', 'SPEC.md', 'rules.js', 'rules.test.js', 'ui.test.js', 'AGENTS.md']) {
    const original = fs.readFileSync(path.join(__dirname, 'final', file))
    if (!original.equals(fs.readFileSync(path.join(dir, file)))) {
      console.error('Review required. Protected file changed: ' + file)
      process.exit(1)
    }
  }
  console.log('The approved rules, checks and board markup are unchanged.')
}
const run = spawnSync(process.execPath, ['--test', 'rules.test.js', 'ui.test.js'], {
  cwd:dir, stdio:'inherit'
})
if (run.error) throw run.error
process.exitCode = run.status ?? 1
