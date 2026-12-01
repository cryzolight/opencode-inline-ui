export const MAX_TEXT = 240

export type ProgressItem = { label: string; value: number; max: number }
export type ProgressData = { items: ProgressItem[] }
export type TaskItem = { label: string; done: boolean; status: "pending" | "in_progress" | "done" }
export type TaskListData = { title?: string; items: TaskItem[] }
export type MetricData = { label: string; value: string | number; description?: string; trend: "up" | "down" | "neutral" }
export type NoticeData = { title: string; message: string; kind: "info" | "warning" | "error" }
export type ComparisonData = { label: string; before: string | number; after: string | number }
export type BarChartItem = { label: string; value: number }
export type BarChartData = { title?: string; items: BarChartItem[]; max?: number; unit?: string }
export type ValidationStatus = "passed" | "warning" | "failed"
export type ValidationItem = { label: string; status: ValidationStatus; message?: string }
export type ValidationData = { title?: string; status: ValidationStatus; message?: string; items?: ValidationItem[] }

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

function list(value: unknown): unknown[] | undefined {
  return Array.isArray(value) && value.length <= 100 ? value : undefined
}

function valueText(value: unknown): string | number | undefined {
  return typeof value === "string" ? text(value) : finite(value) ? value : undefined
}

export function parseBarChart(code: string): BarChartData | undefined {
  const input = parseJson(code)
  if (!input || typeof input !== "object" || Array.isArray(input)) return undefined
  const source = input as Record<string, unknown>, raw = list(source.items)
  if (!raw) return undefined
  const items = raw.map((item) => { if (!item || typeof item !== "object") return undefined; const value = item as Record<string, unknown>; const label = text(value.label); return label && finite(value.value) && value.value >= 0 ? { label, value: value.value } : undefined })
  const requestedMax = source.max === undefined ? undefined : source.max
  const title = source.title === undefined ? undefined : text(source.title, false)
  const unit = source.unit === undefined ? undefined : text(source.unit, false)
  const hasPercentUnit = unit === "%"
  const max = requestedMax === undefined ? (hasPercentUnit ? 100 : undefined) : requestedMax
  return items.every(Boolean) && (requestedMax === undefined || (finite(requestedMax) && requestedMax > 0 && items.every((item) => item !== undefined && item.value <= requestedMax))) && (!hasPercentUnit || (requestedMax !== undefined || items.every((item) => item !== undefined && item.value <= 100))) && (source.title === undefined || title !== undefined) && (source.unit === undefined || unit !== undefined) ? { title, items: items as BarChartItem[], max: max as number | undefined, unit } : undefined
}

export function parseValidation(code: string): ValidationData | undefined {
  const input = parseJson(code)
  if (!input || typeof input !== "object" || Array.isArray(input)) return undefined
  const source = input as Record<string, unknown>, title = source.title === undefined ? undefined : text(source.title, false), message = source.message === undefined ? undefined : text(source.message, false)
  const validStatus = (status: unknown): status is ValidationStatus => status === "passed" || status === "warning" || status === "failed"
  if (!validStatus(source.status) || (source.title !== undefined && title === undefined) || (source.message !== undefined && message === undefined)) return undefined
  if (source.items === undefined) return { title, status: source.status, message }
  const raw = list(source.items); if (!raw) return undefined
  const items = raw.map((item) => { if (!item || typeof item !== "object") return undefined; const value = item as Record<string, unknown>; const label = text(value.label), itemMessage = value.message === undefined ? undefined : text(value.message, false); return label && validStatus(value.status) && (value.message === undefined || itemMessage !== undefined) ? { label, status: value.status, message: itemMessage } : undefined })
  return items.every(Boolean) ? { title, status: source.status, message, items: items as ValidationItem[] } : undefined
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

