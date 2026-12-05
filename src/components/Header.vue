<script setup lang="ts">
import { watchEffect } from 'vue';
const props = defineProps<{
    title: string
    isShow: boolean
}>();

watchEffect(() => {
  document.title = props.title;
});

</script>
<template>
  <h1 v-if="props.isShow" class="text-center text-2xl font-bold my-4 text-primary">{{ props.title }}</h1>
</template>