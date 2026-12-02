<script setup lang="ts">
import TermsText from "@/components/TermsText.vue";
import { Label } from "@/components/ui/label";
import { ref, watch } from "vue";
import { toast } from "vue-sonner";
import { Loader2, StarCheck } from "@lucide/vue";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import type { DateValue } from "reka-ui";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { getLocalTimeZone, today } from "@internationalized/date";
import CarrouselImages from "@/components/CarrouselImages.vue";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import {Textarea } from '@/components/ui/textarea';

const date = ref<DateValue>();

const photosHeadshot = ["Karter.jpg", "Com.png", "William.jpg"];
const photosHalfbody = ["Xilna.jpg", "Viktor.png"];
const photosFullbody = [
  "BharashyFargus.png",
  "Comi.png",
  "Fargus.png",
  "Halita.png",
  "Typo.jpg",
];

const Name = ref<string>("");
const Email = ref<string>("");
const Description = ref<string>("");
const CommissionType = ref<string>("");

const isLoading = ref<boolean>(false);
const acceptedTerms = ref(false);

const sendSubmit = async () => {
  if (!acceptedTerms.value) {
    toast("Debes aceptar los términos y condiciones", {
      duration: 4000,
      position: "top-right",
      icon: StarCheck,
      style: { background: "#ffffdb", color: "#F3A712", opacity:"90%", },
    });
    return;
  }
  console.log('sendSubmit ejecutado');
  isLoading.value = true;
  toast( `Comisión enviada correctamente 
     - Nombre o Nick: ${Name.value}
     - Email: ${Email.value}
     - Descripción: ${Description.value}
     - Tipo de comision: ${CommissionType.value}
     - Fecha de entrega: ${ date.value ? `${date.value.day}/${date.value.month}/${date.value.year}` : "No especificada"}`,
     {
        duration: 4000,
        position: "top-right",
        icon: StarCheck,
        style: {
          background: "#ffffdb",
          color: "#F3A712",
          whiteSpace: "pre-wrap",
          opacity: "90%",
        },
      }
  )

  await new Promise((resolve) => setTimeout(resolve, 2000));
  isLoading.value = false;

  console.log("Solicitud de Comisión enviada", {
    Nombre: Name.value,
    Email: Email.value,
    Descripción: Description.value,
    Comisión: CommissionType.value,
  })

  Name.value = "";
  Email.value = "";
  Description.value = "";
  CommissionType.value = "";
}


const isUrgent = ref(false);
const dateMinimum = today(getLocalTimeZone()).add({ weeks: 2 });

watch(isUrgent, (value) => {
  if (!value) date.value = undefined;
});
</script>

<template>
  <div class="Comissions">
      
    <header class= "bg-typo-yellow w-screen h-40 space-y-5">
      <h1 class="text-6xl text-typo-light-yellow font-black text-center pt-8">TypoPhobik</h1>

      <div class="flex justify-around">
        <Button variant="home" class="mr-5 font-bold">
          <RouterLink to="/" class="text-[25px]">Sobre mí</RouterLink>
        </Button>

        <Button class="mr-5 font-bold bg-typo-orange hover:bg-typo-orange text-typo-light-yellow">
          <Span class="text-[25px]">Comisiones</Span>
        </Button>

        <Button variant="home" class="mr-5 font-bold">
          <RouterLink to="/RedesSociales">Redes Sociales</RouterLink>
        </Button>

        <Button variant="home" class="mr-5 font-bold">
          <RouterLink to="/Portfolio" class="text-[25px]">Portfolio</RouterLink>
        </Button>
      </div>
    </header>

    <div class="flex flex-col md:flex-row">

      <section class="w-full min-h-screen bg-typo-light-yellow order-2 md:order-1 md:w-[35%] xl:w-[30%]">
        <div class="container flex flex-col mx-auto max-h-5xl px-4 md:sticky md:top-8 py-6 md:h-screen md:overflow-y-auto mt-5 items-center">

          <h2 class="text-3xl font-bold text-typo-orange mb-2 text-center hover:text-orange-600">
            Solicita una comisón
          </h2>

          <div class="w-full max-w-md mx-auto">
            <form
              class="space-y-6 bg-typo-yellow p-5 rounded-lg shadow-xl shadow-typo-orange aspect-square"
              @submit.prevent="sendSubmit"
            >

              <div class="space-y-3">
                <Label for="Name">Nombre o Nick</Label>
                <Input id="Name" required v-model="Name" class="border-yelow" />
              </div>

              <div class="space-y-3">
                <Label for="Email">Email</Label>
                <Input id="Email" required v-model="Email" />
              </div>

              <div class="space-y-3">
                <Label for="Description">Descripción</Label>
                <Textarea
                  id="Description"
                  v-model="Description"
                  placeholder="Describe un resumen de tu pedido..."
                  :rows="6"
                  class="text-typo-black placeholder:text-typo-black/50 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-transparent"
                />
              </div>

              <div class="space-y-3">
                <Select required v-model="CommissionType">
                  <SelectTrigger class="placeholder:text-typo-black/50 data-[placeholder]:text-typo-black/50 text-[16px]">
                    <SelectValue placeholder="Selecciona el tipo" />
                  </SelectTrigger>
                  <SelectContent class="rounded-xl bg-typo-light-yellow text-typo-orange">
                    <SelectItem
                      class="focus:bg-typo-orange/40 focus:text-typo-dark-orange text-base"
                      value="Headshot"
                    >
                      Busto
                    </SelectItem>
                    <SelectItem
                      class="focus:bg-typo-orange/40 focus:text-typo-dark-orange text-base"
                      value="Halfbody"
                    >
                      Medio Cuerpo
                    </SelectItem>
                    <SelectItem
                      class="focus:bg-typo-orange/40 focus:text-typo-dark-orange text-base"
                      value="Fullbody"
                    >
                      Cuerpo entero
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div class="flex items-center gap-2">
                <Checkbox id="urgente" v-model="isUrgent" />
                <Label for="urgente">Fecha de Comisión Urgente (+10€ )</Label>

                <Popover v-if="isUrgent">
                  <PopoverTrigger asChild>
                    <Button
                      class="flex flex-col bg-null border-white hover:bg-typo-dark-orange bg-typo-orange/50 text-base font-bold items-end"
                    >
                      <span v-if="date">
                        {{ date.day }}/{{ date.month }}/{{ date.year }}
                      </span>
                      <span v-else class="text-gray"> Selecciona una fecha </span>
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent
                    class="w-auto p-0 bg-typo-light-yellow text-typo-orange"
                  >
                    <Calendar
                      v-model="date"
                      locale="is"
                      :min-value="dateMinimum"
                      :default-placeholder="dateMinimum"
                      initial-focus
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div class="flex items-center gap-2">
                <Checkbox id="accept" v-model="acceptedTerms" />
                <p class="text-typo-dark-orange font-black">
                <Label for="accept">He leído y acepto los</Label>

                  <Dialog>
                    <DialogTrigger as-child>
                      <span role="button" class="underline">
                        TÉRMINOS Y CONDICIONES
                      </span>
                    </DialogTrigger>

                    <DialogContent class="lg:max-w-5xl text-sm bg-typo-light-yellow">
                      <DialogHeader>
                        <DialogTitle>Términos y Condiciones</DialogTitle>
                        <DialogDescription
                          >Léelos antes de enviar tu solicitud.</DialogDescription
                        >
                      </DialogHeader>
                      <ScrollArea class="h-125 w-[]">
                        <TermsText />
                      </ScrollArea>
                    </DialogContent>
                  </Dialog>

                  <label for="accept">de uso</label>
                </p>
              </div>

              <Button
                type="submit"
                class=" w-full p-2 mb-3 text-typo-light-yellow bg-typo-orange hover:bg-typo-dark-orange active:scale-85 text-center rounded-xl disabled:cursor-not-allowed"
                :disabled="!acceptedTerms || isLoading"
              >
                <Loader2 v-if="isLoading" class="mr-2 h-4 w-4 animate-spin" />
                <span v-if="isLoading">Enviando...</span>
                <span v-else>Enviar Solicitud</span>
              </Button>
            </form>
          </div>
        </div>
      </section>

      <section
        id="Examples"
        class="w-full min-h-screen p-15 bg-typo-black order-1 md:order-2 md:w-[65%] xl:w-[70%]"
      >
        <h2 class="text-typo-light-yellow text-center text-4xl mb-8">
          Ejemplos de resultados
        </h2>

        <div
          id="carousel"
          class="w-full max-w-4xl mx-auto flex flex-col gap-25 justify-center"
        >
          <div class="flex flex-col items-center">
            <h3 class="text-3xl text-typo-light-yellow text-center">Busto</h3>
            <CarrouselImages
              :photos="photosHeadshot"
              basePath="/images/Commissions"
              :autoplay-delay="5000"
              
            />
            <p class="text-typo-light-yellow/50 text-right">
              *Generalmente, una comisión de Busto se realizará en un formato cuadrado, de
              no haber sido especificado otro formato.
            </p>
            <p class="text-typo-light-yellow/50 text-right">
              *Un segundo personaje tendrá una tasa adicional del 25%
            </p>
          </div>

          <div class="flex flex-col items-center">
            <h3 class="text-3xl text-typo-light-yellow text-center">Medio Cuerpo</h3>
            <CarrouselImages
              :photos="photosHalfbody"
              basePath="/images/Commissions"
              :autoplay-delay="5000"
            />
            <p class="text-typo-light-yellow/50 text-right">
              *Una comisión de medio cuerpo puede variar desde la cintura, a la cadera
              hasta por encima de las rodillas.
            </p>
          </div>

          <div class="flex flex-col items-center">
            <h3 class="text-3xl text-typo-light-yellow text-center">Cuerpo entero</h3>
            <CarrouselImages
              :photos="photosFullbody"
              basePath="/images/Commissions"
              :autoplay-delay="5000"
            />
            <p class="text-typo-light-yellow/50 text-right">
              *Cada animal adicional tiene una tasa adicional que puede variar según su
              complejidad
            </p>
          </div>
        </div>

        <section id="tos">
          <h2></h2>
        </section>
      </section>
    </div>
  </div>
</template>

<style scoped>
.Comissions {
  font-family: Roboto, sans-serif;
}

input {
  width: 100%;
  padding: 10px 14px;
  border: 1px solid #ffffff;
  border-radius: 12px;
  background-color: transparent;
  font-size: 16px;
  box-sizing: border-box;
}

textarea {
  width: 100%;
  padding: 10px 14px;
  border: 1px solid #ffffff;
  border-radius: 12px;
  background-color: transparent;
  font-size: 16px;
  box-sizing: border-box;
}

select {
  width: 100%;
  padding: 10px 14px;
  border: 1px solid #ffffff;
  border-radius: 12px;
  background-color: transparent;
  font-size: 16px;
  box-sizing: border-box;
}

label {
  font-weight: 600;
  color: #dd571c;
  font-size: 16px;
  font-display: block;
}

.carousel {
  width: 100%;
  max-width: 576px;
}
</style>
