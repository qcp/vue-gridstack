<!-- eslint-disable vue/multi-word-component-names -->
<script setup lang="ts">
import { GridStack } from 'gridstack'
import type { GridStackDroppedHandler, GridStackNode, GridStackNodesHandler, GridStackOptions } from 'gridstack'
import 'gridstack/dist/gridstack.min.css'
import { gridUtils, type GSInjectSlot } from '../utils'

// @see app/assets/square.svg
const props = defineProps<{
  options: GridStackOptions
  items: Array<GridStackNode>
  debug?: boolean
}>()

const emit = defineEmits<{
  (e: 'update:items', items: Array<GridStackNode>): void
}>()

const slots = defineSlots<{ default: GSInjectSlot }>()

function log(message: string) {
  if (props.debug) {
    console.debug('GRID:', message)
  }
}

// GridStack instance
let grid: GridStack | null = null
const gridContainer = useTemplateRef('grid-container')

const emitUpdate = () => {
  if (!grid)
    throw new Error(`GRID: Grid doesn't initialized`)

  const gridState = grid.save(false)
  if (!Array.isArray(gridState)) {
    throw new Error(`GRID: Grid save broked by validation object type`)
  }

  emit('update:items', gridState)
  log(`update`)
}

const onGridAdded: GridStackNodesHandler = (_, items) => {
  log(`added ${items.map(a => a.id)}`)
  emitUpdate()
}
const onGridDropped: GridStackDroppedHandler = (_, prev, next) => {
  log(`dropped ${next.id}`)
  emitUpdate()
}
const onGridChange: GridStackNodesHandler = (_, items) => {
  log(`change ${items.map(a => a.id)}`)
  emitUpdate()
}
const onGridRemoved: GridStackNodesHandler = (_, items) => {
  for (const item of items) {
    gridUtils.gridDelete(item)
  }
  emitUpdate()
  log(`removed ${items.map(a => a.id)}`)
}

const syncGridItems = (items: Array<GridStackNode>) => {
  if (!grid)
    throw new Error(`GRID: Grid doesn't initialized`)

  grid.load(items)
  log(`Grid synced`)
}

watch(
  () => JSON.stringify(props.items),
  () => syncGridItems(props.items),
)

onMounted(() => {
  if (!gridContainer.value)
    throw new Error(`GRID: There are no container to init`)

  gridUtils.provideSlotViaHtml(gridContainer.value, slots.default)

  grid = GridStack.init(
    props.options,
    gridContainer.value,
  )

  grid.on('added', onGridAdded)
  grid.on('dropped', onGridDropped)
  grid.on('change', onGridChange)
  grid.on('removed', onGridRemoved)

  log(`Grid initialized`)

  syncGridItems(props.items)
  // emitUpdate() //TODO really need?
})
watch(() => JSON.stringify(props.options),
  () => {
    if (!grid)
      throw new Error(`GRID: Grid doesn't initialized`)

    grid.updateOptions(props.options)
  },
)

onBeforeUnmount(() => {
  log(`Grid unmount`)
  if (grid)
    grid.destroy()
})

// defineExpose({
//   makeSubGrid: grid!.makeSubGrid,
// })
</script>

<template>
  <div
    ref="grid-container"
    class="grid-stack"
    :style="{ '--grid-columns': props.options.column }"
  />
</template>

<style scoped>
.grid-stack {
  width: calc(var(--gs-cell-height) * var(--grid-columns));
  background-image: url('~/assets/square.svg');
  background-size: calc(var(--gs-cell-height));
}
</style>
