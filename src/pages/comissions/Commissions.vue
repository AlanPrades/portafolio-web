<script setup lang="ts">
import { Label } from '@/components/ui/label'
import { ref, watch } from 'vue';
import { toast } from 'vue-sonner'
import { StarCheck, Loader2, CalendarClock } from '@lucide/vue';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Calendar } from '@/components/ui/calendar';
import type { DateValue } from 'reka-ui'
import { Input } from '@/components/ui/input';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox'
import { getLocalTimeZone, today } from '@internationalized/date'
import { Attachment } from '@/components/ui/attachment';

const day = ref<DateValue>()

const Name = ref<string>("")
const Email = ref<string>("")
const Description = ref<string>("")
const CommissionType = ref<string>("")

const isLoading = ref<boolean>(false)

const sendSubmit = async () => {
    isLoading.value = true

    toast(`Comisión enviada correctamente 
     - Nombre: ${Name.value}
     - Email: ${Email.value}
     - Descripción: ${Description.value}
     - Tipo de comision: ${CommissionType.value}
     - Fecha de entrega: ${day.value ? `${day.value.day}/${day.value.month}/${day.value.year}` : `No especificada`}`, {
        duration: 4000,
        position: 'top-right',
        icon: CalendarClock,
        style: {
            background: 'bg-typo-yellow',
            color: '#fff',
            whiteSpace: 'pre-line',
        },
     }
    )

    await new Promise ((resolve) => setTimeout(resolve, 2000))
    isLoading.value = false

    console.log('Solicitud de Comisión enviada', {
        día: day.value,
        nombre: Name.value,
        apellido: Email.value,
        Comisión: CommissionType.value,
        Descripción: Description.value,
    })

    Name.value = ""
    Email.value = ""
    Description.value = ""
    CommissionType.value = ""
}

const isUrgent = ref(false)
const date = ref(undefined)

const dateMinimum = today(getLocalTimeZone()).add({weeks:2})

watch(isUrgent, (value) => {
    if (!value) date.value = undefined
})

</script>

<template>
    <div id="Commissions">
        <div class= " bg-typo-yellow w-screen h-30 space-y-5">
            <header id="title" class="md:text-center text-5xl text-typo-light-yellow font-bold text-center pt-7">TypoPhobik</header>
        </div>

        <div class="flex flex-col md:flex-row">

            <section id="Form" class=" w-full min-h-screen py-12 bg-typo-light-yellow order-2 md:order-1 md:w-[35%] xl:w-[30%]">
            
                <div class="container mx-auto max-h-5xl px-4">

                    <h2 class="text-3xl font-bold text-typo-orange mb-8 text-center hover:text-orange-600">Solicita una comisón</h2>
                        <div class="w-full max-w-md mx-auto">
                            <form
                                class="space-y-6 bg-typo-yellow p-8 rounded-lg shadow-lg aspect-square"
                                @submit.prevent="sendSubmit"
                            >
                                <div class="space-y-3">
                                    <Label for="Name">Nombre o Nick</Label>
                                    <Input id="Name" required v-model="Name" class="border-yelow"/>
                                </div>

                                <div class="space-y-3">
                                    <Label for="Email">Email</Label>
                                    <Input id="Email" required v-model="Email"/>
                                </div>

                                <div class="space-y-3">
                                    <Label for="Description">Descripción</Label>
                                    <Textarea id="Description" placeholder="Describe un resumen de tu pedido..." :rows="6" class="text-typo-black"/>
                                </div> 

                                <div class="space-y-3">
                                    <Select required v-model="CommissionType">
                                        <SelectTrigger class="text-typo-black/80 text-[16px]">
                                            <SelectValue placeholder="Selecciona el tipo" class="placeholder:typo-black placeholder:opacity-30"/>
                                        </SelectTrigger>
                                        <SelectContent class="rounded-xl bg-typo-light-yellow text-typo-orange">
                                            <SelectItem class="focus:bg-typo-orange/40 focus:text-typo-dark-orange text-base" value="Headshot">
                                                Busto
                                            </SelectItem>
                                            <SelectItem class="focus:bg-typo-orange/40  focus:text-typo-dark-orange text-base" value="Halfbody">
                                                Medio Cuerpo
                                            </SelectItem>
                                            <SelectItem class="focus:bg-typo-orange/40  focus:text-typo-dark-orange text-base" value="Fullbody">
                                                Cuerpo entero
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div class="flex items-center gap-2">
                                    <Checkbox id="urgente" v-model="isUrgent"/> 
                                    <Label for="urgente">Fecha de Comisión Urgente (+10€ )</Label>
                                
                                        <Popover v-if="isUrgent">
                                            <PopoverTrigger asChild>
                                                <Button class="flex flex-col bg-null border-white hover:bg-typo-dark-orange bg-typo-orange/50 text-base font-bold items-end">
                                                    <span v-if="day">
                                                        {{ day.day}}/{{day.month }}/{{ day.year }}
                                                    </span>
                                                    <span v-else class="text-gray">
                                                        Selecciona una fecha
                                                    </span>
                                                </Button>
                                            </PopoverTrigger>
                                            <PopoverContent class="w-auto p-0 bg-typo-light-yellow text-typo-orange">
                                                <Calendar 
                                                v-model="day"
                                                locale="is"
                                                :min-value="dateMinimum"
                                                :default-placeholder="dateMinimum"
                                                initial-focus
                                            />
                                            </PopoverContent>
                                        </Popover>
                                </div>



                                <Button
                                    type="submit"
                                    class="font-bold w-full p-2 mb-8 text-typo-light-yellow bg-typo-orange hover:bg-typo-dark-orange text-center rounded-xl"
                                    :disabled="isLoading"
                                >
                                    <Loader2 v-if="isLoading" class="mr-2 h-4 w-4 animate-spin" />
                                    <span v-if="isLoading">Enviando...</span>
                                    <span v-else>Enviar Solicitud</span>
                                </Button>

                            </form>
                        </div>
                </div>
            </section>

            <section id="Examples" class="w-full min-h-screen py-12 bg-typo-black order-1 md:order-2 md:w-[65%] xl:w-[70%]">
                <div class="">
                </div>
            </section>
        </div>
    </div>
</template>

<style scoped>

    .Commissions {
        font-family: Oswald;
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
        color: #dd571c ;
        font-size: 16px;
        font-display: block;
    }

</style>