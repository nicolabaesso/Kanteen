<script lang="ts" setup>
import { Button, InputText, FloatLabel, Dialog, ProgressSpinner } from 'primevue';
import { getCurrentInstance, Ref, ref } from 'vue';
import { CreateNewCanteenFile } from '../../wailsjs/go/main/App'

let isDialogVisible:Ref<boolean, boolean>=ref<boolean>(false);
let confirmDialogVisible:Ref<boolean, boolean>=ref<boolean>(false);
let canteenName: string='';

async function changeDialogVisibility(){
  isDialogVisible.value=true;
  const jsonObject={ name: canteenName }
  const creationResponse = await CreateNewCanteenFile(Array.from(new TextEncoder().encode(JSON.stringify(jsonObject))));
  if(creationResponse){
    isDialogVisible.value=false;
    confirmDialogVisible.value=true;
  }
}

</script>

<template>
  <h1>Nuova cantina</h1>
  <form id="newCanteenForm">
    <FloatLabel variant="in">
      <InputText id="canteenName" :required="true" v-model="canteenName"></InputText>
      <label for="canteenName">Nome della cantina</label>
    </FloatLabel>
    <Button label="Crea cantina" v-on:click="changeDialogVisibility()"></Button>
  </form>
  <RouterLink class="btn" to="/"><Button label="Annulla e ritorna alla pagina principale"></Button></RouterLink>
  <Dialog :modal="true" :visible="isDialogVisible" :closable="false"><div><h1>Creazione della cantina '{{ canteenName }}' in corso...</h1><ProgressSpinner></ProgressSpinner></div></Dialog>
  <Dialog :modal="true" :visible="confirmDialogVisible" :closable="false"><div><h1>Cantina '{{ canteenName }}' creata con successo!</h1><RouterLink class="btn" to="/canteen"><Button label="Apri cantina"></Button></RouterLink></div></Dialog>

</template>

<style scoped>
#newCanteenForm{
  display: flex;
  flex-direction: column;
  align-items: center;
}

.result {
  height: 20px;
  line-height: 20px;
  margin: 1.5rem auto;
}

.input-box .btn {
  width: 60px;
  height: 30px;
  line-height: 30px;
  border-radius: 3px;
  border: none;
  margin: 0 0 0 20px;
  padding: 0 8px;
  cursor: pointer;
}

.input-box .btn:hover {
  background-image: linear-gradient(to top, #cfd9df 0%, #e2ebf0 100%);
  color: #333333;
}

.input-box .input {
  border: none;
  border-radius: 3px;
  outline: none;
  height: 30px;
  line-height: 30px;
  padding: 0 10px;
  background-color: rgba(240, 240, 240, 1);
  -webkit-font-smoothing: antialiased;
}

.input-box .input:hover {
  border: none;
  background-color: rgba(255, 255, 255, 1);
}

.input-box .input:focus {
  border: none;
  background-color: rgba(255, 255, 255, 1);
}
</style>
