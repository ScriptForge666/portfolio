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
<script setup lang="ts"></script>
<template>
  <nav
    class="sticky top-0 z-50 flex min-h-15 items-center justify-between border-b border-border bg-background/80 px-6 py-4 backdrop-blur supports-backdrop-filter:bg-background/60"
  >
    <div class="flex min-w-0 flex-1 items-center gap-6">
      <slot name="left"></slot>
    </div>

    <div class="flex shrink-0 items-center gap-2">
      <slot name="right"></slot>
    </div>
  </nav>
</template>
