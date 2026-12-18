import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const SRC = path.join(ROOT, 'src')

const GROUPS = Array.from({ length: 25 }, (_, i) => `group-${String(i + 1).padStart(2, '0')}`)
const SLOTS = ['host', 'slot-a', 'slot-b', 'slot-c', 'slot-d', 'slot-e']

const HELPER_STEPS = Number(
  process.argv.find((arg) => arg.startsWith('--helper-steps='))?.split('=')[1] ?? 16,
)
const HELPER_MODULES = Array.from({ length: 10 }, (_, i) => `helper-${String(i + 1).padStart(2, '0')}`)

function toPascal(name) {
  return name
    .split('-')
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
    .join('')
}

function write(relPath, content) {
  const full = path.join(SRC, relPath)
  fs.mkdirSync(path.dirname(full), { recursive: true })
  fs.writeFileSync(full, content, 'utf8')
}

function generateHelperModule(name, index) {
  const prev = index > 0 ? HELPER_MODULES[index - 1] : null
  const pascal = toPascal(name)
  const lines = []

  if (prev) {
    lines.push(`import { create${toPascal(prev)}Record, normalize${toPascal(prev)} } from './${prev}'`)
    lines.push('')
  }

  lines.push(`export interface ${pascal}Options {`)
  lines.push(`  id: string`)
  lines.push(`  locked?: boolean`)
  lines.push(`  multi?: boolean`)
  lines.push(`  wrap?: boolean`)
  lines.push(`  min?: number`)
  lines.push(`  max?: number`)
  lines.push(`  step?: number`)
  lines.push(`  initial?: string | number | boolean | string[]`)
  lines.push(`}`)
  lines.push('')
  lines.push(`export interface ${pascal}Record {`)
  lines.push(`  key: string`)
  lines.push(`  expanded: boolean`)
  lines.push(`  locked: boolean`)
  lines.push(`  flagged: boolean`)
  lines.push(`  changed: boolean`)
  lines.push(`  current: string`)
  lines.push(`  list: string[]`)
  lines.push(`  cursor: number`)
  lines.push(`  total: number`)
  lines.push(`}`)
  lines.push('')

  // Generate synthetic pure-TS helper functions (~25 KB per module) to simulate
  // realistic shared TypeScript dependency size during static slot-context analysis.
  for (let fnIdx = 0; fnIdx < HELPER_STEPS; fnIdx++) {
    lines.push(`export function compute${pascal}Step${fnIdx}(record: ${pascal}Record, patch: Partial<${pascal}Options> & { token?: string; offset?: number }): ${pascal}Record {`)
    lines.push(`  const locked = Boolean(patch.locked ?? record.locked)`)
    lines.push(`  if (locked) {`)
    lines.push(`    return { ...record, locked: true, flagged: false }`)
    lines.push(`  }`)
    lines.push(`  const step = typeof patch.step === 'number' && patch.step > 0 ? patch.step : ${(fnIdx % 5) + 1}`)
    lines.push(`  const min = typeof patch.min === 'number' ? patch.min : 0`)
    lines.push(`  const max = typeof patch.max === 'number' ? patch.max : ${10 + fnIdx * 2}`)
    lines.push(`  const rawNext = record.cursor + (patch.offset ?? step)`)
    lines.push(`  const nextCursor = patch.wrap ? ((rawNext % Math.max(1, max - min + 1)) + Math.max(1, max - min + 1)) % Math.max(1, max - min + 1) : Math.min(max, Math.max(min, rawNext))`)
    lines.push(`  const token = patch.token ?? record.key ?? '${name}-${fnIdx}'`)
    lines.push(`  const exists = record.list.includes(token)`)
    lines.push(`  let nextList = record.list`)
    lines.push(`  if (patch.multi) {`)
    lines.push(`    nextList = exists ? record.list.filter((v) => v !== token) : [...record.list, token]`)
    lines.push(`  } else if (token !== record.current) {`)
    lines.push(`    nextList = [token]`)
    lines.push(`  }`)
    lines.push(`  const expanded = evalFlag${fnIdx}(record.expanded, nextCursor, nextList.length)`)
    lines.push(`  return {`)
    lines.push(`    ...record,`)
    lines.push(`    key: token,`)
    lines.push(`    expanded,`)
    lines.push(`    locked: false,`)
    lines.push(`    flagged: nextCursor % 2 === 1,`)
    lines.push(`    changed: record.changed || token !== record.current,`)
    lines.push(`    current: nextList[0] ?? '',`)
    lines.push(`    list: nextList,`)
    lines.push(`    cursor: nextCursor,`)
    lines.push(`    total: nextList.length,`)
    lines.push(`  }`)
    lines.push(`}`)
    lines.push('')
    lines.push(`function evalFlag${fnIdx}(expanded: boolean, cursor: number, total: number): boolean {`)
    lines.push(`  if (total === 0) return false`)
    lines.push(`  if (cursor < 0) return expanded`)
    lines.push(`  return cursor % 3 === 0 ? !expanded : expanded || total > 0`)
    lines.push(`}`)
    lines.push('')
  }

  lines.push(`export function normalize${pascal}(input: unknown, fallback = ''): string {`)
  if (prev) {
    lines.push(`  const base = normalize${toPascal(prev)}(input, fallback)`)
    lines.push(`  if (base) return base`)
  }
  lines.push(`  if (typeof input === 'string') return input.trim()`)
  lines.push(`  if (typeof input === 'number' && Number.isFinite(input)) return String(input)`)
  lines.push(`  if (Array.isArray(input)) return input.map((item) => String(item ?? '')).filter(Boolean).join(',')`)
  lines.push(`  return fallback`)
  lines.push(`}`)
  lines.push('')
  lines.push(`export function create${pascal}Record(options: ${pascal}Options): ${pascal}Record {`)
  if (prev) {
    lines.push(`  const base = create${toPascal(prev)}Record(options)`)
  }
  lines.push(`  const initialValue = normalize${pascal}(options.initial, options.id)`)
  lines.push(`  const initial: ${pascal}Record = {`)
  lines.push(`    key: ${prev ? 'base.key || ' : ''}initialValue,`)
  lines.push(`    expanded: false,`)
  lines.push(`    locked: Boolean(options.locked),`)
  lines.push(`    flagged: false,`)
  lines.push(`    changed: false,`)
  lines.push(`    current: initialValue,`)
  lines.push(`    list: initialValue ? [initialValue] : [],`)
  lines.push(`    cursor: 0,`)
  lines.push(`    total: initialValue ? 1 : 0,`)
  lines.push(`  }`)
  lines.push(`  return compute${pascal}Step0(initial, options)`)
  lines.push(`}`)
  lines.push('')

  return lines.join('\n')
}

function generateSharedContext() {
  const imports = HELPER_MODULES.map(
    (name) =>
      `import { create${toPascal(name)}Record, compute${toPascal(name)}Step0, normalize${toPascal(name)} } from './helpers/${name}'`,
  ).join('\n')

  const entries = HELPER_MODULES.map(
    (name) => `  '${name}': { create: create${toPascal(name)}Record, step: compute${toPascal(name)}Step0, normalize: normalize${toPascal(name)} },`,
  ).join('\n')

  return `import { computed, inject, onUnmounted, provide, ref, watch, type InjectionKey, type Ref } from 'wevu'
${imports}

export interface SharedSlotContext {
  groupId: string
  activeValue: Ref<string>
  expanded: Ref<boolean>
  locked: Ref<boolean>
  entries: Ref<string[]>
  toggle: () => void
  choose: (value: string) => void
  registerEntry: (value: string) => () => void
}

const SLOT_CTX_KEY: InjectionKey<SharedSlotContext> = Symbol('bench-slot-context')

export const HELPER_TABLE = {
${entries}
}

export function useSlotProvider(options: {
  groupId: string
  modelValue?: () => string | undefined
  locked?: () => boolean | undefined
  defaultExpanded?: boolean
  onUpdate?: (value: string) => void
}) {
  const helper = HELPER_TABLE['helper-03']
  const record = helper.create({
    id: options.groupId,
    locked: options.locked?.(),
    initial: options.modelValue?.() ?? 'opt-1',
  })

  const activeValue = ref(record.current)
  const expanded = ref(Boolean(options.defaultExpanded))
  const locked = computed(() => Boolean(options.locked?.()))
  const entries = ref<string[]>([])

  watch(
    () => options.modelValue?.(),
    (next) => {
      if (typeof next === 'string') {
        activeValue.value = helper.normalize(next, activeValue.value)
      }
    },
  )

  const toggle = () => {
    if (locked.value) return
    expanded.value = !expanded.value
  }

  const choose = (value: string) => {
    if (locked.value) return
    const normalized = helper.normalize(value, '')
    activeValue.value = normalized
    options.onUpdate?.(normalized)
  }

  const registerEntry = (value: string) => {
    if (!entries.value.includes(value)) {
      entries.value = [...entries.value, value]
    }
    return () => {
      entries.value = entries.value.filter((item) => item !== value)
    }
  }

  const ctx: SharedSlotContext = {
    groupId: options.groupId,
    activeValue,
    expanded,
    locked,
    entries,
    toggle,
    choose,
    registerEntry,
  }

  provide(SLOT_CTX_KEY, ctx)

  return {
    ctx,
    status: computed(() => (expanded.value ? 'open' : 'closed')),
  }
}

export function useSlotConsumer(role: string, options?: { value?: () => string | undefined }) {
  const ctx = inject(SLOT_CTX_KEY, null)

  let cleanup: (() => void) | undefined
  if (ctx && role === 'slot-d') {
    const current = options?.value?.()
    if (current) cleanup = ctx.registerEntry(current)
  }

  onUnmounted(() => {
    cleanup?.()
  })

  const isSelected = computed(() => {
    if (!ctx) return false
    const val = options?.value?.()
    return Boolean(val && ctx.activeValue.value === val)
  })

  const isExpanded = computed(() => Boolean(ctx?.expanded.value))
  const isLocked = computed(() => Boolean(ctx?.locked.value))

  const onTap = () => {
    if (!ctx || isLocked.value) return
    if (role === 'slot-b') {
      ctx.toggle()
    } else if (role === 'slot-d') {
      const val = options?.value?.()
      if (val) ctx.choose(val)
    }
  }

  return {
    ctx,
    isExpanded,
    isSelected,
    isLocked,
    status: computed(() => {
      if (role === 'slot-d' || role === 'slot-e') {
        return isSelected.value ? 'active' : 'idle'
      }
      return isExpanded.value ? 'open' : 'closed'
    }),
    onTap,
  }
}
`
}

function generateBlockSfc(group, slotName) {
  if (slotName === 'host') {
    return `<script setup lang="ts">
import { useSlotProvider } from '../../shared/context'

const props = defineProps<{
  modelValue?: string
  locked?: boolean
  defaultExpanded?: boolean
  customClass?: string
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const { status } = useSlotProvider({
  groupId: '${group}',
  modelValue: () => props.modelValue,
  locked: () => props.locked,
  defaultExpanded: props.defaultExpanded,
  onUpdate: (val) => emit('update:modelValue', val),
})
</script>

<template>
  <view
    class="block-box"
    :class="props.customClass"
    data-node="${group}-host"
    :data-status="status"
  >
    <slot />
  </view>
</template>
`
  }

  const interactive = slotName === 'slot-b' || slotName === 'slot-d'
  const needsValue = slotName === 'slot-d' || slotName === 'slot-e'
  const baseClass = slotName === 'slot-b' ? 'block-action' : slotName === 'slot-d' ? 'block-row' : 'block-box'

  return `<script setup lang="ts">
import { useSlotConsumer } from '../../shared/context'

const props = defineProps<{
  ${needsValue ? 'value?: string\n  ' : ''}customClass?: string
}>()

const { status, isSelected, isExpanded, onTap } = useSlotConsumer('${slotName}'${
    needsValue ? ', { value: () => props.value }' : ''
  })
</script>

<template>
  <view
    class="${baseClass}"
    :class="[props.customClass, isSelected ? 'block-row--active' : '', isExpanded ? 'is-open' : '']"
    data-node="${group}-${slotName}"
    :data-status="status"${interactive ? '\n    @tap="onTap"' : ''}
  >
    <slot />
  </view>
</template>
`
}

function generateGroupBarrel(group) {
  const pascal = toPascal(group)
  return SLOTS.map((slotName) => {
    const exportName = slotName === 'host' ? pascal : `${pascal}${toPascal(slotName)}`
    return `export { default as ${exportName} } from './${slotName}.vue'`
  }).join('\n') + '\n'
}

function generateDemoPage(pageIndex) {
  const groupSlice = [
    GROUPS[pageIndex % GROUPS.length],
    GROUPS[(pageIndex + 1) % GROUPS.length],
    GROUPS[(pageIndex + 2) % GROUPS.length],
  ]

  const imports = groupSlice
    .map((group) => {
      const pascal = toPascal(group)
      const names = SLOTS.map((slotName) => (slotName === 'host' ? pascal : `${pascal}${toPascal(slotName)}`))
      return `import { ${names.join(', ')} } from '../blocks/${group}'`
    })
    .join('\n')

  const sections = groupSlice
    .map((group, idx) => {
      const pascal = toPascal(group)
      return `    <${pascal} v-model="selected${idx}" :default-expanded="true">
      <${pascal}SlotA>
        <${pascal}SlotB>${pascal} Action ({{ selected${idx} }})</${pascal}SlotB>
      </${pascal}SlotA>
      <${pascal}SlotC>
        <${pascal}SlotD
          v-for="option in options${idx}"
          :key="option.value"
          :value="option.value"
        >
          <${pascal}SlotE :value="option.value">*</${pascal}SlotE>
          <text>{{ option.label }}</text>
        </${pascal}SlotD>
      </${pascal}SlotC>
    </${pascal}>`
    })
    .join('\n\n')

  return `<script setup lang="ts">
import { ref } from 'wevu'
${imports}

const marker = 'DEMO_PAGE_${String(pageIndex + 1).padStart(2, '0')}_V0'
const selected0 = ref('opt-1')
const selected1 = ref('opt-2')
const selected2 = ref('opt-1')

const options0 = ref([
  { value: 'opt-1', label: 'Alpha' },
  { value: 'opt-2', label: 'Beta' },
  { value: 'opt-3', label: 'Gamma' },
])
const options1 = ref([
  { value: 'opt-1', label: 'First' },
  { value: 'opt-2', label: 'Second' },
  { value: 'opt-3', label: 'Third' },
])
const options2 = ref([
  { value: 'opt-1', label: 'One' },
  { value: 'opt-2', label: 'Two' },
  { value: 'opt-3', label: 'Three' },
])
</script>

<template>
  <view class="bench-page">
    <text class="page-marker">{{ marker }}</text>
${sections}
  </view>
</template>
`
}

function generateIndexPage() {
  const links = GROUPS.map(
    (group, idx) =>
      `    <navigator url="/pages/demo-${String(idx + 1).padStart(2, '0')}">Page ${String(idx + 1).padStart(2, '0')} · ${toPascal(group)}</navigator>`,
  ).join('\n')

  return `<script setup lang="ts">
const title = 'weapp-vite Build & Watch Perf Benchmark'
</script>

<template>
  <view class="bench-page">
    <text>{{ title }}</text>
${links}
  </view>
</template>
`
}

function generateAppVue() {
  const pages = [
    'pages/index',
    ...GROUPS.map((_, idx) => `pages/demo-${String(idx + 1).padStart(2, '0')}`),
  ]

  return `<script setup lang="ts">
defineAppJson({
  pages: ${JSON.stringify(pages, null, 2).replace(/\n/g, '\n  ')},
  window: {
    navigationBarTitleText: 'weapp-vite-perf',
  },
  sitemapLocation: 'sitemap.json',
})
</script>

<style src="./app.css"></style>
`
}

function main() {
  // Clean previously generated directories
  for (const dir of ['shared', 'ui', 'blocks', 'components', 'pages']) {
    fs.rmSync(path.join(SRC, dir), { recursive: true, force: true })
  }

  let helperBytes = 0
  for (let i = 0; i < HELPER_MODULES.length; i++) {
    const name = HELPER_MODULES[i]
    const code = generateHelperModule(name, i)
    helperBytes += Buffer.byteLength(code, 'utf8')
    write(`shared/helpers/${name}.ts`, code)
  }

  write('shared/context.ts', generateSharedContext())

  let sfcCount = 0
  for (const group of GROUPS) {
    for (const slotName of SLOTS) {
      write(`blocks/${group}/${slotName}.vue`, generateBlockSfc(group, slotName))
      sfcCount++
    }
    write(`blocks/${group}/index.ts`, generateGroupBarrel(group))
  }

  write('pages/index.vue', generateIndexPage())
  for (let i = 0; i < GROUPS.length; i++) {
    write(`pages/demo-${String(i + 1).padStart(2, '0')}.vue`, generateDemoPage(i))
  }

  write('app.vue', generateAppVue())

  console.log(
    `Generated benchmark fixture: ${GROUPS.length} groups, ${sfcCount} slot SFCs, ${GROUPS.length + 1} pages, ${HELPER_MODULES.length} synthetic TS helper modules (${(helperBytes / 1024).toFixed(1)} KB).`,
  )
}

main()
