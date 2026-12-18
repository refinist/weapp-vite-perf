import { computed, inject, onUnmounted, provide, ref, watch, type InjectionKey, type Ref } from 'wevu'
import { createHelper01Record, computeHelper01Step0, normalizeHelper01 } from './helpers/helper-01'
import { createHelper02Record, computeHelper02Step0, normalizeHelper02 } from './helpers/helper-02'
import { createHelper03Record, computeHelper03Step0, normalizeHelper03 } from './helpers/helper-03'
import { createHelper04Record, computeHelper04Step0, normalizeHelper04 } from './helpers/helper-04'
import { createHelper05Record, computeHelper05Step0, normalizeHelper05 } from './helpers/helper-05'
import { createHelper06Record, computeHelper06Step0, normalizeHelper06 } from './helpers/helper-06'
import { createHelper07Record, computeHelper07Step0, normalizeHelper07 } from './helpers/helper-07'
import { createHelper08Record, computeHelper08Step0, normalizeHelper08 } from './helpers/helper-08'
import { createHelper09Record, computeHelper09Step0, normalizeHelper09 } from './helpers/helper-09'
import { createHelper10Record, computeHelper10Step0, normalizeHelper10 } from './helpers/helper-10'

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
  'helper-01': { create: createHelper01Record, step: computeHelper01Step0, normalize: normalizeHelper01 },
  'helper-02': { create: createHelper02Record, step: computeHelper02Step0, normalize: normalizeHelper02 },
  'helper-03': { create: createHelper03Record, step: computeHelper03Step0, normalize: normalizeHelper03 },
  'helper-04': { create: createHelper04Record, step: computeHelper04Step0, normalize: normalizeHelper04 },
  'helper-05': { create: createHelper05Record, step: computeHelper05Step0, normalize: normalizeHelper05 },
  'helper-06': { create: createHelper06Record, step: computeHelper06Step0, normalize: normalizeHelper06 },
  'helper-07': { create: createHelper07Record, step: computeHelper07Step0, normalize: normalizeHelper07 },
  'helper-08': { create: createHelper08Record, step: computeHelper08Step0, normalize: normalizeHelper08 },
  'helper-09': { create: createHelper09Record, step: computeHelper09Step0, normalize: normalizeHelper09 },
  'helper-10': { create: createHelper10Record, step: computeHelper10Step0, normalize: normalizeHelper10 },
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
