<script lang="ts" setup>
import {Button, DatePicker, Dialog, FloatLabel, InputNumber, InputText, SelectButton, ToggleButton} from 'primevue';
import {RouterLink} from 'vue-router';
import {Wine, WineTypes} from '../../bindings/kanteen/models';
import {ref, Ref} from 'vue';
import {SaveWineToCanteen} from '../../bindings/kanteen/appservice'
import FlexibleRating from "../components/FlexibleRating.vue";
import {useI18n} from "vue-i18n";

const { t } = useI18n();

let isWineNotCorrect:Ref<boolean, boolean>=ref<boolean>(false);

let wine:Ref<Wine>=ref<Wine>({
    ID: '',
    name: '',
    type: WineTypes.None,
    year: new Date().getFullYear(),
    ranking: 0,
    available: false,
    quantity: 0
});
let wineDate:Date=new Date();

const wineOptions=[
    {value:'RED',label:t('wineInfo.red')},
    {value:'WHITE',label:t('wineInfo.white')},
    {value:'ROSE',label:t('wineInfo.rose')}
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
  <h1>{{t('newWine.title')}}</h1>
  <div id="newWine">
    
      <FloatLabel variant="in">
        <InputText id="wineName" :required="true" v-model="wine.name"></InputText>
        <label for="wineName">{{t('newWine.name')}}</label>
      </FloatLabel>
    
      <label>{{t('newWine.type')}}</label>
      <SelectButton v-model="wine.type" :options="wineOptions" option-label="label" option-value="value"></SelectButton>
      <FloatLabel variant="in">
        <DatePicker id="wineYear" v-model="wineDate" view="year" date-format="yy" :max-date="new Date(new Date().setFullYear(2025))"></DatePicker>
        <label for="wineYear">{{t('newWine.year')}}</label>
      </FloatLabel>
      
      
      <label>{{t('newWine.rating')}}</label>
      <FlexibleRating v-model="wine.ranking"></FlexibleRating>
      <label>{{t('newWine.available')}}</label>
      <ToggleButton v-model="wine.available" :onLabel="t('newWine.yes')" :off-label="t('newWine.no')"></ToggleButton>
      <label>{{t('newWine.quantity')}}</label>
      <InputNumber v-model="wine.quantity" :disabled="!wine.available" :default-value="0"></InputNumber>
    
    <Button :label="t('newWine.save')" v-on:click="saveWine()"></Button>
  </div>
  <RouterLink to="/canteen-detail"><Button :label="t('newWine.returnToCanteen')"></Button></RouterLink>
  <Dialog :modal="true" :visible="isWineNotCorrect" :closable="false"><div><h1>{{t('newWine.cannotSaveWine')}}</h1><h2>{{t('newWine.checkAndRetry')}}</h2><Button :label="t('newWine.closeFailureDialog')" v-on:click="isWineNotCorrect=false"></Button></div></Dialog>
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