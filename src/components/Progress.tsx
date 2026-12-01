import type { ProgressItem } from "../schema.ts"

export function Progress(props: { item: ProgressItem }) {
  const percent = () => Math.round((props.item.value / props.item.max) * 100)
  return <div class="inline-ui-progress-item">
    <div class="inline-ui-progress-label"><span>{props.item.label}</span><span>{percent()}%</span></div>
    <div class="inline-ui-progress-track" role="progressbar" aria-label={props.item.label} aria-valuenow={props.item.value} aria-valuemin="0" aria-valuemax={props.item.max}>
      <div class="inline-ui-progress-fill" style={{ width: `${percent()}%` }} />
    </div>
  </div>
}
