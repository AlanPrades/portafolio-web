<script setup lang="ts">

    import { Button } from '@/components/ui/button';
    import { RouterLink } from 'vue-router';
    import {LetterX, CircleLetterT, Camera, Mail} from "@lucide/vue"
    import {
        Card,
        CardContent,
        CardHeader,
    } from '@/components/ui/card'
    import { ref } from 'vue';

    const commissionsOpen = ref(false) 
    const updates = [                   //HACER UNA PESTAÑA APARTE
        {date: '31 dic 2026', title: 'Sorteo Navideño', text:'Los 5 primeros en contactarme en contactarme con su nickname, un OC propio y una buena referencia, ganará una comisión completamente gratuita. VENGA CORRER CORRER'},
        {date: '02 dic 2026', title: 'Nueva web', text:'¡Estrenando página!'},
    ]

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
                <Label class="text-[25px]">Redes Sociales</Label>
            </Button>

            <Button variant="updates" class="mr-5 font-bold">
                <RouterLink to="/Portfolio" class="text-[25px]">Portfolio</RouterLink>
            </Button>
            </div>
        </header>

        <main class="flex flex-row">

            <section class="order-2 w-[75%] lg:w-[88%] min-h-screen flex flex-col ">
                <Card class="w-fit min-h-16 min-w-70 p-4 m-10 md:m-10 bg-typo-yellow border-none rounded-3xl shadow-xl shadow-typo-black/30 text-typo-light-yellow justify-center text-[25px]">
                    <CardHeader class="space-y-3">
                        <div class="flex items-center justify-between">
                            <span class=" inline-flex items-center gap-2 font-bold">
                                <span 
                                    class="h-5 w-5 rounded-full" 
                                    :class="commissionsOpen ? 'bg-green-700 animate-pulse' : 'bg-red-600'">
                                </span>
                                {{commissionsOpen ? 'Comisiones Abiertas':'Comisiones Cerradas'}}
                            </span>
                        </div>
                    </CardHeader>
                    <CardContent class="space-y-4">
                        <p class="text-[20px] text-typo-dark-orange" v-if="commissionsOpen">
                            ¡Estoy aceptando nuevos encargos!
                        </p>
                        <p class="text-[20px] text-typo-dark-orange" v-else>
                            Todos los huecos están cubiertos. ¡Sígueme en redes para enterarte de la próxima apertura!
                        </p>
                        <p class="text-[15px] text-typo-dark-orange">
                            *¡Puedes pedirlo en <RouterLink to="/typophobik/comisiones" class="font-black underline">Comisiones</RouterLink>, o contactarme en cualquiera de mis redes!
                        </p>
                    </CardContent >
                </Card>

                <div class="rounded-3xl p-8 text-left">
                    <h2 class="text-3xl font-bold text-typo-orange mb-4">Novedades</h2>
                
                    <ul class="space-y-4">
                        <li
                            v-for="n in updates"
                            :key="n.date + n.title"
                            class=" bg-typo-yellow pl-5 rounded-3xl p-2"
                        >
                            <p class="text-typo-dark-orange text-[18px] font-semibold">{{ n.date }}</p>
                            <p class="text-typo-light-yellow text-[22px] font-bold">{{ n.title }}</p>
                            <p class="text-typo-light-yellow text-[18px]">{{ n.text }}</p>
                        </li>
                    </ul>
                </div>
            </section>

            <section class="bg-typo-black order-1 w-[25%] min-w-[80px] lg:w-[12%] lg:min-w-[200px] min-h-screen flex flex-col space-y-10 items-center p-2 lg:p-4 overflow-hidden">
                <h2 class="text-2xl text-typo-orange text-center">@typophobik</h2>
                
                <Button as-child variant="socials" class="w-full min-w-0 pd-3 lg:p-7 rounded-full">
                    <a
                        href="https://www.instagram.com/typophobik/?hl=es"
                        target="_blank"
                        rel="noopener noreferrer"
                    >   
                        <Camera class=" size-7 stroke-3 shrink-0"/>                 
                        <span class="hidden lg:inline">Instagram</span>
                    </a>
                </Button>

                <Button as-child variant="socials" class="w-full min-w-0 p-3 lg:p-7 rounded-full">
                    <a
                        href="https://x.com/TypoPhobik"
                        target="_blank"
                        rel="noopener noreferrer"
                    >          
                        <LetterX class="size-7 stroke-5 shrink-0"/>           
                        <span class="hidden lg:inline">Twitter</span>
                    </a>
                </Button>

                <Button as-child variant="socials" class="w-full min-w-0 p-3 lg:p-7 rounded-full">
                    <a
                        href="https://www.tumblr.com/typophobik"
                        target="_blank"
                        rel="noopener noreferrer"
                    >                    
                        <CircleLetterT class="size-7 stroke-3 shrink-0" />
                        <span class="hidden lg:inline">Tumblr</span>
                    </a>
                </Button>

                <Button as-child variant="socials" class="w-full min-w-0 p-3 lg:p-7 rounded-full">
                    <a
                        href="mailto:typophobik@gmail.com"
                        target="_blank"
                        rel="noopener noreferrer"
                    >   
                        <Mail class=" size-7 stroke-3 shirnk-0"/>                 
                        <span class="hidden lg:inline">Email</span>
                    </a>
                </Button>
            </section>
        </main>
    </div>
</template>



<style scoped>

.txt {
    font-family: Roboto, sans-serif;
}

</style>