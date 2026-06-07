<script lang="ts" setup>
import { onBeforeMount, ref, Ref } from 'vue';
import {DeleteWine, ReadCanteenFile} from '../../wailsjs/go/main/App'
import { Button, Column, DataTable, Dialog, ProgressSpinner, Rating, Tag, ToggleSwitch } from 'primevue';
import { Canteen } from '../types/canteen.type';
import { Wine, WineTypes } from '../types/wine.type';

let canteenInfo:Ref<Canteen>;

let loaded:Ref<boolean, boolean>=ref<boolean>(false);

let isWineAboutToGetDeleted:Ref<boolean, boolean>=ref<boolean>(false);

let wineToDelete:Ref<Wine,Wine>=ref<Wine>({
    ID: '',
    name: '',
    type: '',
    year: 0,
    ranking: 0,
    available: false,
    quantity: 0
});
    onBeforeMount(()=>{
        ReadCanteenFile().then((canteenData)=>{
            canteenInfo=ref<Canteen>(JSON.parse(canteenData) as Canteen);
            console.warn(canteenInfo.value);
            console.warn(canteenInfo.value.wines);
            loaded.value=true;
        });
    })
function getTagStyle(wineType:WineTypes){
    let styleString="";
    switch (wineType){
        case 'RED':
            styleString="background-color: var(--p-primary-800); color: var(--p-secondary-200);";
        break;
        case 'ROSE':
            styleString="background-color: var(--p-primary-100); color: var(--p-secondary-600);";
        break;
        case 'WHITE':
            styleString="background-color: var(--p-secondary-300); color: var(--p-primary-700);";
        break;
        default:
            styleString="background-color: black; color: white";

    }
    styleString+='border-color: white';
    return styleString;
}

function markWineToBeDeleted(wineDeleting:Wine){
    console.warn(wineToDelete);
    wineToDelete.value=wineDeleting;
    isWineAboutToGetDeleted.value=true;
}

function abortDeletion(){
    isWineAboutToGetDeleted.value=false;
    wineToDelete.value={
        ID: '',
        name: '',
        type: '',
        year: 0,
        ranking: 0,
        available: false,
        quantity: 0
    }
}

async function deleteWine(){
    await DeleteWine(canteenInfo.value.wines!,wineToDelete.value)
    isWineAboutToGetDeleted.value=false;
    const canteenData=await ReadCanteenFile();
    canteenInfo.value=(JSON.parse(canteenData) as Canteen);
}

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
                <Column field="type" header="Tipo">
                    <template #body="slotProps">
                        <Tag :value="slotProps.data.type" :style="getTagStyle(slotProps.data.type)"></Tag>
                    </template>
                </Column>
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
                <Column>
                    <template #body="slotProps">
                        <RouterLink to="/edit-wine"> <Button icon="pi pi-pencil" rounded>

                        </Button></RouterLink>
                    </template>
                </Column>
                <Column>
                    <template #body="slotProps">
                        <Button icon="pi pi-trash" v-on:click="markWineToBeDeleted(slotProps.data)" rounded>

                        </Button>
                    </template>
                </Column>
            </DataTable>
        </div>
        <div class="wineList" v-else>
            <p>Nessun vino presente nella cantina</p>
            
        </div>
        <RouterLink to="/add-wine"><Button label="Aggiungi vino" rounded></Button></RouterLink>
        <RouterLink to="/"><Button label="Chiudi cantina" rounded></Button></RouterLink>
    </div>
    <Dialog :visible="isWineAboutToGetDeleted" :modal="true" :closable="false">
        <div style="display: flex; flex-direction: column;">
            <h1>Attenzione!</h1>
            <h2>Una volta eliminato il vino dalla cantina, dovrà essere reinserito manualmente. Continuare?</h2>
            <Button severity="danger" v-on:click="deleteWine()">Elimina vino</Button>
            <Button v-on:click="abortDeletion()">Annulla</Button>
        </div>
    </Dialog>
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