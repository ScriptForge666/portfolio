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
import { toast } from 'vue-sonner'
import { Button } from '@/components/ui/button'
import { Mail, MessageCircle } from '@lucide/vue'

const { t } = useI18n()
const QQ = '3974142081'

const copyQQ = async () => {
  try {
    await navigator.clipboard.writeText(QQ)
    toast.success(t('contact.copied'))
  } catch {
    toast.error(t('contact.copyFailed', { qq: QQ }))
  }
}
</script>

<template>
  <section id="contact" class="mx-auto max-w-5xl px-4 py-16">
    <div class="mb-8 text-center">
      <h2 class="text-3xl font-bold tracking-tight">{{ t('nav.contact') }}</h2>
    </div>

    <div class="mt-7 flex flex-wrap justify-center gap-3">
      <Button as="a" href="mailto:scriptforge@outlook.com" variant="outline">
        <Mail class="size-4" />
        {{ t('contact.emailPlaceholder') }}
      </Button>
      <Button type="button" variant="outline" @click="copyQQ">
        <MessageCircle class="size-4" />
        {{ t('contact.qqPlaceholder', { qq: QQ }) }}
      </Button>
      <Button as="a" href="https://github.com/ScriptForge666" target="_blank" rel="noreferrer">
        <Icon icon="simple-icons:github" class="size-4" />
        GitHub
      </Button>
      <Button
        as="a"
        href="https://github.com/ScriptForge666?tab=repositories"
        variant="outline"
        target="_blank"
        rel="noreferrer"
      >
        {{ t('contact.viewWork') }}
      </Button>
    </div>
  </section>
</template>
