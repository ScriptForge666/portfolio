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
const props = defineProps<{
  langData: object
}>()
</script>
<template>
  <footer class="border-t py-6">
    <div class="container mx-auto px-4 text-center">
      <p class="text-sm text-muted-foreground">
        &copy; 2026 ScriptForge. Licensed under the Apache 2.0 License.
      </p>
    </div>
  </footer>
</template>
