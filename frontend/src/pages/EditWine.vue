<script lang="ts" setup>
import {Button, DatePicker, Dialog, FloatLabel, InputNumber, InputText, SelectButton, ToggleButton} from 'primevue';
import {RouterLink} from 'vue-router';
import {Wine, WineTypes} from '../../bindings/kanteen/models';
import {ref} from 'vue';
import {UpdateWineInCanteen} from '../../bindings/kanteen/appservice'
import {useWineEditStore} from "../stores/WineStore";
import {useI18n} from "vue-i18n";
import FlexibleRating from "../components/FlexibleRating.vue";

const { t } = useI18n();


const wineEditStore = useWineEditStore();

const isWineNotCorrect = ref<boolean>(false);


const wine = ref<Wine>(wineEditStore.wineToEdit || {
  ID: '',
  name: '',
  type: WineTypes.None,
  year: new Date().getFullYear(),
  ranking: 0,
  available: false,
  quantity: 0
});

const wineDate = ref<Date>(new Date(wine.value.year, 0, 1));

const wineOptions=[
  {value:'RED',label:t('wineInfo.red')},
  {value:'WHITE',label:t('wineInfo.white')},
  {value:'ROSE',label:t('wineInfo.rose')}
];

const maxDate = new Date();

function saveWine() {
  if (wine.value.name === '' || !wine.value.type || wineDate.value.getFullYear() > new Date().getFullYear()) {
    isWineNotCorrect.value = true;
    return;
  }

  let wineToSave = wine.value;

  if (!wineToSave.available && wineToSave.quantity > 0) {
    wineToSave.quantity = 0;
  }

  wineToSave.year = wineDate.value.getFullYear();

  console.warn("Vino in salvataggio:", wineToSave);
  UpdateWineInCanteen(wineToSave);
}
</script>

<template>
  <h1>{{t('editWine.title')}}</h1>
  <div id="editWine">
    <FloatLabel variant="in">
      <InputText id="wineName" :required="true" v-model="wine.name"></InputText>
      <label for="wineName">{{t('editWine.name')}}</label>
    </FloatLabel>

    <label>{{t('editWine.type')}}</label>
    <SelectButton v-model="wine.type" :options="wineOptions" option-label="label" option-value="value"></SelectButton>

    <FloatLabel variant="in">
      <DatePicker id="wineYear" v-model="wineDate" view="year" date-format="yy" :max-date="maxDate"></DatePicker>
      <label for="wineYear">{{t('editWine.year')}}</label>
    </FloatLabel>

    <label>{{t('editWine.rating')}}</label>
    <FlexibleRating v-model="wine.ranking"></FlexibleRating>

    <label>{{t('editWine.available')}}</label>
    <ToggleButton v-model="wine.available" :onLabel="t('editWine.yes')" :off-label="t('editWine.no')"></ToggleButton>

    <label>{{t('editWine.quantity')}}</label>
    <InputNumber v-model="wine.quantity" :disabled="!wine.available"></InputNumber>

    <Button :label="t('editWine.save')" v-on:click="saveWine()"></Button>
  </div>

  <RouterLink to="/canteen-detail"><Button :label="t('editWine.returnToCanteen')"></Button></RouterLink>

  <Dialog :modal="true" :visible="isWineNotCorrect" :closable="false">
    <div>
      <h1>{{t('editWine.cannotSaveWine')}}</h1>
      <h2>{{t('editWine.checkAndRetry')}}</h2>
      <Button :label="t('editWine.closeFailureDialog')" v-on:click="isWineNotCorrect = false"></Button>
    </div>
  </Dialog>
</template>
<style scoped>
#editWine{
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 1%;
}
div{
  padding: 1%;
}
</style>