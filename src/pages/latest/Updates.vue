<script setup lang="ts">

    import { Button } from '@/components/ui/button';
    import { RouterLink } from 'vue-router';

</script>

<template>
    <div class="txt bg-typo-light-yellow min-h-screen w-full flex flex-col mx-auto">

        <header class= "bg-typo-black w-screen h-40 space-y-5">
            <h1 class="text-6xl text-typo-yellow font-black text-center pt-8">TypoPhobik</h1>
        
        <div class="flex justify-around">
          <Button variant="updates" class="mr-5 font-bold">
            <RouterLink to="/" class="text-[25px]">Sobre mí</RouterLink>
          </Button>

          <Button variant="updates" class="mr-5 font-bold">
            <RouterLink to="typophobik/Comisiones" class="text-[25px]">Comisiones</RouterLink>
          </Button>

          <Button class="mr-5 font-bold text-typo-yellow bg-typo-light-yellow hover:bg-typo-light-yellow">
            <Label class="text-[25px]">Lo último</Label>
          </Button>

          <Button variant="updates" class="mr-5 font-bold">
            <RouterLink to="/Portfolio" class="text-[25px]">Portfolio</RouterLink>
          </Button>
        </div>
        </header>

    </div>
</template>



<style scoped>

.txt {
    font-family: Roboto, sans-serif;
}

</style>