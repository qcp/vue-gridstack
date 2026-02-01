import type { defineAsyncComponent } from 'vue'
import type { Flavor } from '~/shared/types/utility'

export type IWidgetId = Flavor<string, 'widget-id'>

export type IWidgetData = {
  component: string
}
export type IWidgetGrid = { x?: number, y?: number, h?: number, w?: number }

export type IWidgetProps = {
  id: IWidgetId
  grid: IWidgetGrid
  data: IWidgetData
}

export type IWidgetSizeConfig = {
  defaultSize: [x: number, y: number]
  availableSizes: Array<[x: number, y: number]>
}

export type IWidgetMetadata = {
  name: string
  description: string
}

export type IWidgetResources = {
  content: ReturnType<typeof defineAsyncComponent<Component<IWidgetProps>>>
}
