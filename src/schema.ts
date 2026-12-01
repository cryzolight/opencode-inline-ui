export const MAX_TEXT = 240

export type ProgressItem = { label: string; value: number; max: number }
export type ProgressData = { items: ProgressItem[] }
export type TaskItem = { label: string; done: boolean; status: "pending" | "in_progress" | "done" }
export type TaskListData = { title?: string; items: TaskItem[] }
export type MetricData = { label: string; value: string | number; description?: string; trend: "up" | "down" | "neutral" }
export type NoticeData = { title: string; message: string; kind: "info" | "warning" | "error" }
export type ComparisonData = { label: string; before: string | number; after: string | number }

function text(value: unknown, required = true): string | undefined {
  if (typeof value !== "string" || (required && value.length === 0)) return undefined
  return value.slice(0, MAX_TEXT)
}

function finite(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value)
}

export function parseJson(code: string): unknown {
  if (code.length > 100_000) return undefined
  try { return JSON.parse(code) } catch { return undefined }
}

export function parseProgress(code: string): ProgressData | undefined {
  const input = parseJson(code)
  if (!input || typeof input !== "object") return undefined
  const source = input as Record<string, unknown>
  const normalize = (item: unknown): ProgressItem | undefined => {
    if (!item || typeof item !== "object") return undefined
    const value = item as Record<string, unknown>
    const label = value.label === undefined ? "" : text(value.label, false)
    const max = value.max === undefined ? 100 : value.max
    if (label === undefined || !finite(value.value) || !finite(max) || max <= 0) return undefined
    return { label, value: Math.min(max, Math.max(0, value.value)), max }
  }
  if (source.items !== undefined) {
    if (!Array.isArray(source.items) || source.items.length > 100) return undefined
    const items = source.items.map(normalize)
    if (items.some((item) => item === undefined)) return undefined
    return { items: items as ProgressItem[] }
  }
  const item = normalize(source)
  return item ? { items: [item] } : undefined
}

export function parseTaskList(code: string): TaskListData | undefined {
  const input = parseJson(code)
  if (!input || typeof input !== "object") return undefined
  const source = input as Record<string, unknown>
  if (!Array.isArray(source.items) || source.items.length > 100) return undefined
  const items = source.items.map((item) => {
    if (!item || typeof item !== "object") return undefined
    const value = item as Record<string, unknown>
    const label = text(value.label)
    if (!label) return undefined
    if (value.status !== undefined) {
      if (value.status !== "pending" && value.status !== "in_progress" && value.status !== "done") return undefined
      if (value.done !== undefined && (typeof value.done !== "boolean" || value.done !== (value.status === "done"))) return undefined
      return { label, done: value.status === "done", status: value.status }
    }
    return typeof value.done === "boolean" ? { label, done: value.done, status: value.done ? "done" as const : "pending" as const } : undefined
  }).filter((item): item is TaskItem => !!item)
  if (items.length !== source.items.length) return undefined
  const title = source.title === undefined ? undefined : text(source.title, false)
  return source.title !== undefined && title === undefined ? undefined : { title, items }
}

export function parseMetric(code: string): MetricData | undefined {
  const input = parseJson(code)
  if (!input || typeof input !== "object") return undefined
  const value = input as Record<string, unknown>
  const label = text(value.label)
  const description = value.description === undefined ? undefined : text(value.description, false)
  const trend = value.trend === undefined ? "neutral" : value.trend
  if (!label || (typeof value.value !== "string" && !finite(value.value)) || (value.description !== undefined && description === undefined)) return undefined
  if (trend !== "up" && trend !== "down" && trend !== "neutral") return undefined
  return { label, value: typeof value.value === "string" ? value.value.slice(0, MAX_TEXT) : value.value as number, description, trend }
}

export function parseNotice(code: string): NoticeData | undefined {
  const input = parseJson(code)
  if (!input || typeof input !== "object" || Array.isArray(input)) return undefined
  const value = input as Record<string, unknown>
  const title = text(value.title)
  const message = text(value.message)
  const kind = value.kind === undefined ? "info" : value.kind
  if (!title || !message || (kind !== "info" && kind !== "warning" && kind !== "error")) return undefined
  return { title, message, kind }
}

export function parseComparison(code: string): ComparisonData | undefined {
  const input = parseJson(code)
  if (!input || typeof input !== "object" || Array.isArray(input)) return undefined
  const value = input as Record<string, unknown>
  const label = text(value.label)
  const normalize = (item: unknown) => typeof item === "string" ? text(item) : finite(item) ? item : undefined
  const before = normalize(value.before)
  const after = normalize(value.after)
  if (!label || before === undefined || after === undefined) return undefined
  return { label, before, after }
}

