import type { MetricData } from "../schema.ts"
import type { Translate } from "../translations.ts"

export function Metric(props: { data: MetricData; t: Translate }) {
  const symbol = () => props.data.trend === "up" ? "↑" : props.data.trend === "down" ? "↓" : "→"
  return <section class={`inline-ui-card inline-ui-metric trend-${props.data.trend}`} aria-label={props.data.label}>
    <div class="inline-ui-metric-label">{props.data.label}</div><div class="inline-ui-metric-value">{props.data.value} <span aria-label={props.t(`trend.${props.data.trend}`)}>{symbol()}</span></div>{props.data.description && <div class="inline-ui-muted">{props.data.description}</div>}
  </section>
}
