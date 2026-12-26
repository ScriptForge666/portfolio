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
import { useI18n } from 'vue-i18n'
import { Button } from '@/components/ui/button'
import { ArrowRight, Mail } from '@lucide/vue'

const { t } = useI18n()
</script>

<template>
  <section id="about" class="mx-auto max-w-5xl px-4 py-16">
    <div class="flex flex-col items-center gap-10 md:flex-row md:gap-16">
      <!-- 左：Logo -->
      <img src="/ScriptForge666.png" alt="ScriptForge666" class="w-56 shrink-0 md:w-72" />

      <!-- 右：文案 -->
      <div class="space-y-4 text-center md:text-left">
        <p class="text-sm text-muted-foreground">{{ t('hero.greeting') }}</p>
        <h1 class="text-4xl font-bold tracking-tight">ScriptForge666</h1>
        <p class="text-lg text-muted-foreground">{{ t('hero.slogan') }}</p>
        <p class="leading-relaxed">{{ t('hero.intro') }}</p>

        <div class="flex justify-center gap-3 pt-2 md:justify-start">
          <Button as="a" href="#projects">
            {{ t('hero.viewProjects') }}
            <ArrowRight class="size-4" />
          </Button>
          <Button as="a" href="#contact" variant="outline">
            <Mail class="size-4" />
            {{ t('hero.contactMe') }}
          </Button>
        </div>
      </div>
    </div>
  </section>
</template>
