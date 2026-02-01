<!-- eslint-disable vue/multi-word-component-names -->
<script setup lang="ts">
import type { GSInjectSlot, IGridItem, IGridItemId, IGridItemPosition } from '../utils'
import GridWrapper from './wrapper.vue'
import type { GridStackNode, GridStackOptions } from 'gridstack'

const props = defineProps<{
  columns: number
  rows?: number
  cellSize: `${number}em`
  cellMargin: `${number}em`
  debug?: boolean
}>()

const widgets = defineModel<Array<IGridItem>>('items', { required: true })

defineSlots<{ default: GSInjectSlot }>()

const gridItems = computed<Array<GridStackNode>>({
  get() {
    return widgets.value.map(({ id, grid }) => ({ id, ...grid }))
  },
  set(value) {
    widgets.value = value.map(({ id, x, y, h, w }) => ({
      id: id!,
      grid: { x, y, h, w },
    }))
  },
})

const gridPosition = computed(() => widgets.value.reduce(
  (acc, a) => ({ ...acc, [a.id]: a.grid }),
  {} as Record<IGridItemId, IGridItemPosition>),
)

const options = computed<GridStackOptions>(() => ({
  handle: '.card-handler',
  column: props.columns,
  cellHeight: props.cellSize,
  margin: props.cellMargin,
  row: props.rows,
  lazyLoad: true,
  float: true,
  acceptWidgets: true,
  subGridDynamic: true,
}))
</script>

<template>
  <GridWrapper
    v-model:items="gridItems"
    :options="options"
    :debug="props.debug"
  >
    <template #default="{ id }">
      <slot
        :id="id"
        :grid="gridPosition[id] ?? {}"
      />
    </template>
  </GridWrapper>
</template>

<style scoped>

</style>
