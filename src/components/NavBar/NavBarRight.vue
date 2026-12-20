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
import { ref } from 'vue'
import { Moon, Sun } from '@lucide/vue'
import { Icon } from '@iconify/vue'
import { Button } from '@/components/ui/button'

const props = defineProps<{
  langData: object
}>()

const isDark = ref(document.documentElement.classList.contains('dark'))

function toggleTheme() {
  isDark.value = !isDark.value
  document.documentElement.classList.toggle('dark', isDark.value)
}
</script>
<template>
  <Button variant="ghost" aria-label="GitHub" as-child>
    <a href="https://github.com/ScriptForge666">
      <Icon icon="simple-icons:github" />
    </a>
  </Button>
  <Button
    variant="ghost"
    size="icon"
    :aria-label="isDark ? '切换到浅色模式' : '切换到深色模式'"
    @click="toggleTheme"
  >
    <Sun v-if="isDark" />
    <Moon v-else />
  </Button>
</template>
