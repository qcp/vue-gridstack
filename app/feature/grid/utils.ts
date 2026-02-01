import type { GridStackNode, GridStackPosition, GridStackWidget } from 'gridstack'
import { render } from 'vue'
import Card from './components/card.vue'
import type { Flavor } from '~/shared/types/utility'

export type IGridItemId = Flavor<string, 'grid-item-id'>
export type IGridItemPosition = GridStackPosition
export type IGridItem = {
  id: IGridItemId
  grid: IGridItemPosition
}

export type GSInjectSlot = (props: { id: IGridItemId, grid: IGridItemPosition }) => VNode
export const GsInjectSlotKey = Symbol()

// Workaround for https://github.com/gridstack/gridstack.js/issues/2937
const provideSlotViaHtml = (rootElement: Element | null, slot: GSInjectSlot) => {
  if (!rootElement)
    throw new Error('TBD')

  // @ts-expect-error bupass vue render hierarchy
  rootElement[GsInjectSlotKey] = slot
}

const injectSlotViaHtml = (nestedElement: Element) => {
  const rootElement = nestedElement.closest('.grid-stack')
  if (!rootElement)
    throw new Error('TBD')

  // @ts-expect-error bupass vue render hierarchy
  const slot = rootElement[GsInjectSlotKey] as GSInjectSlot

  if (!slot)
    throw new Error('TBD')

  return slot
}

const gridRenderer = (el: HTMLElement, item: GridStackWidget) => {
  // el: HTMLElement div.grid-stack-item-content
  const id = item.id ?? crypto.randomUUID()

  const slot = injectSlotViaHtml(el)

  render(h(Card, { id }, { default: slot }), el)
  console.debug(`GRID: render ${id}`)
}

const gridDelete = (item: GridStackNode) => {
  // el: HTMLElement div.grid-stack-item

  // Need to find mounted node, otherwise vue doesn't unmount it
  const el = item.el?.getElementsByClassName('grid-stack-item-content').item(0)

  console.log('main', item.grid)
  console.log('sub', item.subGrid)
  if (!el)
    throw new Error('TBD')
  // Coudnt figure out when it's deleted or drop to other grid
  // render(null, el)
}

export const pluginUtils = {
  gridRenderer,
}

export const gridUtils = {
  gridDelete,
  provideSlotViaHtml,
}
