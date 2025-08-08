<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRouter } from 'vue-router';
const id = ref('')
const router = useRouter()
watch(id, (id) => {
  id ? router.push({
    name: '/nested/[id]',
    params: { id },
  }) : router.push({
    name: '/nested/',
  })
})
</script>

<template>
  <h1>Nested Page</h1>
  <section>
    <input v-model="id"></input>
  </section>
  <RouterView />
</template>


<style scoped>
h1 {
  color: #333;
}

router-link {
  display: inline-block;
  margin-right: 10px;
  color: #42b983;
  text-decoration: none;
}
</style>