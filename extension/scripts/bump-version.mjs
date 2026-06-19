// Bump the extension version in manifest.json (source of truth for the store).
// Default: patch bump (1.1.0 -> 1.1.1). Pass an explicit version to override:
//   node scripts/bump-version.mjs 1.2.0
import { readFileSync, writeFileSync } from 'node:fs'

const MANIFEST = new URL('../manifest.json', import.meta.url)
const manifest = JSON.parse(readFileSync(MANIFEST, 'utf8'))

const explicit = process.argv[2]
let next
if (explicit) {
  if (!/^\d+\.\d+\.\d+$/.test(explicit)) throw new Error(`Invalid version: ${explicit}`)
  next = explicit
} else {
  const parts = manifest.version.split('.').map(Number)
  if (parts.length !== 3 || parts.some(Number.isNaN)) {
    throw new Error(`Cannot patch-bump non-semver version: ${manifest.version}`)
  }
  parts[2] += 1
  next = parts.join('.')
}

manifest.version = next
writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + '\n')
console.log(`version -> ${next}`)
