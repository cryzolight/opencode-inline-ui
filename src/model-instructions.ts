export const INLINE_UI_INSTRUCTIONS = `Use these fenced Markdown blocks with valid JSON only when helpful, not for ordinary text, code or explanations:
progress: {"items":[{"label":"Interface","value":72,"max":100}]}
task-list: {"title":"Tasks","items":[{"label":"Design","status":"done"},{"label":"Tests","status":"in_progress"},{"label":"Release","status":"pending"}]}
metric: {"label":"Readiness","value":"72%","trend":"up"}
notice: {"title":"Restart needed","message":"Restart the application to apply changes.","kind":"info"}
comparison: {"label":"Build time","before":"12 s","after":"8 s"}
For a visual overview of tasks, prefer task-list when appropriate; use plain Markdown when requested or more suitable. Only mark tasks done or in progress when supported by the facts. Task-list is display-only.
Use the name as the fence language. No arbitrary HTML or JavaScript; do not create HTML files for simple inline visualizations.`
