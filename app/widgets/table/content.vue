<script setup lang="ts">
import Widget from '~/feature/widget/components/widget.vue'
import type { IWidgetProps } from '../../feature/widget/types'

const props = defineProps<IWidgetProps>()
</script>

<template>
  <Widget>
    <div>
      It's a table: {{ props.id }} / {{ props.grid }}
    </div>
  </Widget>
</template>
