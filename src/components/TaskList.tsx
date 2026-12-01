import { For, Show } from "solid-js"
import type { TaskListData } from "../schema.ts"
import type { Translate } from "../translations.ts"

export function TaskList(props: { data: TaskListData; t: Translate }) {
  const completed = () => props.data.items.filter((item) => item.done).length
  const total = () => props.data.items.length
  return <section class="inline-ui-card" aria-label={props.data.title ?? props.t("task.list")}>
    <Show when={props.data.title}><h3>{props.data.title}</h3></Show>
    <div class="inline-ui-task-summary">{props.t("task.completed", { completed: completed(), total: total() })}</div>
    <div class="inline-ui-progress-track inline-ui-task-progress" role="progressbar" aria-label={props.t("task.progress")} aria-valuemin={0} aria-valuemax={total() || 1} aria-valuenow={completed()} aria-valuetext={props.t("task.completed", { completed: completed(), total: total() })}><div class="inline-ui-progress-fill" style={{ width: `${total() ? completed() / total() * 100 : 0}%` }} /></div>
    <ul class="inline-ui-task-list"><For each={props.data.items}>{(item) => <li><span class={`inline-ui-checkbox task-${item.status}`} aria-hidden="true">{item.status === "done" ? "✓" : item.status === "in_progress" ? "◉" : ""}</span><span>{item.label}</span><span class="inline-ui-task-status">{props.t(`task.${item.status}`)}</span></li>}</For></ul>
  </section>
}
