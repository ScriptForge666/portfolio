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
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import 'vue-sonner/style.css'
import { Toaster } from '@/components/ui/sonner'
import PageHeader from '@/components/PageHeader.vue'
import NavBar from './components/NavBar/NavBar.vue'
import MainContent from '@/components/MainContent.vue'
import BackToTop from '@/components/BackToTop.vue'
import PageFooter from '@/components/PageFooter.vue'

const { t } = useI18n()

const isShow = ref(false)
</script>
<template>
  <PageHeader :title="t('meta.title')" :isShow="isShow" />
  <NavBar />
  <Toaster position="top-center" />
  <MainContent />
  <BackToTop />
  <PageFooter />
</template>
