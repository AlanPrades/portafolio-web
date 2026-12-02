<script setup lang="ts">
    import {Wrench, Construction} from "@lucide/vue"

</script>

<template>
    <div class="Portfolio bg-typo-black min-h-screen w-full flex flex-col mx-auto">

        <div>
        <Construction class="size-20"/>
        </div>

        <div class="flex h-screen items-center justify-center text-typo-light-pink ">
            <Wrench class="size-18 m-1" />
            <h2 class=" text-4xl lg:text-6xl ">Esta página está bajo mantenimiento</h2>
            <Wrench class="size-18 m-1" />
        </div>


    </div>
</template>

<style scoped>

.Portfolio {
    font-family: Roboto, sans-serif;
}

</style>