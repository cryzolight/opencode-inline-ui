import type { ComparisonData } from "../schema.ts"
import type { Translate } from "../translations.ts"

export function Comparison(props: { data: ComparisonData; t: Translate }) {
  return <section class="inline-ui-card inline-ui-comparison">
    <h3>{props.data.label}</h3>
    <div class="inline-ui-comparison-values">
      <div><div class="inline-ui-muted">{props.t("comparison.before")}</div><div class="inline-ui-comparison-value">{props.data.before}</div></div>
      <span aria-hidden="true">→</span>
      <div><div class="inline-ui-muted">{props.t("comparison.after")}</div><div class="inline-ui-comparison-value">{props.data.after}</div></div>
    </div>
  </section>
}
