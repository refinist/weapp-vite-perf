import { createHelper03Record, normalizeHelper03 } from './helper-03'

export interface Helper04Options {
  id: string
  locked?: boolean
  multi?: boolean
  wrap?: boolean
  min?: number
  max?: number
  step?: number
  initial?: string | number | boolean | string[]
}

export interface Helper04Record {
  key: string
  expanded: boolean
  locked: boolean
  flagged: boolean
  changed: boolean
  current: string
  list: string[]
  cursor: number
  total: number
}

export function computeHelper04Step0(record: Helper04Record, patch: Partial<Helper04Options> & { token?: string; offset?: number }): Helper04Record {
  const locked = Boolean(patch.locked ?? record.locked)
  if (locked) {
    return { ...record, locked: true, flagged: false }
  }
  const step = typeof patch.step === 'number' && patch.step > 0 ? patch.step : 1
  const min = typeof patch.min === 'number' ? patch.min : 0
  const max = typeof patch.max === 'number' ? patch.max : 10
  const rawNext = record.cursor + (patch.offset ?? step)
  const nextCursor = patch.wrap ? ((rawNext % Math.max(1, max - min + 1)) + Math.max(1, max - min + 1)) % Math.max(1, max - min + 1) : Math.min(max, Math.max(min, rawNext))
  const token = patch.token ?? record.key ?? 'helper-04-0'
  const exists = record.list.includes(token)
  let nextList = record.list
  if (patch.multi) {
    nextList = exists ? record.list.filter((v) => v !== token) : [...record.list, token]
  } else if (token !== record.current) {
    nextList = [token]
  }
  const expanded = evalFlag0(record.expanded, nextCursor, nextList.length)
  return {
    ...record,
    key: token,
    expanded,
    locked: false,
    flagged: nextCursor % 2 === 1,
    changed: record.changed || token !== record.current,
    current: nextList[0] ?? '',
    list: nextList,
    cursor: nextCursor,
    total: nextList.length,
  }
}

function evalFlag0(expanded: boolean, cursor: number, total: number): boolean {
  if (total === 0) return false
  if (cursor < 0) return expanded
  return cursor % 3 === 0 ? !expanded : expanded || total > 0
}

export function computeHelper04Step1(record: Helper04Record, patch: Partial<Helper04Options> & { token?: string; offset?: number }): Helper04Record {
  const locked = Boolean(patch.locked ?? record.locked)
  if (locked) {
    return { ...record, locked: true, flagged: false }
  }
  const step = typeof patch.step === 'number' && patch.step > 0 ? patch.step : 2
  const min = typeof patch.min === 'number' ? patch.min : 0
  const max = typeof patch.max === 'number' ? patch.max : 12
  const rawNext = record.cursor + (patch.offset ?? step)
  const nextCursor = patch.wrap ? ((rawNext % Math.max(1, max - min + 1)) + Math.max(1, max - min + 1)) % Math.max(1, max - min + 1) : Math.min(max, Math.max(min, rawNext))
  const token = patch.token ?? record.key ?? 'helper-04-1'
  const exists = record.list.includes(token)
  let nextList = record.list
  if (patch.multi) {
    nextList = exists ? record.list.filter((v) => v !== token) : [...record.list, token]
  } else if (token !== record.current) {
    nextList = [token]
  }
  const expanded = evalFlag1(record.expanded, nextCursor, nextList.length)
  return {
    ...record,
    key: token,
    expanded,
    locked: false,
    flagged: nextCursor % 2 === 1,
    changed: record.changed || token !== record.current,
    current: nextList[0] ?? '',
    list: nextList,
    cursor: nextCursor,
    total: nextList.length,
  }
}

function evalFlag1(expanded: boolean, cursor: number, total: number): boolean {
  if (total === 0) return false
  if (cursor < 0) return expanded
  return cursor % 3 === 0 ? !expanded : expanded || total > 0
}

export function computeHelper04Step2(record: Helper04Record, patch: Partial<Helper04Options> & { token?: string; offset?: number }): Helper04Record {
  const locked = Boolean(patch.locked ?? record.locked)
  if (locked) {
    return { ...record, locked: true, flagged: false }
  }
  const step = typeof patch.step === 'number' && patch.step > 0 ? patch.step : 3
  const min = typeof patch.min === 'number' ? patch.min : 0
  const max = typeof patch.max === 'number' ? patch.max : 14
  const rawNext = record.cursor + (patch.offset ?? step)
  const nextCursor = patch.wrap ? ((rawNext % Math.max(1, max - min + 1)) + Math.max(1, max - min + 1)) % Math.max(1, max - min + 1) : Math.min(max, Math.max(min, rawNext))
  const token = patch.token ?? record.key ?? 'helper-04-2'
  const exists = record.list.includes(token)
  let nextList = record.list
  if (patch.multi) {
    nextList = exists ? record.list.filter((v) => v !== token) : [...record.list, token]
  } else if (token !== record.current) {
    nextList = [token]
  }
  const expanded = evalFlag2(record.expanded, nextCursor, nextList.length)
  return {
    ...record,
    key: token,
    expanded,
    locked: false,
    flagged: nextCursor % 2 === 1,
    changed: record.changed || token !== record.current,
    current: nextList[0] ?? '',
    list: nextList,
    cursor: nextCursor,
    total: nextList.length,
  }
}

function evalFlag2(expanded: boolean, cursor: number, total: number): boolean {
  if (total === 0) return false
  if (cursor < 0) return expanded
  return cursor % 3 === 0 ? !expanded : expanded || total > 0
}

export function computeHelper04Step3(record: Helper04Record, patch: Partial<Helper04Options> & { token?: string; offset?: number }): Helper04Record {
  const locked = Boolean(patch.locked ?? record.locked)
  if (locked) {
    return { ...record, locked: true, flagged: false }
  }
  const step = typeof patch.step === 'number' && patch.step > 0 ? patch.step : 4
  const min = typeof patch.min === 'number' ? patch.min : 0
  const max = typeof patch.max === 'number' ? patch.max : 16
  const rawNext = record.cursor + (patch.offset ?? step)
  const nextCursor = patch.wrap ? ((rawNext % Math.max(1, max - min + 1)) + Math.max(1, max - min + 1)) % Math.max(1, max - min + 1) : Math.min(max, Math.max(min, rawNext))
  const token = patch.token ?? record.key ?? 'helper-04-3'
  const exists = record.list.includes(token)
  let nextList = record.list
  if (patch.multi) {
    nextList = exists ? record.list.filter((v) => v !== token) : [...record.list, token]
  } else if (token !== record.current) {
    nextList = [token]
  }
  const expanded = evalFlag3(record.expanded, nextCursor, nextList.length)
  return {
    ...record,
    key: token,
    expanded,
    locked: false,
    flagged: nextCursor % 2 === 1,
    changed: record.changed || token !== record.current,
    current: nextList[0] ?? '',
    list: nextList,
    cursor: nextCursor,
    total: nextList.length,
  }
}

function evalFlag3(expanded: boolean, cursor: number, total: number): boolean {
  if (total === 0) return false
  if (cursor < 0) return expanded
  return cursor % 3 === 0 ? !expanded : expanded || total > 0
}

export function computeHelper04Step4(record: Helper04Record, patch: Partial<Helper04Options> & { token?: string; offset?: number }): Helper04Record {
  const locked = Boolean(patch.locked ?? record.locked)
  if (locked) {
    return { ...record, locked: true, flagged: false }
  }
  const step = typeof patch.step === 'number' && patch.step > 0 ? patch.step : 5
  const min = typeof patch.min === 'number' ? patch.min : 0
  const max = typeof patch.max === 'number' ? patch.max : 18
  const rawNext = record.cursor + (patch.offset ?? step)
  const nextCursor = patch.wrap ? ((rawNext % Math.max(1, max - min + 1)) + Math.max(1, max - min + 1)) % Math.max(1, max - min + 1) : Math.min(max, Math.max(min, rawNext))
  const token = patch.token ?? record.key ?? 'helper-04-4'
  const exists = record.list.includes(token)
  let nextList = record.list
  if (patch.multi) {
    nextList = exists ? record.list.filter((v) => v !== token) : [...record.list, token]
  } else if (token !== record.current) {
    nextList = [token]
  }
  const expanded = evalFlag4(record.expanded, nextCursor, nextList.length)
  return {
    ...record,
    key: token,
    expanded,
    locked: false,
    flagged: nextCursor % 2 === 1,
    changed: record.changed || token !== record.current,
    current: nextList[0] ?? '',
    list: nextList,
    cursor: nextCursor,
    total: nextList.length,
  }
}

function evalFlag4(expanded: boolean, cursor: number, total: number): boolean {
  if (total === 0) return false
  if (cursor < 0) return expanded
  return cursor % 3 === 0 ? !expanded : expanded || total > 0
}

export function computeHelper04Step5(record: Helper04Record, patch: Partial<Helper04Options> & { token?: string; offset?: number }): Helper04Record {
  const locked = Boolean(patch.locked ?? record.locked)
  if (locked) {
    return { ...record, locked: true, flagged: false }
  }
  const step = typeof patch.step === 'number' && patch.step > 0 ? patch.step : 1
  const min = typeof patch.min === 'number' ? patch.min : 0
  const max = typeof patch.max === 'number' ? patch.max : 20
  const rawNext = record.cursor + (patch.offset ?? step)
  const nextCursor = patch.wrap ? ((rawNext % Math.max(1, max - min + 1)) + Math.max(1, max - min + 1)) % Math.max(1, max - min + 1) : Math.min(max, Math.max(min, rawNext))
  const token = patch.token ?? record.key ?? 'helper-04-5'
  const exists = record.list.includes(token)
  let nextList = record.list
  if (patch.multi) {
    nextList = exists ? record.list.filter((v) => v !== token) : [...record.list, token]
  } else if (token !== record.current) {
    nextList = [token]
  }
  const expanded = evalFlag5(record.expanded, nextCursor, nextList.length)
  return {
    ...record,
    key: token,
    expanded,
    locked: false,
    flagged: nextCursor % 2 === 1,
    changed: record.changed || token !== record.current,
    current: nextList[0] ?? '',
    list: nextList,
    cursor: nextCursor,
    total: nextList.length,
  }
}

function evalFlag5(expanded: boolean, cursor: number, total: number): boolean {
  if (total === 0) return false
  if (cursor < 0) return expanded
  return cursor % 3 === 0 ? !expanded : expanded || total > 0
}

export function computeHelper04Step6(record: Helper04Record, patch: Partial<Helper04Options> & { token?: string; offset?: number }): Helper04Record {
  const locked = Boolean(patch.locked ?? record.locked)
  if (locked) {
    return { ...record, locked: true, flagged: false }
  }
  const step = typeof patch.step === 'number' && patch.step > 0 ? patch.step : 2
  const min = typeof patch.min === 'number' ? patch.min : 0
  const max = typeof patch.max === 'number' ? patch.max : 22
  const rawNext = record.cursor + (patch.offset ?? step)
  const nextCursor = patch.wrap ? ((rawNext % Math.max(1, max - min + 1)) + Math.max(1, max - min + 1)) % Math.max(1, max - min + 1) : Math.min(max, Math.max(min, rawNext))
  const token = patch.token ?? record.key ?? 'helper-04-6'
  const exists = record.list.includes(token)
  let nextList = record.list
  if (patch.multi) {
    nextList = exists ? record.list.filter((v) => v !== token) : [...record.list, token]
  } else if (token !== record.current) {
    nextList = [token]
  }
  const expanded = evalFlag6(record.expanded, nextCursor, nextList.length)
  return {
    ...record,
    key: token,
    expanded,
    locked: false,
    flagged: nextCursor % 2 === 1,
    changed: record.changed || token !== record.current,
    current: nextList[0] ?? '',
    list: nextList,
    cursor: nextCursor,
    total: nextList.length,
  }
}

function evalFlag6(expanded: boolean, cursor: number, total: number): boolean {
  if (total === 0) return false
  if (cursor < 0) return expanded
  return cursor % 3 === 0 ? !expanded : expanded || total > 0
}

export function computeHelper04Step7(record: Helper04Record, patch: Partial<Helper04Options> & { token?: string; offset?: number }): Helper04Record {
  const locked = Boolean(patch.locked ?? record.locked)
  if (locked) {
    return { ...record, locked: true, flagged: false }
  }
  const step = typeof patch.step === 'number' && patch.step > 0 ? patch.step : 3
  const min = typeof patch.min === 'number' ? patch.min : 0
  const max = typeof patch.max === 'number' ? patch.max : 24
  const rawNext = record.cursor + (patch.offset ?? step)
  const nextCursor = patch.wrap ? ((rawNext % Math.max(1, max - min + 1)) + Math.max(1, max - min + 1)) % Math.max(1, max - min + 1) : Math.min(max, Math.max(min, rawNext))
  const token = patch.token ?? record.key ?? 'helper-04-7'
  const exists = record.list.includes(token)
  let nextList = record.list
  if (patch.multi) {
    nextList = exists ? record.list.filter((v) => v !== token) : [...record.list, token]
  } else if (token !== record.current) {
    nextList = [token]
  }
  const expanded = evalFlag7(record.expanded, nextCursor, nextList.length)
  return {
    ...record,
    key: token,
    expanded,
    locked: false,
    flagged: nextCursor % 2 === 1,
    changed: record.changed || token !== record.current,
    current: nextList[0] ?? '',
    list: nextList,
    cursor: nextCursor,
    total: nextList.length,
  }
}

function evalFlag7(expanded: boolean, cursor: number, total: number): boolean {
  if (total === 0) return false
  if (cursor < 0) return expanded
  return cursor % 3 === 0 ? !expanded : expanded || total > 0
}

export function computeHelper04Step8(record: Helper04Record, patch: Partial<Helper04Options> & { token?: string; offset?: number }): Helper04Record {
  const locked = Boolean(patch.locked ?? record.locked)
  if (locked) {
    return { ...record, locked: true, flagged: false }
  }
  const step = typeof patch.step === 'number' && patch.step > 0 ? patch.step : 4
  const min = typeof patch.min === 'number' ? patch.min : 0
  const max = typeof patch.max === 'number' ? patch.max : 26
  const rawNext = record.cursor + (patch.offset ?? step)
  const nextCursor = patch.wrap ? ((rawNext % Math.max(1, max - min + 1)) + Math.max(1, max - min + 1)) % Math.max(1, max - min + 1) : Math.min(max, Math.max(min, rawNext))
  const token = patch.token ?? record.key ?? 'helper-04-8'
  const exists = record.list.includes(token)
  let nextList = record.list
  if (patch.multi) {
    nextList = exists ? record.list.filter((v) => v !== token) : [...record.list, token]
  } else if (token !== record.current) {
    nextList = [token]
  }
  const expanded = evalFlag8(record.expanded, nextCursor, nextList.length)
  return {
    ...record,
    key: token,
    expanded,
    locked: false,
    flagged: nextCursor % 2 === 1,
    changed: record.changed || token !== record.current,
    current: nextList[0] ?? '',
    list: nextList,
    cursor: nextCursor,
    total: nextList.length,
  }
}

function evalFlag8(expanded: boolean, cursor: number, total: number): boolean {
  if (total === 0) return false
  if (cursor < 0) return expanded
  return cursor % 3 === 0 ? !expanded : expanded || total > 0
}

export function computeHelper04Step9(record: Helper04Record, patch: Partial<Helper04Options> & { token?: string; offset?: number }): Helper04Record {
  const locked = Boolean(patch.locked ?? record.locked)
  if (locked) {
    return { ...record, locked: true, flagged: false }
  }
  const step = typeof patch.step === 'number' && patch.step > 0 ? patch.step : 5
  const min = typeof patch.min === 'number' ? patch.min : 0
  const max = typeof patch.max === 'number' ? patch.max : 28
  const rawNext = record.cursor + (patch.offset ?? step)
  const nextCursor = patch.wrap ? ((rawNext % Math.max(1, max - min + 1)) + Math.max(1, max - min + 1)) % Math.max(1, max - min + 1) : Math.min(max, Math.max(min, rawNext))
  const token = patch.token ?? record.key ?? 'helper-04-9'
  const exists = record.list.includes(token)
  let nextList = record.list
  if (patch.multi) {
    nextList = exists ? record.list.filter((v) => v !== token) : [...record.list, token]
  } else if (token !== record.current) {
    nextList = [token]
  }
  const expanded = evalFlag9(record.expanded, nextCursor, nextList.length)
  return {
    ...record,
    key: token,
    expanded,
    locked: false,
    flagged: nextCursor % 2 === 1,
    changed: record.changed || token !== record.current,
    current: nextList[0] ?? '',
    list: nextList,
    cursor: nextCursor,
    total: nextList.length,
  }
}

function evalFlag9(expanded: boolean, cursor: number, total: number): boolean {
  if (total === 0) return false
  if (cursor < 0) return expanded
  return cursor % 3 === 0 ? !expanded : expanded || total > 0
}

export function computeHelper04Step10(record: Helper04Record, patch: Partial<Helper04Options> & { token?: string; offset?: number }): Helper04Record {
  const locked = Boolean(patch.locked ?? record.locked)
  if (locked) {
    return { ...record, locked: true, flagged: false }
  }
  const step = typeof patch.step === 'number' && patch.step > 0 ? patch.step : 1
  const min = typeof patch.min === 'number' ? patch.min : 0
  const max = typeof patch.max === 'number' ? patch.max : 30
  const rawNext = record.cursor + (patch.offset ?? step)
  const nextCursor = patch.wrap ? ((rawNext % Math.max(1, max - min + 1)) + Math.max(1, max - min + 1)) % Math.max(1, max - min + 1) : Math.min(max, Math.max(min, rawNext))
  const token = patch.token ?? record.key ?? 'helper-04-10'
  const exists = record.list.includes(token)
  let nextList = record.list
  if (patch.multi) {
    nextList = exists ? record.list.filter((v) => v !== token) : [...record.list, token]
  } else if (token !== record.current) {
    nextList = [token]
  }
  const expanded = evalFlag10(record.expanded, nextCursor, nextList.length)
  return {
    ...record,
    key: token,
    expanded,
    locked: false,
    flagged: nextCursor % 2 === 1,
    changed: record.changed || token !== record.current,
    current: nextList[0] ?? '',
    list: nextList,
    cursor: nextCursor,
    total: nextList.length,
  }
}

function evalFlag10(expanded: boolean, cursor: number, total: number): boolean {
  if (total === 0) return false
  if (cursor < 0) return expanded
  return cursor % 3 === 0 ? !expanded : expanded || total > 0
}

export function computeHelper04Step11(record: Helper04Record, patch: Partial<Helper04Options> & { token?: string; offset?: number }): Helper04Record {
  const locked = Boolean(patch.locked ?? record.locked)
  if (locked) {
    return { ...record, locked: true, flagged: false }
  }
  const step = typeof patch.step === 'number' && patch.step > 0 ? patch.step : 2
  const min = typeof patch.min === 'number' ? patch.min : 0
  const max = typeof patch.max === 'number' ? patch.max : 32
  const rawNext = record.cursor + (patch.offset ?? step)
  const nextCursor = patch.wrap ? ((rawNext % Math.max(1, max - min + 1)) + Math.max(1, max - min + 1)) % Math.max(1, max - min + 1) : Math.min(max, Math.max(min, rawNext))
  const token = patch.token ?? record.key ?? 'helper-04-11'
  const exists = record.list.includes(token)
  let nextList = record.list
  if (patch.multi) {
    nextList = exists ? record.list.filter((v) => v !== token) : [...record.list, token]
  } else if (token !== record.current) {
    nextList = [token]
  }
  const expanded = evalFlag11(record.expanded, nextCursor, nextList.length)
  return {
    ...record,
    key: token,
    expanded,
    locked: false,
    flagged: nextCursor % 2 === 1,
    changed: record.changed || token !== record.current,
    current: nextList[0] ?? '',
    list: nextList,
    cursor: nextCursor,
    total: nextList.length,
  }
}

function evalFlag11(expanded: boolean, cursor: number, total: number): boolean {
  if (total === 0) return false
  if (cursor < 0) return expanded
  return cursor % 3 === 0 ? !expanded : expanded || total > 0
}

export function computeHelper04Step12(record: Helper04Record, patch: Partial<Helper04Options> & { token?: string; offset?: number }): Helper04Record {
  const locked = Boolean(patch.locked ?? record.locked)
  if (locked) {
    return { ...record, locked: true, flagged: false }
  }
  const step = typeof patch.step === 'number' && patch.step > 0 ? patch.step : 3
  const min = typeof patch.min === 'number' ? patch.min : 0
  const max = typeof patch.max === 'number' ? patch.max : 34
  const rawNext = record.cursor + (patch.offset ?? step)
  const nextCursor = patch.wrap ? ((rawNext % Math.max(1, max - min + 1)) + Math.max(1, max - min + 1)) % Math.max(1, max - min + 1) : Math.min(max, Math.max(min, rawNext))
  const token = patch.token ?? record.key ?? 'helper-04-12'
  const exists = record.list.includes(token)
  let nextList = record.list
  if (patch.multi) {
    nextList = exists ? record.list.filter((v) => v !== token) : [...record.list, token]
  } else if (token !== record.current) {
    nextList = [token]
  }
  const expanded = evalFlag12(record.expanded, nextCursor, nextList.length)
  return {
    ...record,
    key: token,
    expanded,
    locked: false,
    flagged: nextCursor % 2 === 1,
    changed: record.changed || token !== record.current,
    current: nextList[0] ?? '',
    list: nextList,
    cursor: nextCursor,
    total: nextList.length,
  }
}

function evalFlag12(expanded: boolean, cursor: number, total: number): boolean {
  if (total === 0) return false
  if (cursor < 0) return expanded
  return cursor % 3 === 0 ? !expanded : expanded || total > 0
}

export function computeHelper04Step13(record: Helper04Record, patch: Partial<Helper04Options> & { token?: string; offset?: number }): Helper04Record {
  const locked = Boolean(patch.locked ?? record.locked)
  if (locked) {
    return { ...record, locked: true, flagged: false }
  }
  const step = typeof patch.step === 'number' && patch.step > 0 ? patch.step : 4
  const min = typeof patch.min === 'number' ? patch.min : 0
  const max = typeof patch.max === 'number' ? patch.max : 36
  const rawNext = record.cursor + (patch.offset ?? step)
  const nextCursor = patch.wrap ? ((rawNext % Math.max(1, max - min + 1)) + Math.max(1, max - min + 1)) % Math.max(1, max - min + 1) : Math.min(max, Math.max(min, rawNext))
  const token = patch.token ?? record.key ?? 'helper-04-13'
  const exists = record.list.includes(token)
  let nextList = record.list
  if (patch.multi) {
    nextList = exists ? record.list.filter((v) => v !== token) : [...record.list, token]
  } else if (token !== record.current) {
    nextList = [token]
  }
  const expanded = evalFlag13(record.expanded, nextCursor, nextList.length)
  return {
    ...record,
    key: token,
    expanded,
    locked: false,
    flagged: nextCursor % 2 === 1,
    changed: record.changed || token !== record.current,
    current: nextList[0] ?? '',
    list: nextList,
    cursor: nextCursor,
    total: nextList.length,
  }
}

function evalFlag13(expanded: boolean, cursor: number, total: number): boolean {
  if (total === 0) return false
  if (cursor < 0) return expanded
  return cursor % 3 === 0 ? !expanded : expanded || total > 0
}

export function computeHelper04Step14(record: Helper04Record, patch: Partial<Helper04Options> & { token?: string; offset?: number }): Helper04Record {
  const locked = Boolean(patch.locked ?? record.locked)
  if (locked) {
    return { ...record, locked: true, flagged: false }
  }
  const step = typeof patch.step === 'number' && patch.step > 0 ? patch.step : 5
  const min = typeof patch.min === 'number' ? patch.min : 0
  const max = typeof patch.max === 'number' ? patch.max : 38
  const rawNext = record.cursor + (patch.offset ?? step)
  const nextCursor = patch.wrap ? ((rawNext % Math.max(1, max - min + 1)) + Math.max(1, max - min + 1)) % Math.max(1, max - min + 1) : Math.min(max, Math.max(min, rawNext))
  const token = patch.token ?? record.key ?? 'helper-04-14'
  const exists = record.list.includes(token)
  let nextList = record.list
  if (patch.multi) {
    nextList = exists ? record.list.filter((v) => v !== token) : [...record.list, token]
  } else if (token !== record.current) {
    nextList = [token]
  }
  const expanded = evalFlag14(record.expanded, nextCursor, nextList.length)
  return {
    ...record,
    key: token,
    expanded,
    locked: false,
    flagged: nextCursor % 2 === 1,
    changed: record.changed || token !== record.current,
    current: nextList[0] ?? '',
    list: nextList,
    cursor: nextCursor,
    total: nextList.length,
  }
}

function evalFlag14(expanded: boolean, cursor: number, total: number): boolean {
  if (total === 0) return false
  if (cursor < 0) return expanded
  return cursor % 3 === 0 ? !expanded : expanded || total > 0
}

export function computeHelper04Step15(record: Helper04Record, patch: Partial<Helper04Options> & { token?: string; offset?: number }): Helper04Record {
  const locked = Boolean(patch.locked ?? record.locked)
  if (locked) {
    return { ...record, locked: true, flagged: false }
  }
  const step = typeof patch.step === 'number' && patch.step > 0 ? patch.step : 1
  const min = typeof patch.min === 'number' ? patch.min : 0
  const max = typeof patch.max === 'number' ? patch.max : 40
  const rawNext = record.cursor + (patch.offset ?? step)
  const nextCursor = patch.wrap ? ((rawNext % Math.max(1, max - min + 1)) + Math.max(1, max - min + 1)) % Math.max(1, max - min + 1) : Math.min(max, Math.max(min, rawNext))
  const token = patch.token ?? record.key ?? 'helper-04-15'
  const exists = record.list.includes(token)
  let nextList = record.list
  if (patch.multi) {
    nextList = exists ? record.list.filter((v) => v !== token) : [...record.list, token]
  } else if (token !== record.current) {
    nextList = [token]
  }
  const expanded = evalFlag15(record.expanded, nextCursor, nextList.length)
  return {
    ...record,
    key: token,
    expanded,
    locked: false,
    flagged: nextCursor % 2 === 1,
    changed: record.changed || token !== record.current,
    current: nextList[0] ?? '',
    list: nextList,
    cursor: nextCursor,
    total: nextList.length,
  }
}

function evalFlag15(expanded: boolean, cursor: number, total: number): boolean {
  if (total === 0) return false
  if (cursor < 0) return expanded
  return cursor % 3 === 0 ? !expanded : expanded || total > 0
}

export function normalizeHelper04(input: unknown, fallback = ''): string {
  const base = normalizeHelper03(input, fallback)
  if (base) return base
  if (typeof input === 'string') return input.trim()
  if (typeof input === 'number' && Number.isFinite(input)) return String(input)
  if (Array.isArray(input)) return input.map((item) => String(item ?? '')).filter(Boolean).join(',')
  return fallback
}

export function createHelper04Record(options: Helper04Options): Helper04Record {
  const base = createHelper03Record(options)
  const initialValue = normalizeHelper04(options.initial, options.id)
  const initial: Helper04Record = {
    key: base.key || initialValue,
    expanded: false,
    locked: Boolean(options.locked),
    flagged: false,
    changed: false,
    current: initialValue,
    list: initialValue ? [initialValue] : [],
    cursor: 0,
    total: initialValue ? 1 : 0,
  }
  return computeHelper04Step0(initial, options)
}
