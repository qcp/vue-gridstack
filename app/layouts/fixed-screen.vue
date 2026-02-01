<template>
  <div class="fixed-screen">
    <slot />
  </div>
</template>

<style scoped>
.fixed-screen {
  height: 100dvh;
  width: 100dvw;
  overflow: hidden;
}
</style>
