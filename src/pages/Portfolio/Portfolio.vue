<script setup lang="ts">
    import {Wrench, Construction, DoorClosed, DoorOpen} from "@lucide/vue"
    import { RouterLink } from "vue-router";

</script>

<template>

    <div class="Portfolio relative bg-typo-black min-h-screen w-full flex flex-col mx-auto justify-center gap-4 md:gap-6 lg:gap-8">

        <a href="/" class="group fixed top-4 left-4 size-10 z-50 ">
            <DoorClosed class="absolute size-15 m-2 group-hover:hidden text-typo-light-pink" />
            <DoorOpen class="absolute hidden size-18 m-2 group-hover:block text-typo-yellow"
            />
        </a>

        <Construction class=" absolute left-1/2 -translate-x-1/2 top-1/5 md:top-1/8 lg:top-1/12 text-typo-yellow size-40 md:size-50 lg:size-58 transition-all duration-300"/>
        
        <div class="flex items-center w-fit max-w-full mx-auto  gap-1 px-4 md:px-6 text-typo-yellow ">
            <Wrench class="size-8 md:size-12 lg:size-18 shrink-0 transition-all duration-200" />
            <h2 class="text-3xl font-bold md:text-4xl lg:text-6xl text-center max-w-xs md:max-w-md lg:max-w-3xl text-typo-light-yellow transition-all duration-200">
            Esta página está bajo mantenimiento</h2>
            <Wrench class="size-8 md:size-12 lg:size-18 shrink-0 transition-all duration-200" />
        </div>

        <p class="text-[16px] md:text-2xl max-w-xl px-4 mx-auto mt-2 text-typo-light-pink text-center transition-all duration-200">
            Mi Portfolio todavía sigue en desarollo. 
            Pero, si te interesa ver mi arte puedes visitar mis redes sociales 
            <RouterLink to="/Updates" class="inline-block text-typo-yellow font-bold underline hover:scale-115 hover:text-typo">aquí</RouterLink>.
        </p>

        <footer class="fixed bottom-0  ml-5 mb-5 leading-tight">
            <div class="flex flex-col items-start">
                <strong class="text-typo-yellow"> Todos los derechos reservados </strong>
                <small class="text-gray-500"> Esta página web fue hecha por Alan "TypoPhobik" Prades</small>
            </div>
        </footer>


    </div>
</template>

<style scoped>

.Portfolio {
    font-family: Roboto, sans-serif;
    background-image: 
        linear-gradient(rgba(0, 0, 0, 0.7)),
        url("../images/Portfolio/FondoTypo.jpg");
    background-size:cover;
    background-position: center;
}

</style>