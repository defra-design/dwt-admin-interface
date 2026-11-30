//
// Rebuilds the VS Code (GitHub Copilot) instructions in .github/instructions/
// from the Cursor rules in .cursor/rules/, so both always say the same thing.
//
//   npm run sync-rules
//
// Only the frontmatter changes:
//   alwaysApply: true   becomes   applyTo: "**"
//   globs: ...          becomes   applyTo: "..."
//   description only    stays     description only (Copilot uses it when relevant)
// Links to other rules (`spacing.mdc`) are changed to the new file names.
// Files in .github/instructions/ with no matching Cursor rule are deleted.
//

const fs = require('fs')
const path = require('path')

const root = path.join(__dirname, '..')
const rulesDir = path.join(root, '.cursor', 'rules')
const outDir = path.join(root, '.github', 'instructions')

function findRules (dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) return findRules(full)
    return entry.name.endsWith('.mdc') ? [full] : []
  })
}

function readFrontmatter (source, file) {
  const match = source.match(/^---\n([\s\S]*?)\n---\n/)
  if (!match) throw new Error(`No frontmatter in ${file}`)
  const fields = {}
  match[1].split('\n').forEach(line => {
    const i = line.indexOf(':')
    if (i > 0) fields[line.slice(0, i).trim()] = line.slice(i + 1).trim()
  })
  return { fields, body: source.slice(match[0].length) }
}

fs.mkdirSync(outDir, { recursive: true })
const written = new Set()

for (const file of findRules(rulesDir)) {
  const relative = path.relative(root, file)
  const { fields, body } = readFrontmatter(fs.readFileSync(file, 'utf8'), relative)
  const applyTo = fields.alwaysApply === 'true' ? '**' : fields.globs

  const frontmatter = ['---', `description: ${JSON.stringify(fields.description || '')}`]
  if (applyTo) frontmatter.push(`applyTo: ${JSON.stringify(applyTo)}`)
  frontmatter.push('---', '')

  const notice = `<!-- Generated from ${relative} by npm run sync-rules. Edit that file, not this one. -->\n`
  const links = body.replace(/`(?:(?:[a-z-]+)\/)?([a-z-]+)\.mdc`/g, '`$1.instructions.md`')

  const name = path.basename(file, '.mdc') + '.instructions.md'
  fs.writeFileSync(path.join(outDir, name), frontmatter.join('\n') + notice + links)
  written.add(name)
}

for (const name of fs.readdirSync(outDir)) {
  if (name.endsWith('.instructions.md') && !written.has(name)) {
    fs.unlinkSync(path.join(outDir, name))
    console.log(`Deleted ${name} (no matching Cursor rule)`)
  }
}

console.log(`Synced ${written.size} rules to .github/instructions/`)
