<script setup lang="ts">
import Widget from '~/feature/widget/components/widget.vue'
import type { IWidgetProps } from '../../feature/widget/types'

const props = defineProps<IWidgetProps>()

onMounted(() => {
  console.log('chart mounted')
})
onUnmounted(() => {
  console.log('chart unmounted')
})
</script>

<template>
  <Widget>
    <div>
      It's a chart: {{ props.id }} / {{ props.grid }}
    </div>
  </Widget>
</template>
