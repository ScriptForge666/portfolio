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
import type { Component } from 'vue'
import { Boxes, Layers, Send, User } from '@lucide/vue'

interface NavbarLink {
  label: string
  href: string
  icon: Component
}

const links: NavbarLink[] = [
  { label: '关于我', href: '#about', icon: User },
  { label: '核心项目', href: '#projects', icon: Boxes },
  { label: '技术栈', href: '#skills', icon: Layers },
  { label: '联系方式', href: '#contact', icon: Send },
]
</script>
<template>
  <ul class="flex items-center gap-1 overflow-x-auto">
    <li v-for="link in links" :key="link.href">
      <a
        :href="link.href"
        class="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium whitespace-nowrap text-foreground/80 transition-colors hover:bg-accent hover:text-accent-foreground"
      >
        <component :is="link.icon" :size="16" />
        <span class="hidden sm:inline">{{ link.label }}</span>
      </a>
    </li>
  </ul>
</template>
