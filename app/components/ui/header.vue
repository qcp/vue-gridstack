<script setup lang="ts">
defineSlots<{
  actions(): VNode
}>()
</script>

<template>
  <div class="flex gap-2 items-center p-2 border-b-2 border-b-accented">
    <div>Title</div>
    <slot name="actions" />
    <div class="flex-grow" />
    <UiColorMode />
  </div>
</template>
