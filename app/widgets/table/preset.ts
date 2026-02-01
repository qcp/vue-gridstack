import { defineAsyncComponent } from 'vue'
import type { IWidgetResources, IWidgetMetadata } from '../../feature/widget/types'

export const widgetMetadata: IWidgetMetadata = {
  name: 'Group of widgets',
  description: 'You can group any widget',
}

export const widgetResources: IWidgetResources = {
  content: defineAsyncComponent(() => import('./content.vue')),
}
