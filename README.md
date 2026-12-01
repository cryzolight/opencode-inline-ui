# opencode-inline-ui

English | [Русский](README.ru.md)

An OpenCode Desktop plugin that displays progress, tasks, metrics, notices, and comparisons as cards in the chat. Regular text and code remain unchanged.

## What it does

The plugin supports five formats: `progress`, `task-list`, `metric`, `notice`, and `comparison`. If a block contains invalid data, it remains a regular code block.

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

## Local installation

From the plugin folder, run `npm install` and then `npm run build`. For development, use `npm run build:watch`.

Add the plugin folder path to the `plugins` array in your OpenCode configuration, keeping your other settings intact:

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "plugins": ["C:/path/to/opencode-inline-ui"]
}
```

To make cards available in all Desktop windows, add the plugin to the global `opencode.json(c)`. Keep your other settings intact when editing the file. The interface and server instructions were tested with a test installation in Desktop 2.4.3. The GUI API is experimental and may change in future OpenCode versions.

Limits: up to 100 list items, 100,000 JSON characters, and 240 characters per text field. Progress values are clamped between 0 and a positive `max` (100 by default). The `trend` values are `up`, `down`, and `neutral`.

The SDK is a development dependency and an optional peer dependency: in the tested package installation, OpenCode supplied the required modules. Local development uses overrides for `glob` and `minimatch`; these do not change Desktop's dependencies or apply to other projects. Compatibility of the forced updates has not been fully verified.

## Verification

- Run `npm run typecheck`.
- Run `npm test`.
- Run `npm run build`.
- Manually send messages using all five formats.
- Check that invalid JSON appears as regular code.
- Pass `<script>` and HTML in text fields and check that they appear as text.
- Check the light and dark themes and a window width of 125%.

If the plugin does not load, check the folder path, `package.json`, `exports`, `dist/gui-experimental.cjs`, the OpenCode logs, and Settings > Extensions > Plugins. If JSON appears as code, check the format name after the opening three backticks, the closing backticks, and the plugin build. While a response is being generated, OpenCode displays code until the block closes.

Cards accept only the specified fields; arbitrary HTML is not supported.

## License

[MIT](LICENSE). Copyright (c) 2026 cryzolight.
