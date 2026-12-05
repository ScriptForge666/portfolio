<script setup lang="ts">
import { ref } from 'vue';
import Header from '@/components/Header.vue';

const title = ref('ScriptForge | 我的个人主页');
const isShow = ref(false);
</script>
<template>
  <Header :title="title" :isShow="isShow" />
</template>