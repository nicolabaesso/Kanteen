<script lang="ts" setup>
import { onBeforeMount, ref, Ref } from 'vue';
import {ReadCanteenFile} from '../../wailsjs/go/main/App'
import { Button, ProgressSpinner } from 'primevue';
import { Canteen } from '../types/canteen.type';

let canteenInfo:Ref<Canteen>;
let loaded:Ref<boolean, boolean>=ref<boolean>(false);
    onBeforeMount(()=>{
        ReadCanteenFile().then((canteenData)=>{
            canteenInfo=ref<Canteen>(JSON.parse(canteenData) as Canteen);
            console.warn(canteenInfo.value);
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
        <h2>Vini presenti nella cantina</h2>
        <div class="wineList" v-if="!canteenInfo.wineList">
            <p>Nessun vino presente nella cantina</p>
            <RouterLink to="/addWine"><Button label="Aggiungi vino"></Button></RouterLink>
        </div>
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