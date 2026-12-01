<script setup lang="ts">

import { Card, CardContent } from '@/components/ui/card'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
import Autoplay from 'embla-carousel-autoplay'

interface Props {
    photos: string[]
    basePath: string
    autoplayDelay?: number
    loop?: boolean
    dragFree?: boolean
}

const props = withDefaults(defineProps<Props>(), {
    autoplayDelay: 2000,
    loop: true,
    dragFree: true
})


</script>

<template>
    <Carousel
        class="w-full max-w-md md:max-w-2xl lg:max-w-4xl"
        :opts="{
            dragFree: props.dragFree,
            loop: props.loop,
        }"
        :plugins="[Autoplay({
            delay: props.autoplayDelay,
        })]"
    >
        <CarouselContent>
            <CarouselItem v-for="(photo, index) in props.photos" :key="index">
                <div class="p-1 h-full">
                <Card class="border-none bg-transparent  h-full flex">
                    <CardContent class="p-0 h-full flex items-center justify-center">
                    <img
                        :src="`${props.basePath}/${photo}`"
                        class="max-h-[70vh] w-auto mx-auto object-contain"
                        :alt="`Imagen ${index + 1} de Commissions`"
                    >
                    </CardContent>
                </Card>
                </div>
            </CarouselItem>
        </CarouselContent>
        <CarouselPrevious class="hidden md:flex items-center text-white"/>
        <CarouselNext class="hidden md:flex items-center text-white"/>
    </Carousel>
</template>



<style scoped>

</style>