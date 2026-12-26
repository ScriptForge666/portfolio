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
import { ref, onMounted, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { Languages, Moon, Sun } from '@lucide/vue'
import { Icon } from '@iconify/vue'
import { Button } from '@/components/ui/button'
import { getCookie, setCookie } from '@/lib/cookie'

const { t, locale } = useI18n()

const isDark = ref(document.documentElement.classList.contains('dark'))

function applyTheme(dark: boolean) {
  isDark.value = dark
  document.documentElement.classList.toggle('dark', dark)
}

function toggleTheme() {
  applyTheme(!isDark.value)
  setCookie('theme', isDark.value ? 'dark' : 'light')
}

function toggleLang() {
  locale.value = locale.value === 'zh-CN' ? 'en' : 'zh-CN'
  setCookie('lang', locale.value)
}

// 系统主题变化时自动跟随，手动选过则不跟随
const media = window.matchMedia('(prefers-color-scheme: dark)')

function onSystemChange(e: MediaQueryListEvent) {
  if (!getCookie('theme')) applyTheme(e.matches)
}

onMounted(() => media.addEventListener('change', onSystemChange))
onUnmounted(() => media.removeEventListener('change', onSystemChange))
</script>

<template>
  <Button variant="ghost" size="icon" as-child>
    <a href="https://github.com/ScriptForge666" aria-label="GitHub">
      <Icon icon="simple-icons:github" />
    </a>
  </Button>
  <Button variant="ghost" size="icon" :aria-label="t('lang.switch')" @click="toggleLang">
    <Languages />
  </Button>
  <Button
    variant="ghost"
    size="icon"
    :aria-label="isDark ? t('theme.toLight') : t('theme.toDark')"
    @click="toggleTheme"
  >
    <Sun v-if="isDark" />
    <Moon v-else />
  </Button>
</template>
