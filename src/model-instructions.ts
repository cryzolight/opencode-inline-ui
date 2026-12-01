export const INLINE_UI_INSTRUCTIONS = `Use these fenced Markdown blocks with valid JSON when a card makes the information clearer than ordinary text; otherwise use ordinary text.
progress: {"items":[{"label":"Interface","value":72,"max":100}]}
task-list: {"title":"Tasks","items":[{"label":"Design","status":"done"},{"label":"Tests","status":"in_progress"},{"label":"Release","status":"pending"}]}
metric: {"label":"Readiness","value":"72%","trend":"up"}
notice: {"title":"Restart needed","message":"Restart the application to apply changes.","kind":"info"}
comparison: {"label":"Build time","before":"12 s","after":"8 s"}
bar-chart: {"title":"Tests","unit":"%","items":[{"label":"Passed","value":82},{"label":"Skipped","value":18}]}
validation: {"title":"Checks","status":"warning","items":[{"label":"Typecheck","status":"passed"},{"label":"Tests","status":"failed","message":"One test failed"}]}
Task-list is display-only. Validation statuses are passed, warning, or failed. Use the format name as the fence language. No arbitrary HTML or JavaScript; do not create HTML files for simple inline visualizations.`
