<script setup lang="ts">
import NavBarTemplate from './NavBarTemplate.vue'
import NavBarLeft from './NavBarLeft.vue'
import NavBarRight from './NavBarRight.vue'

defineProps<{
  langData: object
}>()
</script>
<template>
  <NavBarTemplate>
    <template #left> <NavBarLeft :langData="langData" /> </template>
    <template #right> <NavBarRight :langData="langData" /> </template>
  </NavBarTemplate>
</template>
