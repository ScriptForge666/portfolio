<!--
   Copyright 2026 Scriptforge

   Licensed under the Apache License, Version 2.0 (the "License");
   you may not use this file except in compliance with the License.
   You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
-->
<script setup lang="ts">
import type { Component } from 'vue';
interface Link {
  icon: Component;
  name: string;
  href: string;
}
const props = defineProps<{
  title: Component;
  links: Link[];
}>();
</script>
<template>
  <nav
    class="sticky top-0 z-50 flex min-h-[60px] items-center justify-between border-b border-border px-6 py-4"
  >
    <component :is="props.title" />

    <div class="flex items-center gap-4">
      <a
        v-for="link in props.links"
        :key="link.href"
        :href="link.href"
        class="flex items-center gap-2"
      >
        <component :is="link.icon" />
        <span>{{ link.name }}</span>
      </a>
    </div>
  </nav>
</template>