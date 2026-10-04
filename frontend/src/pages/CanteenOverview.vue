<script lang="ts" setup>
import { onBeforeMount, ref, Ref } from 'vue';
import {DeleteWine, ReadCanteenFile} from '../../wailsjs/go/main/App'
import { Button, Column, DataTable, Dialog, ProgressSpinner, Rating, Tag, ToggleSwitch } from 'primevue';
import { Canteen } from '../types/canteen.type';
import { Wine, WineTypes } from '../types/wine.type';
import { useWineEditStore } from '../stores/WineStore';
import {useI18n} from "vue-i18n";
import FlexibleRating from '../components/FlexibleRating.vue';
const { t } = useI18n();
const wineEditStore = useWineEditStore();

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

function getWineType(wineType:WineTypes){
  if(wineType==='RED'){
    return t('wineInfo.red');
  }
  else if(wineType==='WHITE'){
    return t('wineInfo.white');
  }
  else{
    return t('wineInfo.rose');
  }
}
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
      <h2>{{t('canteen.winesAvailable')}}</h2>
      <DataTable :value="canteenInfo.wines">
        <Column field="name" :header="t('wineInfo.name')"></Column>
        <Column field="type" :header="t('wineInfo.type')">
          <template #body="slotProps">
            <Tag :value="getWineType(slotProps.data.type)" :style="getTagStyle(slotProps.data.type)"></Tag>
          </template>
        </Column>
        <Column field="year" :header="t('wineInfo.year')"></Column>
        <Column field="ranking" :header="t('wineInfo.ranking')">
          <template #body="slotProps">
            <FlexibleRating :modelValue="slotProps.data.ranking" readonly></FlexibleRating>
          </template>
        </Column>
        <Column field="available" :header="t('wineInfo.available')">
          <template #body="slotProps">
            <ToggleSwitch :default-value="slotProps.data.available" readonly />
          </template>
        </Column>
        <Column field="quantity" :header="t('wineInfo.quantity')"></Column>
        <Column>
          <template #body="slotProps">
            <RouterLink to="/edit-wine">
              <Button icon="pi pi-pencil" rounded v-on:click="wineEditStore.wineToEdit = slotProps.data">
              </Button>
            </RouterLink>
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
      <p>{{t('canteen.winesNotAvailable')}}</p>
    </div>
    <RouterLink to="/add-wine"><Button :label="t('canteen.addWine')" rounded></Button></RouterLink>
    <RouterLink to="/"><Button :label="t('canteen.closeCanteen')" rounded></Button></RouterLink>
  </div>
  <Dialog :visible="isWineAboutToGetDeleted" :modal="true" :closable="false">
    <div style="display: flex; flex-direction: column;">
      <h1>{{t('deleteCanteen.warning')}}</h1>
      <h2>{{ t('deleteCanteen.continue') }}</h2>
      <Button severity="danger" v-on:click="deleteWine()">{{t('deleteCanteen.deleteWine')}}</Button>
      <Button v-on:click="abortDeletion()">{{t('deleteCanteen.abort')}}</Button>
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