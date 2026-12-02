import type { App } from 'vue'
import type { Router } from 'vue-router'

export function setupErrorReporting(app: App, _router: Router): void {
  const previous = app.config.errorHandler
  app.config.errorHandler = (error, instance, info) => {
    if (previous) previous(error, instance, info)
    else console.error('[Kirieshka]', info, error)
  }
}
