<!-- eslint-disable vue/multi-word-component-names -->
<script setup lang="ts">
</script>

<template>
  <div class="h-full w-full border rounded-sm border-accented overflow-hidden bg-elevated">
    <div class="card-handler">
      dddd
    </div>
    <slot />
  </div>
</template>

<style scoped>
.card-handler {
  background-color: white;
  border-radius: 1em;
  align-items: center;
  width: 10em;
}
</style>
