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
import { ref, watchEffect } from 'vue'
import PageHeader from '@/components/PageHeader.vue'
import NavBar from './components/NavBar/NavBar.vue'
import MainContent from '@/components/MainContent.vue'
import BackToTop from '@/components/BackToTop.vue'
import PageFooter from '@/components/PageFooter.vue'
import type { Lang } from './type.ts'

const isShow = ref(false)
const lang = ref<Lang>('zh-CN')

const langData = ref<object>({})
watchEffect(async () => {
  langData.value = await import(`./lang/${lang.value}.json`)
})
</script>
<template>
  <PageHeader :title="langData?.title ?? 'Loading...'" :isShow="isShow" />
  <NavBar :langData="langData" />
  <MainContent :langData="langData" />
  <BackToTop />
  <PageFooter :langData="langData" />
</template>
