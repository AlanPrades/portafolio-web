<script setup lang="ts">
import { Button } from '@/components/ui/button'
import { QuestionMark } from '@lucide/vue'

</script>

<template>

  <body>
    <div class= "Home bg-typo-light-yellow min-h-screen w-full flex flex-col mx-auto">

      <header class= "bg-typo-yellow w-screen h-40 space-y-5">
        <h1 class="text-6xl text-typo-light-yellow font-black text-center pt-8">TypoPhobik</h1>

        <div class="flex justify-around">
          <Button class="mr-5 font-bold bg-typo-orange hover:bg-typo-orange text-typo-light-yellow">
            <Label class="text-[25px]">Sobre mí</Label>
          </Button>

          <Button variant="home" class="mr-5 font-bold">
            <RouterLink to="typophobik/Comisiones" class="text-[25px]">Comisiones</RouterLink>
          </Button>

          <Button variant="home" class="mr-5 font-bold">
            <RouterLink to="/updates" class="text-[25px]">Lo último</RouterLink>
          </Button>

          <Button variant="home" class="mr-5 font-bold">
            <RouterLink to="/Portfolio" class="text-[25px]">Portfolio</RouterLink>
          </Button>
        </div>
      </header>

      <main class="flex-1 pb-15">
          <h2 class="text-5xl text-typo-yellow font-bold text-center mt-20">Sobre mí</h2>
          <div id="context" class="mt-8 px-20 lg:px-40 2xl:px-100">
            <p class="text-[20px]">¡Hola! Soy <span class="font-bold">TypoPhobik</span>, ilustrador digital estudiante de Bellas Artes en la Universitat Politècnica de València (UPV). Mi formación me ha dado una base en dibujo, anatomía, color y composición, y la aplico a hacer lo que más me gusta:</p>
            <p class="text-[20px]">Dar a vida a mis <span class="font-bold">personajes originales</span> mediante diferentes proyectos de formatos variados.</p>
            <p class="text-[20px]">Mi estilo se caracteriza sobre todo por sus colores llamativos, con detalles como son las texturas, tramados y luces fantasía.</p>
            <p class="text-[20px]">Trabajo en digital con <span class="font-bold">Clip Studio Paint</span> para las comisiones e ilustraciones online. Pero también podrás encontrar en mis redes sociales las ilustraciones que hago en mi sketchbook.</p>

            <p class="text-[20px]">Si tienes una idea que te gustaría plasmar en mi estilo, eres bienvenido a <span class="font-bold">rellenar el formulario o contactarme en redes para comisionarme</span>, ¡me encantaría convertir tus ideas en una realidad!*</p>
          </div>
      </main>

      
      <footer class="flex justify-between items-end ml-5 mb-5 leading-tight">
          <div class="flex flex-col items-start">
            <strong class="text-typo-orange"> Todos los derechos reservados </strong>
            <small class="text-gray-500"> Esta página web fue hecha por Alan "TypoPhobik" Prades</small>
          </div>
      </footer>

      <Button class="bg-typo-yellow/75 hover:bg-typo-yellow p-2.5 rounded-full fixed bottom-10 right-10 scale-150 hover:scale-200 lg:scale-175 lg:hover:scale-250 cursor-pointer">
        <RouterLink to="/FAQ"> <QuestionMark/> </RouterLink>
      </Button>

    </div>
  
  </body>

</template>


<style scoped>

.Home {
  font-family: Roboto, sans-serif;
}

</style>