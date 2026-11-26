<script setup lang="ts">
import { Label, type DateValue } from 'reka-ui';
import { ref } from 'vue';
import { toast} from 'vue-sonner';
import { StarCheck } from '@lucide/vue';
import { CalendarClock } from '@lucide/vue';
import { Select } from 'reka-ui/namespaced';

const day = ref<DateValue>()

const Name = ref<string>("")
const LastName = ref<string>("")
const Description = ref<string>("")
const CommissionType = ref<string>("")

const isLoading = ref<boolean>(false)

const submitForm = async () => {
    isLoading.value = true

    toast(`Comision solicitada correctamente 
     - Nombre: ${Name.value}  ${LastName.value}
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

    console.log('Comision solicitada correctamente', {
        día: day.value,
        nombre: Name.value,
        apellido: LastName.value,
        Comisión: CommissionType.value,
        Descripción: Description.value,
    })

    Name.value = ""
    LastName.value = ""
    Description.value = ""
    CommissionType.value = ""
}

</script>

<template>
    <div>
        <div class= "bg-typo-yellow w-screen h-30 space-y-5">
            <h1 class="text-5xl text-typo-light-yellow font-bold text-center pt-7">TypoPhobik</h1>
        </div>

        <section id="contact" class="h-full py-12 bg-typo-light-yellow">
        
            <div class="container mx-auto max-h-5xl px-4">

                <h2 class="text-3xl font-bold text-typo-orange mb-8 text-center hover:text-orange-600">Solicita una comisón</h2>
                    <div class="w-full max-w-md mx-auto">
                        <form
                            class="space-y-6 bg-typo-yellow p-8 rounded-lg shadow-lg aspect-square"
                            @submit.prevent="submitForm"
                        >
                            <div class="space-y-3">
                                <Label for="Name">Nombre</Label>
                                <Input id="Name" required v-model="Name"/>
                            </div>

                            <div class="space-y-3">
                                <Label for="LastName">Apellido o Nick</Label>
                                <Input id="LastName" required v-model="LastName"/>
                            </div>

                            <div class="space-y-3">
                                <Label for="Description">Descripción</Label>
                                <Input id="Description" required v-model="Description"/>
                            </div>

                            <div class="space-y-3">
                                <Select required v-model="CommissionType">
                                    <SelectTrigger>
                                        <SelectValue placeholder="Selecciona el tipo de comisión" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Headshot">
                                            Busto
                                        </SelectItem>
                                        <SelectItem value="Halfbody">
                                            Medio Cuerpo
                                        </SelectItem>
                                        <SelectItem value="Fullbody">
                                            Cuerpo entero
                                        </SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div class="space-y-3">
                                <Label>Fecha de Comisión Urgente</Label>
                                    <Popover>
                                        <PopoverTrigger asChild>
                                            <Button>
                                                <span v-if="day">
                                                    {{ day.day}}/{{day.month }}/{{ day.year }}
                                                </span>
                                                <span>
                                                    Selecciona una fecha en caso de comisión urgente
                                                </span>
                                            </Button>
                                        </PopoverTrigger>
                                        <PopoverContent>
                                            <Calendar v-model="day" />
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
    </div>
</template>

<style scoped>
    section:first-child {
        width: 70%;
        height: 100vh;
    }

    section {
        width:30%;
        float:left;
        height: 100vh;
    }
</style>