import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { renderTerminalSummary, writeBenchmarkArtifacts } from './render-report.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const PNPM_DIR = path.join(ROOT, 'node_modules/.pnpm')
const PATCH_DIR = path.join(ROOT, 'patches')
const TMP_DIR = path.join(ROOT, '.bench-tmp')

function findPkgDir(prefix, pkgName) {
  const entry = fs.readdirSync(PNPM_DIR).find((d) => d.startsWith(prefix))
  if (!entry) throw new Error(`Could not find ${prefix} in ${PNPM_DIR}`)
  return path.join(PNPM_DIR, entry, 'node_modules', pkgName)
}

const pkgJson = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'))
const wvVer = pkgJson.devDependencies['weapp-vite'].replace(/^[^\d]*/, '')
const wevuVer = pkgJson.dependencies.wevu.replace(/^[^\d]*/, '')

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
  for (const [file, content] of backups) {
    fs.writeFileSync(file, content)
  }
}

function applyPatch(patchName, cwd, verifyFile, verifyToken) {
  const res = spawnSync(
    'patch',
    ['-p1', '--batch', '--no-backup-if-mismatch', '-i', path.join(PATCH_DIR, patchName)],
    { cwd, encoding: 'utf8' },
  )
  if (res.status !== 0) {
    throw new Error(`Failed to apply ${patchName}:\n${res.stdout}\n${res.stderr}`)
  }
  const content = fs.readFileSync(path.join(cwd, verifyFile), 'utf8')
  if (!content.includes(verifyToken)) {
    throw new Error(`Patch ${patchName} appeared to apply, but ${verifyToken} was not found in ${verifyFile}`)
  }
}

function runBench(id, label, envOverrides = {}) {
  console.log(`\n\n>>> SCENARIO: ${label} <<<`)
  const outPath = path.join(TMP_DIR, `${id}.json`)
  const res = spawnSync(
    process.execPath,
    [path.join(ROOT, 'scripts/bench.mjs'), `--json-out=${outPath}`],
    {
      cwd: ROOT,
      env: { ...process.env, ...envOverrides },
      stdio: 'inherit',
    },
  )
  if (res.status !== 0) {
    throw new Error(`Benchmark failed in scenario "${label}" with exit code ${res.status}`)
  }
  return JSON.parse(fs.readFileSync(outPath, 'utf8'))
}

const wvCoreFile = fs
  .readdirSync(path.join(weappViteDir, 'dist'))
  .find((f) => /^createCompilerContextInstance-.*\.mjs$/.test(f))

fs.mkdirSync(TMP_DIR, { recursive: true })

try {
  // 1. Control: nativeSlotContext: false (vanilla)
  restoreOriginals()
  const control = runBench('control', `nativeSlotContext: false (vanilla ${wvVer})`, {
    NATIVE_SLOT_CONTEXT: 'false',
  })

  // 2. Pipeline Only on nativeSlotContext: false (independent PR 2 benefit for ordinary projects)
  restoreOriginals()
  applyPatch('pipeline-perf-weapp-vite.patch', weappViteDir, `dist/${wvCoreFile}`, 'beginBuildRealpathCache')
  const pipelineOnly = runBench(
    'pipelineOnly',
    'false + Pipeline Only · independent build/watch pipeline perf (no SlotCtx Cache)',
    { NATIVE_SLOT_CONTEXT: 'false' },
  )

  // 3. Baseline: nativeSlotContext: true (vanilla)
  restoreOriginals()
  const baseline = runBench('baseline', `nativeSlotContext: true (vanilla ${wvVer})`, {
    NATIVE_SLOT_CONTEXT: 'true',
  })

  // 4. SlotCtx Cache only (independent PR 1 benefit)
  restoreOriginals()
  applyPatch('slot-ctx-cache-wevu-compiler.patch', compilerDir, 'dist/index.mjs', 'moduleAnalysisCache')
  const prA = runBench(
    'slotCtxCache',
    'true + SlotCtx Cache · nativeSlotContext shared-module analysis cache & AST short-circuit',
    { NATIVE_SLOT_CONTEXT: 'true' },
  )

  // 5. Full Pipeline (PR 1 + PR 2 combined)
  applyPatch('pipeline-perf-weapp-vite.patch', weappViteDir, `dist/${wvCoreFile}`, 'beginBuildRealpathCache')
  const prAB = runBench(
    'fullPipeline',
    'true + Full Pipeline · SlotCtx Cache + build/watch pipeline perf',
    { NATIVE_SLOT_CONTEXT: 'true' },
  )

  const report = {
    meta: {
      timestamp: new Date().toISOString(),
      weappViteVersion: wvVer,
      wevuVersion: wevuVer,
      node: process.version,
      platform: `${os.platform()} ${os.arch()}`,
      distFileCount: baseline.distFileCount,
    },
    scenarios: { control, pipelineOnly, baseline, prA, prAB },
  }

  const { jsonPath, svgPath } = writeBenchmarkArtifacts(report)
  console.log(renderTerminalSummary(report))
  console.log(`Saved JSON:  ${path.relative(ROOT, jsonPath)}`)
  console.log(`Saved Chart: ${path.relative(ROOT, svgPath)}`)
} finally {
  restoreOriginals()
  fs.rmSync(TMP_DIR, { recursive: true, force: true })
  console.log(`\nRestored node_modules to clean unpatched weapp-vite@${wvVer}.`)
}
