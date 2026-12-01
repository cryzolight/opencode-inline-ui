import { For, Show } from "solid-js"
import { CodeBlock, Plugin, Style } from "@opencode/plugin/gui"
import { parseComparison, parseMetric, parseNotice, parseProgress, parseTaskList, parseBarChart, parseValidation } from "./schema.ts"
import { Progress } from "./components/Progress.tsx"
import { TaskList } from "./components/TaskList.tsx"
import { Metric } from "./components/Metric.tsx"
import { Notice } from "./components/Notice.tsx"
import { Comparison } from "./components/Comparison.tsx"
import { BarChart, Validation } from "./components/NewFormats.tsx"
import styles from "virtual:inline-ui-css"
import { translations } from "./translations.ts"

export default Plugin.define({
  i18n: translations,
  setup(ctx) {
    ctx.add(Style, styles)
    ctx.add(CodeBlock, { languages: ["progress"], render: ({ code }) => { const data = parseProgress(code); return data ? <section class="inline-ui-card inline-ui-progress"><Show when={data.items.length} fallback={<span>{ctx.t("progress.empty")}</span>}><For each={data.items}>{(item) => <Progress item={item} />}</For></Show></section> : undefined } })
    ctx.add(CodeBlock, { languages: ["task-list"], render: ({ code }) => { const data = parseTaskList(code); return data ? <TaskList data={data} t={ctx.t} /> : undefined } })
    ctx.add(CodeBlock, { languages: ["metric"], render: ({ code }) => { const data = parseMetric(code); return data ? <Metric data={data} t={ctx.t} /> : undefined } })
    ctx.add(CodeBlock, { languages: ["notice"], render: ({ code }) => { const data = parseNotice(code); return data ? <Notice data={data} t={ctx.t} /> : undefined } })
    ctx.add(CodeBlock, { languages: ["comparison"], render: ({ code }) => { const data = parseComparison(code); return data ? <Comparison data={data} t={ctx.t} /> : undefined } })
    ctx.add(CodeBlock, { languages: ["bar-chart"], render: ({ code }) => { const data = parseBarChart(code); return data ? <BarChart data={data} /> : undefined } })
    ctx.add(CodeBlock, { languages: ["validation"], render: ({ code }) => { const data = parseValidation(code); return data ? <Validation data={data} t={ctx.t} /> : undefined } })
  },
})
