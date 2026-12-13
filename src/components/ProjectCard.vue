<script setup lang="ts">
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { SquareArrowUpRight } from '@lucide/vue'

defineProps<{
  title: string
  description: string
  image?: string
  href?: string
}>()
</script>

<template>
  <Card
    class="overflow-hidden rounded-3xl transition-transform hover:-translate-y-1"
    :class="{ 'pt-0': image }"
  >
    <img v-if="image" :src="image" :alt="title" class="aspect-video w-full object-cover" />
    <CardHeader>
      <CardTitle>{{ title }}</CardTitle>
      <CardDescription>{{ description }}</CardDescription>
    </CardHeader>
    <CardContent>
      <slot />
    </CardContent>
    <CardFooter v-if="href">
      <a
        :href="href"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex items-center gap-2 text-sm hover:underline"
      >
        查看详情
        <SquareArrowUpRight class="size-4" />
      </a>
    </CardFooter>
  </Card>
</template>
