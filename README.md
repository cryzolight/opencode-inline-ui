# opencode-inline-ui

English | [Русский](README.ru.md)

An OpenCode Desktop plugin that displays progress, tasks, metrics, notices, and comparisons as cards in the chat. Regular text and code remain unchanged.

## What it does

The plugin supports seven formats: `progress`, `task-list`, `metric`, `notice`, `comparison`, `bar-chart`, `validation`. If a block contains invalid data, it remains a regular code block.

Card content is displayed as text: HTML and JavaScript are not executed. The plugin does not create HTML files, make network requests, or store user data. Task list checkboxes are visual indicators and cannot be clicked.

Card labels follow the OpenCode interface language. English and Russian are supported; other languages fall back to English. Text written by the model is not translated automatically.

## Formats

![progress example](docs/images/1.png)

```progress
{
  "label": "Interface",
  "value": 72,
  "max": 100
}
```

![progress example](docs/images/2.png)

```progress
{
  "items": [
    {
      "label": "Authentication",
      "value": 100
    },
    {
      "label": "Tests",
      "value": 35
    }
  ]
}
```

![task-list example](docs/images/3.png)

```task-list
{
  "title": "Tasks",
  "items": [
    {
      "label": "Development",
      "status": "done"
    },
    {
      "label": "Tests",
      "status": "in_progress"
    },
    {
      "label": "Release",
      "status": "pending"
    }
  ]
}
```

Task statuses are `done`, `in_progress`, and `pending`. The older `done: true` and `done: false` format is also supported. If both fields are present, they must not contradict each other. The counter and progress bar are calculated automatically; the list is not interactive.

![metric example](docs/images/4.png)

```metric
{
  "label": "Readiness",
  "value": "72%",
  "description": "Average progress",
  "trend": "up"
}
```

![notice example](docs/images/5.png)

```notice
{
  "title": "Restart needed",
  "message": "Restart the application to apply changes.",
  "kind": "info"
}
```

Available `kind` values are `info` (the default), `warning`, and `error`.

![comparison example](docs/images/6.png)

```comparison
{
  "label": "Build time",
  "before": "12 s",
  "after": "8 s"
}
```

The `before` and `after` values can be strings or numbers.

### bar-chart

![bar-chart example](docs/images/7.png)

```bar-chart
{"title":"Tests","unit":"%","max":100,"items":[{"label":"Passed","value":82},{"label":"Skipped","value":18}]}
```

### validation

![validation example](docs/images/8.png)

```validation
{"title":"Checks","status":"warning","items":[{"label":"Typecheck","status":"passed"},{"label":"Tests","status":"failed","message":"One test failed"}]}
```

## Install from npm

Add the package to the `plugins` array in your OpenCode configuration, keeping your other settings intact:

```jsonc
{ "plugins": ["opencode-inline-ui"] }
```

Restart OpenCode Desktop. Installation by package name has not yet been verified in Desktop.

## Local installation

From the plugin folder, run `npm install` and then `npm run build`. For development, use `npm run build:watch`. Add the plugin folder path to the `plugins` array, keeping your other settings intact:

```jsonc
{ "plugins": ["C:/path/to/opencode-inline-ui"] }
```

Use the global `opencode.json(c)` to make cards available in all Desktop windows. The local installation was tested in Desktop 2.4.3; the experimental GUI API may change.

## Limits and verification

Lists accept up to 100 items, JSON up to 100,000 characters, and text fields up to 240 characters. Progress is clamped between 0 and a positive `max` (default 100). A bar chart with unit `%` defaults to a maximum of 100; values must not exceed the maximum. Other bar charts scale to their largest value unless `max` is supplied. Validation statuses are `passed`, `warning`, and `failed`.

Run `npm run typecheck`, `npm test`, and `npm run build`. Manually check all seven formats, invalid JSON fallback, HTML rendered as text, both themes, and narrow windows. If the plugin does not load, check the plugin path, exports, build, OpenCode logs, and Settings > Extensions > Plugins. While a response is being generated, OpenCode displays code until the block closes.

The SDK is a development dependency and an optional peer dependency. Local development uses overrides for `glob` and `minimatch`; compatibility of these forced updates has not been fully verified.

## License

[MIT](LICENSE). Copyright (c) 2026 cryzolight.

