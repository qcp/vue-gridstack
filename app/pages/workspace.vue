<script setup lang="ts">
import type { IWidgetData, IWidgetId, IWidgetProps } from '~/feature/widget/types'
import GridBoard from '../feature/grid/components/grid.vue'
import Loader from '~/feature/widget/components/loader.vue'

definePageMeta({
  layout: 'fixed-screen',
})

const { createWidget } = useWidgetsStore()
const widgets = ref<Array<IWidgetProps>>([
  // { id: 'wr', grid: {} },
])

const del = (id: string) => {
  const idx = widgets.value.findIndex(w => w.id == id)
  widgets.value.splice(idx, 1)
}
const widgetsComp = ref<Map<IWidgetId, IWidgetData['component']>>(new Map([
  // ['wr', 'table']
]))

const newData = ref<IWidgetData>({ component: 'table' })
const add = async () => {
  const id = await createWidget(newData.value)
  widgets.value.push({ id, grid: {}, data: newData.value })
  widgetsComp.value.set(id, newData.value.component)
}
</script>

<template>
  <div class="h-full flex flex-col">
    <UiHeader>
      <template #actions>
        <UDrawer
          should-scale-background
          set-background-color-on-scale
          title="Add some widget"
          description="dfd"
        >
          <UButton
            label="Settings"
            color="neutral"
            variant="subtle"
            trailing-icon="i-lucide-settings"
          />

          <template #content>
            <div class="flex flex-col gap-2 p-2">
              <div
                v-for="widget in widgets"
                :key="widget.id"
                class="grid grid-cols-5 gap-2"
              >
                <UInput
                  v-model="widget.id"
                  disabled
                />
                <UInput
                  :model-value="widgetsComp.get(widget.id)"
                  disabled
                />
                <UBadge>{{ JSON.stringify(widget.grid) }}</UBadge>
                <UButton
                  color="warning"
                  @click="() => del(widget.id)"
                >
                  delete
                </UButton>
              </div>
              <div class="grid grid-cols-5 gap-2">
                <USelect
                  v-model="newData.component"
                  :items="['chart', 'table', 'container']"
                />
                <UButton
                  @click="() => add()"
                >
                  create
                </UButton>
              </div>
            </div>
          </template>
        </UDrawer>
      </template>
    </UiHeader>

    <div class="overflow-auto justify-items-center-safe h-full">
      <GridBoard
        id="grid-main"
        v-model:items="widgets"
        :columns="8"
        cell-size="14.8em"
        cell-margin="0.4em"
        class="grow"
      >
        <template #default="{ id, grid }">
          <Loader
            :id="id"
            :grid="grid"
          />
        </template>
      </GridBoard>
    </div>
  </div>
</template>
