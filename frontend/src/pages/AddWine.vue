<script lang="ts" setup>
import { Button, Card, DatePicker, Dialog, FloatLabel, InputNumber, InputText, Rating, Select, SelectButton, ToggleButton } from 'primevue';
import { RouterLink } from 'vue-router';
import { Wine } from '../types/wine.type';
import { ref, Ref } from 'vue';
import {SaveWineToCanteen} from '../../wailsjs/go/main/App'
import FlexibleRating from "../components/FlexibleRating.vue";

let isWineNotCorrect:Ref<boolean, boolean>=ref<boolean>(false);

let wine:Ref<Wine>=ref<Wine>({
    ID: '',
    name: '',
    type: '',
    year: new Date().getFullYear(),
    ranking: 0,
    available: false,
    quantity: 0
});
let wineDate:Date=new Date();

const wineOptions=[
    {value:'RED',label:"Rosso"},
    {value:'WHITE',label:"Bianco"},
    {value:'ROSE',label:"Rosé"}
]

function saveWine(){
    if(wine.value.name==='' || (wine.value.type==='' || !wine.value.type) || wineDate.getFullYear()>=new Date().getFullYear()){
      isWineNotCorrect.value=true;
      return;
    }
    let wineToSave=wine.value;
    if(!wineToSave.available && wineToSave.quantity>0){
      wineToSave.quantity=0;
    }
    wineToSave.year=wineDate.getFullYear();
    console.warn(wineToSave);
    SaveWineToCanteen(wineToSave);

}

</script>
<template>
  <h1>Aggiungi nuovo vino</h1>
  <div id="newWine">
    
      <FloatLabel variant="in">
        <InputText id="wineName" :required="true" v-model="wine.name"></InputText>
        <label for="wineName">Nome</label>
      </FloatLabel>
    
      <label>Tipologia</label>
      <SelectButton v-model="wine.type" :options="wineOptions" option-label="label" option-value="value"></SelectButton>
      <FloatLabel variant="in">
        <DatePicker id="wineYear" v-model="wineDate" view="year" date-format="yy" :max-date="new Date(new Date().setFullYear(2025))"></DatePicker>
        <label for="wineYear">Anno di produzione</label>
      </FloatLabel>
      
      
      <label>Valutazione</label>
      <FlexibleRating v-model="wine.ranking"></FlexibleRating>
      <label>Disponibile in cantina?</label>
      <ToggleButton v-model="wine.available" onLabel="Sì" off-label="No"></ToggleButton>
      <label>Quantità</label>
      <InputNumber v-model="wine.quantity" :disabled="!wine.available" :default-value="0"></InputNumber>
    
    <Button label="Salva vino" v-on:click="saveWine()"></Button>
  </div>
  <RouterLink to="/canteen-detail"><Button label="Ritorna alla cantina"></Button></RouterLink>
  <Dialog :modal="true" :visible="isWineNotCorrect" :closable="false"><div><h1>Impossibile salvare il vino</h1><h2>Controllare di aver fornito i dati obligatori (nome e tipologia) e riprovare</h2><Button label="Chiudi" v-on:click="isWineNotCorrect=false"></Button></div></Dialog>
</template>
<style scoped>
#newWine{
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 1%;
}
div{
  padding: 1%;
}
</style>