<script setup lang="ts">
import NavBarTemplate from './NavBarTemplate.vue'
import NavBarLeft from './NavBarLeft.vue'
import NavBarRight from './NavBarRight.vue'
</script>
<template>
  <NavBarTemplate>
    <template #left> <NavBarLeft /> </template>
    <template #right> <NavBarRight /> </template>
  </NavBarTemplate>
</template>
