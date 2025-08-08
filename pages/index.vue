<script setup lang="ts">
import Comp from '../components/Comp.vue'
</script>

<template>
  <Comp msg="Main page /" />
  <RouterLink to="/about">About</RouterLink>

  <iframe src="/nested/" />
</template>

<style scoped>
iframe {
  display: block;
  min-width: 360px;

  height: 720px;
}
</style>
