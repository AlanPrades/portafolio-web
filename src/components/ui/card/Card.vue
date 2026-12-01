<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "cn"

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <div
    data-slot="card"
    :class="
      cn(
        ' text-card-foreground flex flex-col',
        props.class,
      )
    "
  >
    <slot />
  </div>
</template>
