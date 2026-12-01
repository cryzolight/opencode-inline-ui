import { Plugin } from "@opencode/plugin"
import { INLINE_UI_INSTRUCTIONS } from "./model-instructions.ts"

export default Plugin.define({
  id: "opencode-inline-ui",
  async setup(ctx) {
    await ctx.session.hook("context", (event) => {
      event.system.push({ type: "text", text: INLINE_UI_INSTRUCTIONS })
    })
  },
})
