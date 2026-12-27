<!--
   Copyright 2026 ScriptForge666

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
import { Icon } from '@iconify/vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const groups = [
  {
    titleKey: 'skills.languages',
    items: [
      { name: 'C++', icon: 'simple-icons:cplusplus' },
      { name: 'Python', icon: 'simple-icons:python' },
      { name: 'TypeScript', icon: 'simple-icons:typescript' },
      { name: 'PowerShell', icon: 'simple-icons:powershell' },
    ],
  },
  {
    titleKey: 'skills.web',
    items: [
      { name: 'Vue', icon: 'simple-icons:vuedotjs' },
      { name: 'Vite', icon: 'simple-icons:vite' },
      { name: 'Tailwind CSS', icon: 'simple-icons:tailwindcss' },
    ],
  },
  {
    titleKey: 'skills.tools',
    items: [
      { name: 'Git', icon: 'simple-icons:git' },
      { name: 'GitHub', icon: 'simple-icons:github' },
      { name: 'Cloudflare', icon: 'simple-icons:cloudflare' },
    ],
  },
]
</script>

<template>
  <section id="skills" class="mx-auto max-w-5xl px-4 py-16">
    <div class="mb-8 text-center">
      <p class="mb-2 text-sm font-medium text-primary">{{ t('skills.eyebrow') }}</p>
      <h2 class="text-3xl font-bold tracking-tight">{{ t('nav.skills') }}</h2>
      <p class="mx-auto mt-3 max-w-2xl text-muted-foreground">{{ t('skills.description') }}</p>
    </div>

    <div class="grid gap-4 md:grid-cols-3">
      <article
        v-for="group in groups"
        :key="group.titleKey"
        class="rounded-2xl border bg-card p-6"
      >
        <h3 class="mb-5 font-semibold">{{ t(group.titleKey) }}</h3>
        <ul class="grid gap-3">
          <li
            v-for="item in group.items"
            :key="item.name"
            class="flex items-center gap-3 rounded-xl bg-accent/50 px-3 py-2.5"
          >
            <Icon :icon="item.icon" class="size-5 shrink-0 text-primary" />
            <span class="text-sm font-medium">{{ item.name }}</span>
          </li>
        </ul>
      </article>
    </div>
  </section>
</template>
