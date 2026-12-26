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
import type { HTMLAttributes } from 'vue'
import { onMounted, onUnmounted, ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { ArrowUp } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const { t } = useI18n()

const props = withDefaults(
  defineProps<{
    /** 不传则自动取一个视口高度 */
    threshold?: number
    label?: string
    behavior?: ScrollBehavior
    class?: HTMLAttributes['class']
  }>(),
  {
    behavior: 'smooth',
  },
)

const displayLabel = computed(() => props.label ?? t('backToTop'))

const visible = ref(false)
let scroller: Element | null = null

function limit() {
  return props.threshold ?? window.innerHeight * 0.3
}

function onScroll(e: Event) {
  const el = e.target === document ? document.scrollingElement : (e.target as Element)

  if (!(el instanceof Element)) return

  // 只关心页面主滚动区，忽略代码块、文本框之类的小滚动区
  const isMain = el === document.scrollingElement || el.clientHeight >= window.innerHeight * 0.5

  if (!isMain) return

  scroller = el
  visible.value = el.scrollTop > limit()
}

function backToTop() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const el = scroller ?? document.scrollingElement
  el?.scrollTo({
    top: 0,
    behavior: reduce ? 'auto' : props.behavior,
  })
}

onMounted(() => {
  // scroll 事件不冒泡，用捕获才能收到容器内的滚动
  window.addEventListener('scroll', onScroll, {
    capture: true,
    passive: true,
  })
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll, {
    capture: true,
  })
})
</script>
<template>
  <Transition
    enter-active-class="transition duration-200"
    enter-from-class="opacity-0 translate-y-2"
    leave-active-class="transition duration-200"
    leave-to-class="opacity-0 translate-y-2"
  >
    <Button
      v-if="visible"
      variant="outline"
      size="icon"
      :class="cn('fixed bottom-6 right-6 z-40 rounded-full shadow-md', props.class)"
      :aria-label="displayLabel"
      :title="displayLabel"
      @click="backToTop"
    >
      <slot>
        <ArrowUp class="size-4" />
      </slot>
    </Button>
  </Transition>
</template>
