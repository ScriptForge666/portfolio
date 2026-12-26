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
import { ref, onMounted, onUnmounted, nextTick } from 'vue'
import { useI18n } from 'vue-i18n'
import { Menu } from '@lucide/vue'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { NavbarLinks } from './navbar.data'

type LayoutMode = 'full' | 'icons' | 'dropdown'

const { t } = useI18n()

const container = ref<HTMLElement | null>(null)
const fullMeasure = ref<HTMLElement | null>(null)
const iconMeasure = ref<HTMLElement | null>(null)

const mode = ref<LayoutMode>('dropdown')

let observer: ResizeObserver | undefined

function measure() {
  const element = container.value
  const full = fullMeasure.value
  const icons = iconMeasure.value

  if (!element || !full || !icons) return

  // 容器实际可用宽度
  const availableWidth = element.clientWidth

  // 两种布局所需要的实际宽度
  const fullWidth = full.getBoundingClientRect().width
  const iconWidth = icons.getBoundingClientRect().width

  // 根据实际空间选择布局
  if (fullWidth <= availableWidth) {
    mode.value = 'full'
  } else if (iconWidth <= availableWidth) {
    mode.value = 'icons'
  } else {
    mode.value = 'dropdown'
  }
}

onMounted(async () => {
  await nextTick()

  measure()

  observer = new ResizeObserver(() => {
    measure()
  })

  // 同时监听测量列表尺寸变化，例如字体加载、切换语言
  for (const el of [container.value, fullMeasure.value, iconMeasure.value]) {
    if (el) observer.observe(el)
  }
})

onUnmounted(() => {
  observer?.disconnect()
})
</script>

<template>
  <div ref="container" class="relative min-w-0 flex-1">
    <!-- 隐藏的测量区域：裁剪掉，避免撑出横向滚动条 -->
    <div
      aria-hidden="true"
      class="pointer-events-none invisible absolute inset-x-0 top-0 h-0 overflow-hidden"
    >
      <!-- 完整导航 -->
      <ul ref="fullMeasure" class="flex w-max items-center gap-1">
        <li v-for="link in NavbarLinks" :key="link.id">
          <span
            class="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium whitespace-nowrap"
          >
            <component :is="link.icon" :size="16" />
            {{ t(link.label) }}
          </span>
        </li>
      </ul>

      <!-- 仅图标 -->
      <ul ref="iconMeasure" class="flex w-max items-center gap-1">
        <li v-for="link in NavbarLinks" :key="link.id">
          <span
            class="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium whitespace-nowrap"
          >
            <component :is="link.icon" :size="16" />
          </span>
        </li>
      </ul>
    </div>

    <!-- 完整导航 -->
    <ul v-if="mode === 'full'" class="flex items-center gap-1">
      <li v-for="link in NavbarLinks" :key="link.id">
        <a
          :href="link.href"
          class="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium whitespace-nowrap text-foreground/80 transition-colors hover:bg-accent hover:text-accent-foreground"
        >
          <component :is="link.icon" :size="16" />
          <span>{{ t(link.label) }}</span>
        </a>
      </li>
    </ul>

    <!-- 仅图标导航 -->
    <ul v-else-if="mode === 'icons'" class="flex items-center gap-1">
      <li v-for="link in NavbarLinks" :key="link.id">
        <a
          :href="link.href"
          :aria-label="t(link.label)"
          class="group relative flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium whitespace-nowrap text-foreground/80 transition-colors hover:bg-accent hover:text-accent-foreground"
        >
          <component :is="link.icon" :size="16" />

          <!-- 悬停或键盘聚焦时显示 Label -->
          <span
            class="pointer-events-none absolute left-1/2 top-full z-50 mt-2 -translate-x-1/2 rounded-md bg-popover px-2.5 py-1.5 text-xs text-popover-foreground opacity-0 shadow-md transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
          >
            {{ t(link.label) }}
          </span>
        </a>
      </li>
    </ul>

    <!-- 折叠菜单 -->
    <DropdownMenu v-else>
      <DropdownMenuTrigger as-child>
        <button
          type="button"
          class="flex items-center justify-center rounded-lg p-2 text-foreground/80 transition-colors hover:bg-accent hover:text-accent-foreground"
          :aria-label="t('menu.open')"
        >
          <Menu :size="20" />
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="start" class="w-48">
        <DropdownMenuItem v-for="link in NavbarLinks" :key="link.id" as-child>
          <a :href="link.href" class="flex items-center gap-2">
            <component :is="link.icon" :size="16" />
            <span>{{ t(link.label) }}</span>
          </a>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  </div>
</template>
