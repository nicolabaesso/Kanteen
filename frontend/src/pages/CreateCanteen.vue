<script lang="ts" setup>
import { Button, InputText, FloatLabel, Dialog, ProgressSpinner } from 'primevue';
import { Ref, ref } from 'vue';
import { CreateNewCanteenFile } from '../../wailsjs/go/main/App'
import {useI18n} from "vue-i18n";
const { t } = useI18n();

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
  <h1>{{ t('createCanteen.newCanteen') }}</h1>
  <form id="newCanteenForm">
    <FloatLabel variant="in">
      <InputText id="canteenName" :required="true" v-model="canteenName"></InputText>
      <label for="canteenName">{{t('createCanteen.canteenName')}}</label>
    </FloatLabel>
    <Button :label="t('createCanteen.createCanteen')" v-on:click="changeDialogVisibility()"></Button>
  </form>
  <RouterLink class="btn" to="/"><Button :label="t('createCanteen.abortAndBackToMainMenu')"></Button></RouterLink>
  <Dialog :modal="true" :visible="isDialogVisible" :closable="false"><div><h1>{{t('createCanteen.creationInProgress',{canteenName:canteenName})}} </h1><ProgressSpinner></ProgressSpinner></div></Dialog>
  <Dialog :modal="true" :visible="confirmDialogVisible" :closable="false"><div><h1>{{t('createCanteen.creationSuccess',{canteenName:canteenName})}}</h1>
  <RouterLink class="btn" to="/canteen-detail"><Button :label="t('createCanteen.openCanteen')"></Button></RouterLink></div></Dialog>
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
