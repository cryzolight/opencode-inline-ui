export const translations = {
  en: {
    "task.list": "Task list", "task.completed": "{{completed}} / {{total}} completed", "task.progress": "Tasks completed", "task.done": "Done", "task.in_progress": "In progress", "task.pending": "Pending",
    "comparison.before": "Before", "comparison.after": "After", "notice.info": "Info", "notice.warning": "Warning", "notice.error": "Error",
    "trend.up": "Trend: up", "trend.down": "Trend: down", "trend.neutral": "Trend: neutral", "progress.empty": "No progress items",
    "validation.passed": "Passed", "validation.warning": "Warning", "validation.failed": "Failed",
  },
  ru: {
    "task.list": "Список задач", "task.completed": "Выполнено: {{completed}} из {{total}}", "task.progress": "Выполнено задач", "task.done": "Готово", "task.in_progress": "В процессе", "task.pending": "Ожидает",
    "comparison.before": "До", "comparison.after": "После", "notice.info": "Информация", "notice.warning": "Предупреждение", "notice.error": "Ошибка",
    "trend.up": "Тенденция: вверх", "trend.down": "Тенденция: вниз", "trend.neutral": "Тенденция: без изменений", "progress.empty": "Нет показателей прогресса",
    "validation.passed": "Пройдено", "validation.warning": "Предупреждение", "validation.failed": "Ошибка",
  },
}

export type Translate = (key: string, params?: Record<string, string | number | boolean>) => string
