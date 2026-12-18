import { spawnSync } from 'node:child_process'
import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const PNPM_DIR = path.join(ROOT, 'node_modules/.pnpm')
const PATCH_DIR = path.join(ROOT, 'patches')
const DIST = path.join(ROOT, 'dist')

function findPkgDir(prefix, pkgName) {
  const entry = fs.readdirSync(PNPM_DIR).find((d) => d.startsWith(prefix))
  if (!entry) throw new Error(`Could not find ${prefix} in ${PNPM_DIR}`)
  return path.join(PNPM_DIR, entry, 'node_modules', pkgName)
}

const pkgJson = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'))
const wvVer = pkgJson.devDependencies['weapp-vite'].replace(/^[^\d]*/, '')

const compilerDir = findPkgDir(`@wevu+compiler@${wvVer}`, '@wevu/compiler')
const weappViteDir = findPkgDir(`weapp-vite@${wvVer}`, 'weapp-vite')

const backupTargets = [
  path.join(compilerDir, 'dist/index.mjs'),
  ...fs
    .readdirSync(path.join(weappViteDir, 'dist'))
    .filter((f) => /^(?:createCompilerContextInstance|package|realpathScope)-.*\.mjs$/.test(f))
    .map((f) => path.join(weappViteDir, 'dist', f)),
]
const backups = new Map(backupTargets.map((file) => [file, fs.readFileSync(file)]))

function restoreOriginals() {
  for (const [file, content] of backups) fs.writeFileSync(file, content)
}

function hashDist() {
  const map = new Map()
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name)
      if (entry.isDirectory()) walk(full)
      else {
        const rel = path.relative(DIST, full)
        map.set(rel, crypto.createHash('sha256').update(fs.readFileSync(full)).digest('hex'))
      }
    }
  }
  walk(DIST)
  return map
}

function runBuild() {
  fs.rmSync(DIST, { recursive: true, force: true })
  const res = spawnSync(
    process.execPath,
    [path.join(ROOT, 'node_modules/weapp-vite/bin/weapp-vite.js'), 'build'],
    { cwd: ROOT, encoding: 'utf8' },
  )
  if (res.status !== 0) throw new Error(`wv build failed:\n${res.stdout}\n${res.stderr}`)
  return hashDist()
}

function applyPatch(patchName, cwd) {
  const res = spawnSync(
    'patch',
    ['-p1', '--batch', '--no-backup-if-mismatch', '-i', path.join(PATCH_DIR, patchName)],
    { cwd, encoding: 'utf8' },
  )
  if (res.status !== 0) throw new Error(`Failed to apply ${patchName}:\n${res.stdout}\n${res.stderr}`)
}

try {
  restoreOriginals()
  console.log(`1/2 Building with unpatched weapp-vite@${wvVer}...`)
  const vanilla = runBuild()

  applyPatch('slot-ctx-cache-wevu-compiler.patch', compilerDir)
  applyPatch('pipeline-perf-weapp-vite.patch', weappViteDir)

  console.log('2/2 Building with SlotCtx Cache + Full Pipeline optimizations applied...')
  const patched = runBuild()

  const diffs = []
  const allKeys = new Set([...vanilla.keys(), ...patched.keys()])
  for (const key of [...allKeys].sort()) {
    if (vanilla.get(key) !== patched.get(key)) diffs.push(key)
  }

  console.log(
    `Result: vanilla=${vanilla.size} files, patched=${patched.size} files, differing=${diffs.length}`,
  )
  if (diffs.length > 0) {
    console.error('Differing files:', diffs.slice(0, 20))
    process.exitCode = 1
  } else {
    console.log('OK: All dist/ outputs are byte-for-byte identical (SHA-256 matched).')
  }
} finally {
  restoreOriginals()
}
