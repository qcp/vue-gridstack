<!-- eslint-disable vue/multi-word-component-names -->
<script setup lang="ts">
import type { GSInjectSlot } from '../utils'

const props = defineProps<{
  id: string
}>()

defineSlots<{ default: GSInjectSlot }>()

console.log('card', props.id)
</script>

<template>
  <slot
    :id="props.id"
    :grid="{}"
  />
</template>
