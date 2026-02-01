<script setup lang="ts">
import type { IGridItem } from '~/feature/grid'
import type { IWidgetProps } from '~/feature/widget/types'
import GridBoard from '~/feature/grid/components/grid.vue'
import Loader from '~/feature/widget/components/loader.vue'
// import type { GridStack } from 'gridstack'

const props = defineProps<IWidgetProps>()
// const gridContainer = useTemplateRef('grid-container')

const gridItems = ref<Array<IGridItem>>([])
watchEffect(() => {
  console.log(gridItems.value)
})

onMounted(async () => {
  // const el = document.getElementById('grid-main')!
  // await nextTick()
  // const gs = el.gridstack as GridStack
  // const el2 = gridContainer.value?.$el?.parentElement?.parentElement
  // console.log(el2)
  // console.log(el2.gridstack)
  // console.log(el2.gridstackNode)
  // gs.makeSubGrid(el2, gs.opts, undefined, false)
})
</script>

<!-- <template>
  <div ref="grid-container">
    <div />
  </div>
</template> -->
<template>
  <GridBoard
    ref="grid-container"
    v-model:items="gridItems"
    :columns="props.grid.w ?? 1"
    :rows="props.grid.h ?? 1"
    cell-size="14.8em"
    cell-margin="0.4em"
    :debug="true"
    class="grow"
  >
    <template #default="{ id, grid }">
      <Loader
        :id="id"
        :grid="grid"
      />
    </template>
  </GridBoard>
</template>
