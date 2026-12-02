<script setup lang="ts">

import {DoorClosed, DoorOpen} from '@lucide/vue'


</script>

<template>
    
    <div class="page bg-typo-black min-h-screen w-full">
        <header class="relative bg-typo-light-pink w-screen h-40">
            <a href="/" class="group size-10">
                <DoorClosed class="absolute size-10 m-2 group-hover:hidden text-typo-orange"/>
                <DoorOpen class="absolute hidden size-12 m-2 group-hover:block text-typo-dark-orange "/>
            </a>
            <h1 class="block text-6xl font-black text-typo-orange text-center pt-8 ">TypoPhobik</h1>
            <h2 class="text-2xl text-typo-dark-orange font-bold text-center pt-2">Preguntas Frecuentes</h2>
        </header>
    
        <div class="flex flex-col items-center">

            <section class=" bg-typo-light-yellow/25 block w-[80%] p-5 m-8 rounded-3xl ">
            
                <h3 class="question">¿Qué significa TypoPhobik?</h3>
                    <p class="answer">Un amigo y yo nos inventamos la palabra tipofobia. Fue un chiste que salió apartir de mi incapacidad de escribir rápido en un teclado sin tener un mínimo de 10 faltas de ortografía. A día de hoy me define, solo hay que hablar conmigo por texto para darse cuenta.</p>
                
                <h3 class=" question">¿Qué programa y materiales utilizas?</h3>
                    <p class="answer">En digital utilizo Clip Studio Paint. En tradicional voy variado entre utilizar poscas y acuarelas para el coloreado, y estilógrafos de tinta china para el lineart.</p>

                <h3 class="question">¿Vendes impresiones?</h3>
                    <p class="answer">De momento no. Todavía estoy enfocándome en mi carrera universitaria y en las comisiones.</p>

                <h3 class="question">¿Cuánto tarda una comisión y cómo se paga?</h3>
                    <p class="answer">Depende de la complejidad y mi disponibilidad. De momento solo acepto bizum y ko-fi. Más información sobre Términos y Condiciones en la <RouterLink to="/typophobik/Comisiones" class="font-extrabold">página de Comisiones</RouterLink></p>

                <h3 class="question">¿Puedo usar tus diseños de personaje</h3>
                    <p class="answer">Permito únicamente hacer "fanart" (o incluso fanfics, quién sabe) de ellos. No permito la alimentación de mi arte para la IA, el uso comercial de ellos, ni la apropiación de sus diseños o historias.</p>

                <h3 class="question">¿Cómo contacto contigo?</h3>
                    <p class="answer">En caso de comisiones, tienes la opción de solicitarmelo en el formulario: <RouterLink to="/typophobik/Comisiones" class="font-extrabold"> Solicita una Comisión</RouterLink> 
                    <RouterLink to="/RedesSociales" class="underline"> Puedes encontrarme como typophobik en diferentes plataformas: Instagram, Twitter, Tumblr, Patreon, Kofi... También puedes contactarme por mi correo typophobik@gmail.com </RouterLink></p>
            
            </section> 
        
        </div>
    </div>
        
</template>



<style scoped>

.page {
  font-family: Roboto, sans-serif;
}

.answer {
    font-size: 18px;
    margin: 8px 80px 48px 80px;
    color: #E3B6ED;
}

.question {
    font-size: 20px;
    font-weight: bold;
    margin: 40px 20px 0;
    color: #E3B6ED;
}

</style>