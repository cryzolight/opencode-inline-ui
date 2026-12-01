import type { NoticeData } from "../schema.ts"
import type { Translate } from "../translations.ts"

export function Notice(props: { data: NoticeData; t: Translate }) {
  return <section class={`inline-ui-card inline-ui-notice notice-${props.data.kind}`}>
    <div class="inline-ui-muted">{props.t(`notice.${props.data.kind}`)}</div>
    <h3>{props.data.title}</h3>
    <div>{props.data.message}</div>
  </section>
}
