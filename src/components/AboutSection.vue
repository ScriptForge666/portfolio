<script setup lang="ts">
import { Button } from '@/components/ui/button'
import { ArrowRight, Mail } from '@lucide/vue'
</script>

<template>
  <section id="about" class="mx-auto max-w-5xl px-4 py-16">
    <div class="flex flex-col items-center gap-10 md:flex-row md:gap-16">
      <!-- 左：Logo -->
      <img src="/ScriptForge.png" alt="ScriptForge" class="w-56 shrink-0 md:w-72" />

      <!-- 右：文案 -->
      <div class="space-y-4 text-center md:text-left">
        <p class="text-sm text-muted-foreground">你好，我是</p>
        <h1 class="text-4xl font-bold tracking-tight">ScriptForge</h1>
        <p class="text-lg text-muted-foreground">把脚本锻造成工具。</p>

        <p class="leading-relaxed">
          一名热爱底层与工具开发的中学生。我用 C++ 写性能敏感的东西， 用 Python & Typescript &
          Powershell 做自动化，用 Vue 把想法做成能点开的页面。
        </p>

        <div class="flex justify-center gap-3 pt-2 md:justify-start">
          <Button as="a" href="#projects">
            查看项目
            <ArrowRight class="size-4" />
          </Button>
          <Button as="a" href="#contact" variant="outline">
            <Mail class="size-4" />
            联系我
          </Button>
        </div>
      </div>
    </div>
  </section>
</template>
