import { spawn } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { performance } from 'node:perf_hooks'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const DIST = path.join(ROOT, 'dist')
const WV_BIN = path.join(ROOT, 'node_modules/weapp-vite/bin/weapp-vite.js')

const args = new Set(process.argv.slice(2))
const cpuProf = args.has('--cpu-prof')
const skipDev = args.has('--build-only')
const jsonOutPath = process.argv.find((arg) => arg.startsWith('--json-out='))?.split('=')[1]
const edits = Number(
  process.argv.find((arg) => arg.startsWith('--edits='))?.split('=')[1] ?? 3,
)
const nativeSlotContext = process.env.NATIVE_SLOT_CONTEXT !== 'false'

function fmtSec(ms) {
  return `${(ms / 1000).toFixed(2)}s (${Math.round(ms)}ms)`
}

function stripAnsi(str) {
  return str.replace(/\x1b\[[0-9;]*m/g, '')
}

function cleanDist() {
  fs.rmSync(DIST, { recursive: true, force: true })
  fs.rmSync(path.join(ROOT, 'node_modules/.vite'), { recursive: true, force: true })
}

async function runColdBuild() {
  cleanDist()
  const nodeArgs = []
  if (cpuProf) {
    const profDir = path.join(ROOT, '.bench-profiles')
    fs.mkdirSync(profDir, { recursive: true })
    nodeArgs.push('--cpu-prof', `--cpu-prof-dir=${profDir}`, '--cpu-prof-name=cold-build.cpuprofile')
  }
  nodeArgs.push(WV_BIN, 'build')

  const start = performance.now()
  await new Promise((resolve, reject) => {
    const child = spawn(process.execPath, nodeArgs, {
      cwd: ROOT,
      env: { ...process.env },
      stdio: ['ignore', 'pipe', 'pipe'],
    })
    let stderr = ''
    let stdout = ''
    child.stdout.on('data', (d) => {
      stdout += d.toString()
    })
    child.stderr.on('data', (d) => {
      stderr += d.toString()
    })
    child.on('error', reject)
    child.on('exit', (code) => {
      if (code === 0) resolve()
      else reject(new Error(`wv build exited with ${code}\n${stdout}\n${stderr}`))
    })
  })
  const elapsed = performance.now() - start

  const distFiles = []
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name)
      if (entry.isDirectory()) walk(full)
      else distFiles.push(full)
    }
  }
  walk(DIST)
  return { elapsed, distFileCount: distFiles.length }
}

async function waitForCondition(checkFn, timeoutMs, label) {
  const deadline = performance.now() + timeoutMs
  while (performance.now() < deadline) {
    if (checkFn()) return
    await new Promise((r) => setTimeout(r, 25))
  }
  throw new Error(`Timed out after ${timeoutMs}ms waiting for: ${label}`)
}

async function runDevWatchBench() {
  cleanDist()

  const pageFile = path.join(ROOT, 'src/pages/demo-01.vue')
  const originalPage = fs.readFileSync(pageFile, 'utf8')
  const sharedFile = path.join(ROOT, 'src/shared/context.ts')
  const originalShared = fs.readFileSync(sharedFile, 'utf8')
  const distPageJs = path.join(DIST, 'pages/demo-01.js')
  const distAppJson = path.join(DIST, 'app.json')

  const nodeArgs = []
  if (cpuProf) {
    const profDir = path.join(ROOT, '.bench-profiles')
    fs.mkdirSync(profDir, { recursive: true })
    nodeArgs.push('--cpu-prof', `--cpu-prof-dir=${profDir}`, '--cpu-prof-name=dev-watch.cpuprofile')
  }
  nodeArgs.push(WV_BIN, 'dev')

  const child = spawn(process.execPath, nodeArgs, {
    cwd: ROOT,
    env: { ...process.env },
    stdio: ['ignore', 'pipe', 'pipe'],
  })

  let outputLog = ''
  let devReady = false
  let rebuildCount = 0
  let lastReportedRebuildMs = null

  const onChunk = (chunk) => {
    const text = stripAnsi(chunk.toString())
    outputLog += text
    for (const line of text.split(/\r?\n/)) {
      const trimmed = line.trim()
      if (!trimmed) continue
      if (trimmed.includes('开发服务已就绪') || /watching for file changes/i.test(trimmed)) {
        devReady = true
      }
      if (trimmed.includes('已重新构建')) {
        rebuildCount++
        const m = trimmed.match(/([\d.]+)\s*ms/)
        if (m) lastReportedRebuildMs = Number(m[1])
      }
    }
  }
  child.stdout.on('data', onChunk)
  child.stderr.on('data', onChunk)

  const cleanup = async () => {
    fs.writeFileSync(pageFile, originalPage, 'utf8')
    fs.writeFileSync(sharedFile, originalShared, 'utf8')
    if (child.exitCode === null) {
      child.kill('SIGTERM')
      await new Promise((r) => {
        const t = setTimeout(() => {
          if (child.exitCode === null) child.kill('SIGKILL')
          r()
        }, 3000)
        child.once('exit', () => {
          clearTimeout(t)
          r()
        })
      })
    }
  }

  try {
    const devStart = performance.now()
    await waitForCondition(
      () =>
        devReady &&
        fs.existsSync(distAppJson) &&
        fs.existsSync(distPageJs) &&
        fs.readFileSync(distPageJs, 'utf8').includes('DEMO_PAGE_01_V0'),
      180_000,
      'initial wv dev startup',
    )
    const devColdMs = performance.now() - devStart

    // Wait for watcher to settle before measuring incremental watch rebuilds
    await new Promise((r) => setTimeout(r, 800))

    const editTimings = []
    const reportedTimings = []
    for (let i = 1; i <= edits; i++) {
      const marker = `DEMO_PAGE_01_V${i}`
      const nextContent = originalPage.replace('DEMO_PAGE_01_V0', marker)
      const prevRebuildCount = rebuildCount
      lastReportedRebuildMs = null

      const editStart = performance.now()
      fs.writeFileSync(pageFile, nextContent, 'utf8')

      await waitForCondition(
        () =>
          rebuildCount > prevRebuildCount &&
          fs.existsSync(distPageJs) &&
          fs.readFileSync(distPageJs, 'utf8').includes(marker),
        120_000,
        `dev watch rebuild #${i} (${marker})`,
      )
      const elapsed = performance.now() - editStart
      editTimings.push(elapsed)
      if (lastReportedRebuildMs !== null) reportedTimings.push(lastReportedRebuildMs)

      await new Promise((r) => setTimeout(r, 600))
    }

    // Measure editing a shared TS file imported by all 150 slot SFCs
    const sharedPrevRebuild = rebuildCount
    lastReportedRebuildMs = null
    const sharedEditStart = performance.now()
    fs.writeFileSync(
      sharedFile,
      `${originalShared}\nexport const __BENCH_SHARED_TICK__ = 1\n`,
      'utf8',
    )
    await waitForCondition(
      () => rebuildCount > sharedPrevRebuild,
      120_000,
      'dev watch rebuild after shared/context.ts edit',
    )
    const sharedEditMs = performance.now() - sharedEditStart
    const sharedReportedMs = lastReportedRebuildMs

    return {
      devColdMs,
      editTimings,
      reportedTimings,
      avgEditMs: editTimings.reduce((a, b) => a + b, 0) / editTimings.length,
      avgReportedMs: reportedTimings.length
        ? reportedTimings.reduce((a, b) => a + b, 0) / reportedTimings.length
        : null,
      sharedEditMs,
      sharedReportedMs,
    }
  } catch (err) {
    console.error('--- wv dev output ---\n' + outputLog.slice(-4000))
    throw err
  } finally {
    await cleanup()
  }
}

async function main() {
  console.log('============================================================')
  console.log('weapp-vite Build & Dev-Watch Performance Benchmark')
  console.log(`Node: ${process.version} | nativeSlotContext: ${nativeSlotContext}`)
  console.log('(Pure Node.js CLI — WeChat DevTools & WeChat HMR disabled)')
  console.log('============================================================')

  const buildRes = await runColdBuild()
  console.log(`1. Cold Build (wv build):        ${fmtSec(buildRes.elapsed)}  [${buildRes.distFileCount} dist files]`)

  let devRes = null
  if (!skipDev) {
    devRes = await runDevWatchBench()
    console.log(`2. Dev Cold Start (wv dev):      ${fmtSec(devRes.devColdMs)}`)
    console.log(
      `3. Dev Watch Rebuild (page edit ×${edits}):  avg ${fmtSec(devRes.avgEditMs)}  [wall: ${devRes.editTimings.map((ms) => `${Math.round(ms)}ms`).join(', ')}]`,
    )
    if (devRes.avgReportedMs !== null) {
      console.log(
        `   └─ weapp-vite internal time:          avg ${fmtSec(devRes.avgReportedMs)}  [runs: ${devRes.reportedTimings.map((ms) => `${Math.round(ms)}ms`).join(', ')}]`,
      )
    }
    console.log(
      `4. Dev Watch Rebuild (shared/context):   ${fmtSec(devRes.sharedEditMs)}${devRes.sharedReportedMs !== null ? `  [internal: ${Math.round(devRes.sharedReportedMs)}ms]` : ''}`,
    )
  }

  if (jsonOutPath) {
    fs.mkdirSync(path.dirname(jsonOutPath), { recursive: true })
    fs.writeFileSync(
      jsonOutPath,
      JSON.stringify(
        {
          node: process.version,
          nativeSlotContext,
          coldBuildMs: buildRes.elapsed,
          distFileCount: buildRes.distFileCount,
          devColdStartMs: devRes?.devColdMs ?? null,
          pageEditWallMs: devRes?.avgEditMs ?? null,
          pageEditWallRuns: devRes?.editTimings ?? [],
          pageEditInternalMs: devRes?.avgReportedMs ?? null,
          pageEditInternalRuns: devRes?.reportedTimings ?? [],
          sharedEditWallMs: devRes?.sharedEditMs ?? null,
          sharedEditInternalMs: devRes?.sharedReportedMs ?? null,
        },
        null,
        2,
      ),
      'utf8',
    )
  }

  if (cpuProf) {
    console.log('CPU profiles saved under .bench-profiles/')
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
