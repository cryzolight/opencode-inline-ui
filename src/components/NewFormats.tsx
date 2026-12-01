import { For, Show } from "solid-js"
import type { BarChartData, ValidationData } from "../schema.ts"
import type { Translate } from "../translations.ts"

export function BarChart(props: { data: BarChartData }) {
  const max = () => props.data.max ?? Math.max(1, ...props.data.items.map((item) => item.value))
  return <section class="inline-ui-card"><Show when={props.data.title}><h3>{props.data.title}</h3></Show><For each={props.data.items}>{(item) => <div class="inline-ui-bar-row"><span>{item.label}</span><div class="inline-ui-progress-track"><div class="inline-ui-progress-fill" style={{ width: `${Math.min(100, item.value / max() * 100)}%` }} /></div><b>{item.value}{props.data.unit ? ` ${props.data.unit}` : ""}</b></div>}</For></section>
}

export function Validation(props: { data: ValidationData; t: Translate }) {
  return <section class={`inline-ui-card inline-ui-validation status-${props.data.status}`}><Show when={props.data.title}><h3>{props.data.title}</h3></Show><strong>{props.t(`validation.${props.data.status}`)}</strong><Show when={props.data.message}><p>{props.data.message}</p></Show><Show when={props.data.items}><ul><For each={props.data.items}>{(item) => <li class={`status-${item.status}`}>{props.t(`validation.${item.status}`)}: {item.label}<Show when={item.message}> — {item.message}</Show></li>}</For></ul></Show></section>
}

