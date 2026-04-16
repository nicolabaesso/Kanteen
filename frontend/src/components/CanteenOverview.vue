<script lang="ts" setup>
import { onBeforeMount, ref, Ref } from 'vue';
import {ReadCanteenFile} from '../../wailsjs/go/main/App'
import { Button, Column, DataTable, ProgressSpinner, Rating, ToggleSwitch } from 'primevue';
import { Canteen } from '../types/canteen.type';

let canteenInfo:Ref<Canteen>;

let loaded:Ref<boolean, boolean>=ref<boolean>(false);
    onBeforeMount(()=>{
        ReadCanteenFile().then((canteenData)=>{
            canteenInfo=ref<Canteen>(JSON.parse(canteenData) as Canteen);
            console.warn(canteenInfo.value);
            console.warn(canteenInfo.value.wines);
            loaded.value=true;
        });
    })
</script>
<template>
    <div v-if="!loaded">
      <ProgressSpinner></ProgressSpinner>
    </div>
    <div id="mainContent" v-if="loaded">
        <h1>{{ canteenInfo.name }}</h1>
        <div v-if="canteenInfo.wines && canteenInfo.wines.length!=0">
            <h2>Vini presenti nella cantina</h2>
            <DataTable :value="canteenInfo.wines">
                <Column field="name" header="Nome"></Column>
                <Column field="type" header="Tipo"></Column>
                <Column field="year" header="Anno"></Column>
                <Column field="ranking" header="Voto">
                    <template #body="slotProps">
                        <Rating :modelValue="slotProps.data.ranking" readonly />
                    </template>
                </Column>
                <Column field="available" header="Disponibile">
                    <template #body="slotProps">
                        <ToggleSwitch :default-value="slotProps.data.available" readonly />
                    </template>
                </Column>
                <Column field="quantity" header="Quantità"></Column>
            </DataTable>
        </div>
        <div class="wineList" v-else>
            <p>Nessun vino presente nella cantina</p>
            
        </div>
        <RouterLink to="/add-wine"><Button label="Aggiungi vino"></Button></RouterLink>
        <RouterLink to="/"><Button label="Chiudi cantina"></Button></RouterLink>
    </div>
</template>
<style scoped>
#mainContent{
    display: flex;
    flex-direction: column;
    align-items: center;
}
.wineList{
    padding: 1%;
}
</style>