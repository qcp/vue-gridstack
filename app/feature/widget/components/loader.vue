<!-- eslint-disable vue/multi-word-component-names -->
<script setup lang="ts">
import type { IGridItem } from '~/feature/grid'
import { widgets } from '~/widgets/widgets'
import type { IWidgetData } from '~/feature/widget/types'

const { getWidget } = useWidgetsStore()

type IProps = {
  id: IGridItem['id']
  grid: IGridItem['grid']
}

const props = defineProps<IProps>()
defineSlots<{ default(props: { data: IWidgetData }): VNode }>()

const { state: widgetData, isLoading } = useAsyncState(
  async () => {
    return await getWidget(props.id)
  },
  null,
  {},
)

onMounted(() => {
  console.log(`Widget ${props.id} mounted`)
})
</script>

<template>
  <template v-if="widgetData">
    <suspense>
      <component
        :is="widgets[widgetData.component]?.content"
        :id="props.id"
        :grid="props.grid"
        :data="widgetData"
      />
      <template #fallback>
        <div>blya | {{ JSON.stringify(grid) }}</div>
      </template>
    </suspense>
  </template>
  <div v-else-if="isLoading">
    Loading...
  </div>
  <div v-else>
    Error...
  </div>
</template>
