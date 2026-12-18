import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

function fmtSec(ms) {
  return `${(ms / 1000).toFixed(2)}s`
}

function fmtSpeedup(baseMs, targetMs) {
  const ratio = baseMs / targetMs
  const pct = ((baseMs - targetMs) / baseMs) * 100
  const savedSec = (baseMs - targetMs) / 1000
  return {
    ratio,
    pct,
    savedSec,
    ratioText: `${ratio.toFixed(2)}x`,
    pctText: `${pct >= 0 ? '-' : '+'}${Math.abs(pct).toFixed(1)}%`,
    savedText: `${savedSec >= 0 ? '-' : '+'}${Math.abs(savedSec).toFixed(2)}s`,
  }
}

function escapeXml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

const METRICS = [
  { key: 'coldBuildMs', title: 'Cold Build (wv build)', shortTitle: 'Cold Build' },
  { key: 'devColdStartMs', title: 'Dev Cold Start (wv dev)', shortTitle: 'Dev Cold Start' },
  { key: 'sharedEditWallMs', title: 'Watch · shared/context.ts', shortTitle: 'Watch (shared)' },
  { key: 'pageEditWallMs', title: 'Watch · single page (avg ×3)', shortTitle: 'Watch (page)' },
]

const TERMINAL_SERIES = [
  { id: 'baseline', shortLabel: 'nativeSlotContext: true', compareTo: null, badgePrefix: '' },
  { id: 'prA', shortLabel: 'true + SlotCtx Cache', compareTo: 'baseline', badgePrefix: '' },
  { id: 'prAB', shortLabel: 'true + Full Pipeline', compareTo: 'baseline', badgePrefix: '' },
  { id: 'control', shortLabel: 'nativeSlotContext: false', compareTo: null, badgePrefix: '' },
  { id: 'pipelineOnly', shortLabel: 'false + Pipeline Only', compareTo: 'control', badgePrefix: 'vs false: ' },
]

export function renderTerminalSummary(report) {
  const { meta, scenarios } = report
  const base = scenarios.baseline
  const ctrl = scenarios.control
  const pipe = scenarios.pipelineOnly
  const prA = scenarios.prA
  const prAB = scenarios.prAB

  const lines = []
  lines.push('')
  lines.push('=================================================================================================================')
  lines.push(`  weapp-vite@${meta.weappViteVersion} Build & Watch Benchmark Summary  (Node ${meta.node} · Lower is better)`)
  lines.push('=================================================================================================================')

  const col = (s, w) => String(s).padEnd(w)
  const rcol = (s, w) => String(s).padStart(w)

  lines.push(
    `${col('Metric', 15)} | ${rcol('slotCtx: true', 13)} | ${rcol('true + SlotCtx', 16)} | ${rcol('true + Full', 21)} | ${rcol('slotCtx: false', 14)} | ${rcol('false + Pipeline', 19)}`,
  )
  lines.push('-'.repeat(113))

  for (const m of METRICS) {
    const bVal = base[m.key]
    const cVal = ctrl[m.key]
    const pVal = pipe[m.key]
    const aVal = prA[m.key]
    const abVal = prAB[m.key]
    const aDiff = fmtSpeedup(bVal, aVal)
    const abDiff = fmtSpeedup(bVal, abVal)
    const pDiff = fmtSpeedup(cVal, pVal)

    lines.push(
      `${col(m.shortTitle, 15)} | ${rcol(fmtSec(bVal), 13)} | ${rcol(`${fmtSec(aVal)} (${aDiff.ratioText})`, 16)} | ${rcol(`${fmtSec(abVal)} (${abDiff.ratioText}, ${abDiff.pctText})`, 21)} | ${rcol(fmtSec(cVal), 14)} | ${rcol(`${fmtSec(pVal)} (${pDiff.pctText})`, 19)}`,
    )
  }

  lines.push('=================================================================================================================')
  lines.push('')
  lines.push('Visual Comparison (lower is better):')

  const maxBar = 34
  for (const m of METRICS) {
    const maxVal = Math.max(...TERMINAL_SERIES.map((s) => scenarios[s.id][m.key]))
    lines.push(`\n  ${m.title}`)
    for (const s of TERMINAL_SERIES) {
      const val = scenarios[s.id][m.key]
      const barLen = Math.max(1, Math.round((val / maxVal) * maxBar))
      const bar = '█'.repeat(barLen).padEnd(maxBar, '░')
      let suffix = ''
      if (s.compareTo) {
        const diff = fmtSpeedup(scenarios[s.compareTo][m.key], val)
        suffix = `  [${s.badgePrefix}${diff.ratioText} faster, ${diff.pctText}, ${diff.savedText}]`
      }
      lines.push(`    ${col(s.shortLabel, 25)} ${bar}  ${rcol(fmtSec(val), 7)}${suffix}`)
    }
  }
  lines.push('')
  return lines.join('\n')
}

function renderPanel({ offsetY, width, plotLeft, plotRight, title, legendItems, rows, xStep, xMax }) {
  const plotW = plotRight - plotLeft
  const titleY = offsetY + 28
  const legendY = offsetY + 52
  const plotTop = offsetY + 68

  const barH = 11
  const barGap = 4
  const rowGap = 20

  let cursorY = plotTop + 10
  const positionedRows = rows.map((row) => {
    const barsHeight = row.bars.length * barH + (row.bars.length - 1) * barGap
    const y = cursorY
    cursorY += barsHeight + rowGap
    return { ...row, y, barsHeight }
  })

  const plotBottom = cursorY - rowGap + 12
  const panelBottom = plotBottom + 28

  const ticks = []
  for (let t = 0; t <= xMax + 1e-9; t += xStep) {
    ticks.push(Number(t.toFixed(2)))
  }
  const xOf = (ratio) => plotLeft + (ratio / xMax) * plotW

  const parts = []

  // Clean centered panel title
  parts.push(
    `  <text x="${width / 2}" y="${titleY}" text-anchor="middle" class="f" font-size="13.5" font-weight="600" fill="#222222">${escapeXml(title)}</text>`,
  )

  // Centered single-row legend (alien-signals style)
  const totalLegendW = legendItems.reduce((sum, item) => sum + item.width, 0)
  let lx = (width - totalLegendW) / 2
  for (const item of legendItems) {
    parts.push(`  <rect x="${lx}" y="${legendY - 10}" width="11" height="11" rx="2" fill="${item.color}" />`)
    parts.push(
      `  <text x="${lx + 16}" y="${legendY}" class="f" font-size="12" fill="#333333">${escapeXml(item.label)}</text>`,
    )
    lx += item.width
  }

  // Vertical gridlines & X-axis ticks
  for (const tick of ticks) {
    const x = xOf(tick)
    const isZero = tick === 0
    parts.push(
      `  <line x1="${x.toFixed(1)}" y1="${plotTop}" x2="${x.toFixed(1)}" y2="${plotBottom}" stroke="${isZero ? '#333333' : '#e0e0e0'}" stroke-width="${isZero ? 1.2 : 1}" />`,
    )
    parts.push(
      `  <text x="${x.toFixed(1)}" y="${plotBottom + 18}" text-anchor="middle" class="f" font-size="11.5" fill="#444444">${tick.toFixed(2)}</text>`,
    )
  }

  // Rows & bars
  for (const row of positionedRows) {
    const labelY = row.y + row.barsHeight / 2 + 4
    parts.push(
      `  <text x="${plotLeft - 12}" y="${labelY.toFixed(1)}" text-anchor="end" class="f" font-size="12" fill="#222222">${escapeXml(row.label)}</text>`,
    )

    row.bars.forEach((bar, bIdx) => {
      const by = row.y + bIdx * (barH + barGap)
      const bw = Math.max(2, (bar.ratio / xMax) * plotW)
      parts.push(
        `  <rect x="${plotLeft}" y="${by}" width="${bw.toFixed(1)}" height="${barH}" rx="2" fill="${bar.color}" />`,
      )
      parts.push(
        `  <text x="${(plotLeft + bw + 6).toFixed(1)}" y="${by + barH - 1.5}" class="f" font-size="10.5" fill="#666666">${fmtSec(bar.ms)}${bar.ratio > 1.05 ? ` (${bar.ratio.toFixed(2)}x)` : ''}</text>`,
      )
    })
  }

  return { svg: parts.join('\n'), bottomY: panelBottom }
}

/**
 * Single combined alien-signals-style SVG split cleanly into Top & Bottom panels
 * separated by a crisp horizontal divider:
 * - Top:    nativeSlotContext: true  (Full Optimized vs SlotCtx Cache vs vanilla)
 * - Bottom: nativeSlotContext: false (Independent Pipeline Perf vs vanilla)
 */
export function renderBenchmarkSvg(report) {
  const { meta, scenarios } = report
  const width = 980
  const plotLeft = 200
  const plotRight = 936

  const topRows = METRICS.map((m) => {
    const unit = scenarios.prAB[m.key]
    return {
      label: m.title,
      bars: [
        { color: '#8e24ff', ratio: 1.0, ms: unit },
        { color: '#4285f4', ratio: scenarios.prA[m.key] / unit, ms: scenarios.prA[m.key] },
        { color: '#579d5f', ratio: scenarios.baseline[m.key] / unit, ms: scenarios.baseline[m.key] },
      ],
    }
  })
  const topMax = Math.ceil((Math.max(...topRows.flatMap((r) => r.bars.map((b) => b.ratio))) + 1.5) / 2) * 2

  const topPanel = renderPanel({
    offsetY: 8,
    width,
    plotLeft,
    plotRight,
    title: 'nativeSlotContext: true (Nested <slot> + provide/inject)',
    legendItems: [
      { color: '#8e24ff', label: 'SlotCtx Cache + Pipeline Perf (1.00)', width: 255 },
      { color: '#4285f4', label: 'SlotCtx Cache only', width: 145 },
      { color: '#579d5f', label: `weapp-vite ${meta.weappViteVersion} (vanilla)`, width: 185 },
    ],
    rows: topRows,
    xStep: 2,
    xMax: topMax,
  })

  const dividerY = topPanel.bottomY + 14

  const bottomRows = METRICS.map((m) => {
    const unit = scenarios.pipelineOnly[m.key]
    return {
      label: m.title,
      bars: [
        { color: '#8e24ff', ratio: 1.0, ms: unit },
        { color: '#579d5f', ratio: scenarios.control[m.key] / unit, ms: scenarios.control[m.key] },
      ],
    }
  })
  const bottomMax = Math.ceil((Math.max(...bottomRows.flatMap((r) => r.bars.map((b) => b.ratio))) + 0.35) / 0.5) * 0.5

  const bottomPanel = renderPanel({
    offsetY: dividerY + 12,
    width,
    plotLeft,
    plotRight,
    title: 'nativeSlotContext: false (Independent Pipeline Perf, without SlotCtx Cache)',
    legendItems: [
      { color: '#8e24ff', label: 'Pipeline Perf (1.00)', width: 160 },
      { color: '#579d5f', label: `weapp-vite ${meta.weappViteVersion} (vanilla)`, width: 185 },
    ],
    rows: bottomRows,
    xStep: 0.5,
    xMax: bottomMax,
  })

  const height = bottomPanel.bottomY + 30
  const caption = `Relative time (1.00 = optimized, lower is better) · weapp-vite@${meta.weappViteVersion} · Node ${meta.node} · ${meta.distFileCount}/${meta.distFileCount} dist files SHA-256 identical`

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="weapp-vite ${meta.weappViteVersion} Build &amp; Watch Benchmark">`,
    `  <defs>`,
    `    <style>`,
    `      .f { font-family: Arial, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }`,
    `    </style>`,
    `  </defs>`,
    `  <rect x="0" y="0" width="${width}" height="${height}" fill="#ffffff" />`,
    topPanel.svg,
    `  <line x1="36" y1="${dividerY}" x2="${width - 36}" y2="${dividerY}" stroke="#d1d5db" stroke-width="1" />`,
    bottomPanel.svg,
    `  <text x="${width / 2}" y="${height - 12}" text-anchor="middle" class="f" font-size="11" fill="#666666">${escapeXml(caption)}</text>`,
    `</svg>`,
  ].join('\n') + '\n'
}

function wrapSinglePanelSvg({ width, panel, caption, ariaLabel }) {
  const height = panel.bottomY + 30
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeXml(ariaLabel)}">`,
    `  <defs>`,
    `    <style>`,
    `      .f { font-family: Arial, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }`,
    `    </style>`,
    `  </defs>`,
    `  <rect x="0" y="0" width="${width}" height="${height}" fill="#ffffff" />`,
    panel.svg,
    `  <text x="${width / 2}" y="${height - 12}" text-anchor="middle" class="f" font-size="11" fill="#666666">${escapeXml(caption)}</text>`,
    `</svg>`,
  ].join('\n') + '\n'
}

export function renderSlotCtxCacheSvg(report) {
  const { meta, scenarios } = report
  const width = 980
  const plotLeft = 200
  const plotRight = 936
  const rows = METRICS.map((m) => {
    const unit = scenarios.prA[m.key]
    return {
      label: m.title,
      bars: [
        { color: '#8e24ff', ratio: 1.0, ms: unit },
        { color: '#579d5f', ratio: scenarios.baseline[m.key] / unit, ms: scenarios.baseline[m.key] },
      ],
    }
  })
  const xMax = Math.ceil((Math.max(...rows.flatMap((r) => r.bars.map((b) => b.ratio))) + 1.0) / 1) * 1
  const panel = renderPanel({
    offsetY: 8,
    width,
    plotLeft,
    plotRight,
    title: 'nativeSlotContext: true (Nested <slot> + provide/inject)',
    legendItems: [
      { color: '#8e24ff', label: 'SlotCtx Cache (1.00)', width: 165 },
      { color: '#579d5f', label: `weapp-vite ${meta.weappViteVersion} (vanilla)`, width: 185 },
    ],
    rows,
    xStep: 1,
    xMax,
  })
  const caption = `Relative time (1.00 = optimized, lower is better) · weapp-vite@${meta.weappViteVersion} · Node ${meta.node} · ${meta.distFileCount}/${meta.distFileCount} dist files SHA-256 identical`
  return wrapSinglePanelSvg({
    width,
    panel,
    caption,
    ariaLabel: `weapp-vite ${meta.weappViteVersion} SlotCtx Cache Benchmark`,
  })
}

export function renderPipelinePerfSvg(report) {
  const { meta, scenarios } = report
  const width = 980
  const plotLeft = 200
  const plotRight = 936
  const rows = METRICS.map((m) => {
    const unit = scenarios.pipelineOnly[m.key]
    return {
      label: m.title,
      bars: [
        { color: '#8e24ff', ratio: 1.0, ms: unit },
        { color: '#579d5f', ratio: scenarios.control[m.key] / unit, ms: scenarios.control[m.key] },
      ],
    }
  })
  const xMax = Math.ceil((Math.max(...rows.flatMap((r) => r.bars.map((b) => b.ratio))) + 0.35) / 0.5) * 0.5
  const panel = renderPanel({
    offsetY: 8,
    width,
    plotLeft,
    plotRight,
    title: 'nativeSlotContext: false (Independent Pipeline Perf)',
    legendItems: [
      { color: '#8e24ff', label: 'Pipeline Perf (1.00)', width: 160 },
      { color: '#579d5f', label: `weapp-vite ${meta.weappViteVersion} (vanilla)`, width: 185 },
    ],
    rows,
    xStep: 0.5,
    xMax,
  })
  const caption = `Relative time (1.00 = optimized, lower is better) · weapp-vite@${meta.weappViteVersion} · Node ${meta.node} · ${meta.distFileCount}/${meta.distFileCount} dist files SHA-256 identical`
  return wrapSinglePanelSvg({
    width,
    panel,
    caption,
    ariaLabel: `weapp-vite ${meta.weappViteVersion} Pipeline Perf Benchmark`,
  })
}

export function writeBenchmarkArtifacts(report) {
  const reportsDir = path.join(ROOT, 'reports')
  fs.mkdirSync(reportsDir, { recursive: true })
  const jsonPath = path.join(reportsDir, 'benchmark-latest.json')
  const svgPath = path.join(reportsDir, 'benchmark.svg')
  const slotCtxSvgPath = path.join(reportsDir, 'benchmark-slot-ctx-cache.svg')
  const pipelineSvgPath = path.join(reportsDir, 'benchmark-pipeline-perf.svg')
  fs.writeFileSync(jsonPath, JSON.stringify(report, null, 2) + '\n', 'utf8')
  fs.writeFileSync(svgPath, renderBenchmarkSvg(report), 'utf8')
  fs.writeFileSync(slotCtxSvgPath, renderSlotCtxCacheSvg(report), 'utf8')
  fs.writeFileSync(pipelineSvgPath, renderPipelinePerfSvg(report), 'utf8')
  return { jsonPath, svgPath, slotCtxSvgPath, pipelineSvgPath }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const jsonPath = path.join(ROOT, 'reports/benchmark-latest.json')
  const report = JSON.parse(fs.readFileSync(jsonPath, 'utf8'))
  const { svgPath } = writeBenchmarkArtifacts(report)
  console.log(renderTerminalSummary(report))
  console.log(`Updated chart: ${path.relative(ROOT, svgPath)}`)
}
