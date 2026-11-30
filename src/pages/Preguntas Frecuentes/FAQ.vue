<script setup lang="ts">

import Navigator from '@/components/Navigator.vue';
import {DoorClosed, DoorOpen} from '@lucide/vue'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from '@/components/ui/navigation-menu'
import { ScrollToSection } from '@/utils/scrollToSection';

const menuItems = [
    {
        label: '',
        href: '#',
        onClick: () => ScrollToSection('#')
    }
]

</script>

<template>
    
    <div class="Page bg-typo-black min-h-screen w-full">
        <header class="relative bg-typo-light-yellow w-screen h-40">
            <a href="/" class="group size-10">
                <DoorClosed class="absolute size-10 m-2 group-hover:hidden text-typo-orange"/>
                <DoorOpen class="absolute hidden size-12 m-2 group-hover:block text-typo-dark-orange "/>
            </a>
            <h1 class="block text-6xl font-black text-typo-orange text-center pt-8 ">TypoPhobik</h1>
            <h2 class="text-2xl text-typo-dark-orange font-bold text-center pt-2">Preguntas Frecuentes</h2>
        </header>
    
        <div class="flex flex-col">

            <section class=" bg-typo-light-yellow/25 hidden  md:block w-[30%] xl:w-[20%] min-h-screen m-8  rounded-3xl  ">
                <h3 class="m-5 text-typo-light-pink"></h3>
            </section>
        
        </div>
    </div>
        
</template>



<style scoped>

.page {
  font-family: Roboto, sans-serif;
}

</style>