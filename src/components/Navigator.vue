<script setup lang="ts">

import { DoorClosed, EllipsisVertical } from '@lucide/vue'
import {
    NavigationMenu,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu'
import { Toggle } from '@/components/ui/toggle'
import { onMounted, onUnmounted, ref } from 'vue';

interface MenuItems {
    label: string
    href: string
    onClick?:() => void
}

interface Props {
    items: MenuItems[]
    homeRoute?: string
}

withDefaults(defineProps<Props>(), {
    homeRoute: '/',
})

const viewMenu = ref<boolean>(true)

const handleResize = () => {
    if (window.innerWidth < 640) {
        viewMenu.value = false
    } else {
        viewMenu.value = true
    }
}

onMounted(() => {
    handleResize()
    window.removeEventListener('resize', handleResize)
})

onUnmounted(() => {
    handleResize()
    window.removeEventListener('resize', handleResize)
})

</script>

<template>
    <div>

        <nav v-if="viewMenu" class="extra-nav flex flex-col sm:flex-row justify-between px-3">
            <RouterLink :to="homeRoute">
                <DoorClosed class="icon-home"/>
            </RouterLink>

                <NavigationMenu>
                    <NavigationMenuList class="flex flex-col sm_flex-row">
                        <NavigationMenuItem v-for="item in items" :key="item.label">
                            <a :about="item.href" @click.prevent="item.onClick ? item.onClick() : null">
                                <NavigationMenuLink :class="[navigationMenuTriggerStyle(), 'text-mdtext-typo-yellow hover:text-typo-dark-orange transition-colors']">
                                </NavigationMenuLink>
                            </a>
                        </NavigationMenuItem>
                    </NavigationMenuList>
                </NavigationMenu>
        </nav>
    </div>
</template>

<style scoped>

</style>