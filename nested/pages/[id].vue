<script setup lang="ts">
import { useRoute } from 'vue-router';

const route = useRoute('/nested/[id]')
</script>
<template>
    <div>
        <h1>id: {{ route.params.id }}</h1>
    </div>
</template>
