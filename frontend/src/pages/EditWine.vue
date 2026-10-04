<script lang="ts" setup>
import { Button, DatePicker, Dialog, FloatLabel, InputNumber, InputText, Rating, SelectButton, ToggleButton } from 'primevue';
import { RouterLink } from 'vue-router';
import { Wine } from '../types/wine.type';
import { ref } from 'vue';
import { UpdateWineInCanteen } from '../../wailsjs/go/main/App'
import { useWineEditStore } from "../stores/WineStore";

const wineEditStore = useWineEditStore();

const isWineNotCorrect = ref<boolean>(false);

// Usa 'const' invece di 'let' per i ref in Vue 3
const wine = ref<Wine>(wineEditStore.wineToEdit || {
  ID: '',
  name: '',
  type: '',
  year: new Date().getFullYear(),
  ranking: 0,
  available: false,
  quantity: 0
});

// 1. Rendi la data reattiva con ref()
// 2. Inizializzala con l'anno del vino (se è in modifica) oppure con l'anno corrente
const wineDate = ref<Date>(new Date(wine.value.year, 0, 1));

const wineOptions = [
  { value: 'RED', label: "Rosso" },
  { value: 'WHITE', label: "Bianco" },
  { value: 'ROSE', label: "Rosé" }
];

// Imposta la data massima all'anno corrente
const maxDate = new Date();

function saveWine() {
  // Corretto il controllo sull'anno: blocca solo se è MAGGIORE dell'anno corrente
  if (wine.value.name === '' || !wine.value.type || wineDate.value.getFullYear() > new Date().getFullYear()) {
    isWineNotCorrect.value = true;
    return;
  }

  let wineToSave = wine.value;

  if (!wineToSave.available && wineToSave.quantity > 0) {
    wineToSave.quantity = 0;
  }

  // Aggiorna l'anno prendendolo dalla variabile reattiva .value
  wineToSave.year = wineDate.value.getFullYear();

  console.warn("Vino in salvataggio:", wineToSave);
  UpdateWineInCanteen(wineToSave);
}
</script>

<template>
  <h1>Aggiungi/Modifica vino</h1>
  <div id="newWine">
    <FloatLabel variant="in">
      <InputText id="wineName" :required="true" v-model="wine.name"></InputText>
      <label for="wineName">Nome</label>
    </FloatLabel>

    <label>Tipologia</label>
    <SelectButton v-model="wine.type" :options="wineOptions" option-label="label" option-value="value"></SelectButton>

    <FloatLabel variant="in">
      <!-- Rimosso l'hardcoding al 2025 e usata la variabile maxDate -->
      <DatePicker id="wineYear" v-model="wineDate" view="year" date-format="yy" :max-date="maxDate"></DatePicker>
      <label for="wineYear">Anno di produzione</label>
    </FloatLabel>

    <label>Valutazione</label>
    <Rating v-model="wine.ranking"></Rating>

    <label>Disponibile in cantina?</label>
    <ToggleButton v-model="wine.available" onLabel="Sì" off-label="No"></ToggleButton>

    <label>Quantità</label>
    <!-- Rimosso :default-value che non esiste. Il valore iniziale è dettato da v-model -->
    <InputNumber v-model="wine.quantity" :disabled="!wine.available"></InputNumber>

    <Button label="Salva vino" v-on:click="saveWine()"></Button>
  </div>

  <RouterLink to="/canteen-detail"><Button label="Ritorna alla cantina"></Button></RouterLink>

  <Dialog :modal="true" :visible="isWineNotCorrect" :closable="false">
    <div>
      <h1>Impossibile salvare il vino</h1>
      <h2>Controllare di aver fornito i dati obbligatori (nome, tipologia e un anno valido) e riprovare.</h2>
      <Button label="Chiudi" v-on:click="isWineNotCorrect = false"></Button>
    </div>
  </Dialog>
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