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
import { ref, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'

interface Repo {
  id: number
  name: string
  description: string | null
  html_url: string
  language: string | null
  stargazers_count: number
  fork: boolean
  archived: boolean
  pushed_at: string
}

const USER = 'ScriptForge666'
const { t } = useI18n()

const repos = ref<Repo[]>([])
const status = ref<'loading' | 'ok' | 'error'>('loading')

onMounted(async () => {
  try {
    const res = await fetch(`https://api.github.com/users/${USER}/repos?sort=pushed&per_page=100`)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const data: Repo[] = await res.json()

    // 去掉 fork 和已归档的仓库，只取最近更新的 6 个
    repos.value = data.filter((r) => !r.fork && !r.archived).slice(0, 6)
    status.value = 'ok'
  } catch {
    status.value = 'error'
  }
})
</script>

<template>
  <section id="projects" class="container mx-auto px-4 py-8">
    <p v-if="status === 'loading'" class="text-muted-foreground">
      {{ t('projects.loading') }}
    </p>

    <p v-else-if="status === 'error'" class="text-muted-foreground">
      <a :href="`https://github.com/${USER}?tab=repositories`" class="underline">
        {{ t('projects.error') }}
      </a>
    </p>

    <ul v-else class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <li v-for="repo in repos" :key="repo.id">
        <a
          :href="repo.html_url"
          target="_blank"
          rel="noopener noreferrer"
          class="flex h-full flex-col gap-2 rounded-2xl border p-6 transition-colors hover:bg-accent"
        >
          <h3 class="font-semibold break-words">{{ repo.name }}</h3>
          <p class="text-sm text-muted-foreground">{{ repo.description }}</p>
          <p class="mt-auto flex gap-4 pt-2 text-xs text-muted-foreground">
            <span v-if="repo.language">{{ repo.language }}</span>
            <span>★ {{ repo.stargazers_count }}</span>
          </p>
        </a>
      </li>
    </ul>
  </section>
</template>
