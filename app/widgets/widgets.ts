import { mapKeys } from 'es-toolkit'
import type { IWidgetResources } from '../feature/widget/types'

const widgetsRaw = import.meta.glob<IWidgetResources>(
  './*/preset.ts',
  { eager: true, import: 'widgetResources' },
)

const widgets = mapKeys(widgetsRaw, (_, fullPath) => fullPath.match(/^.\/([a-z-]+)\/preset\.ts$/)?.at(1) ?? fullPath)

export { widgets }
