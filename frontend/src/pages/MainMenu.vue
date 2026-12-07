<script lang="ts" setup>
import {computed, onBeforeMount, ref, Ref} from 'vue'
import {CheckCanteenFile} from '../../bindings/kanteen/appservice'
import {Button, Dialog, Select, SelectChangeEvent} from 'primevue';
import {ThemeModeUtils} from "../utils/theme-mode.utils";
import {useI18n} from "vue-i18n";
import {LanguageUtils} from "../utils/language.utils";
import {LanguageType} from "../types/language.type";
const { t, locale } = useI18n();
new LanguageUtils(locale);
LanguageUtils.initLanguage();
let isCanteenFilePresent:Ref<boolean, boolean>=ref<boolean>(false);

let isSettingOpen:Ref<boolean, boolean>=ref<boolean>(false);

onBeforeMount(async ()=>{
  isCanteenFilePresent.value = await CheckCanteenFile();
})
const selectedTheme = ref(ThemeModeUtils.getTheme());
const selectedLanguage = ref(LanguageUtils.getLanguage());
const appTheme=computed(()=>
  [
    {value:'system',label:t('settings.systemTheme')},
    {value:'dark',label:t('settings.darkTheme')},
    {value:'light',label:t('settings.lightTheme')},
  ]
)

const appLanguage=[
  {value:'it',label:"Italiano"},
  {value:'en',label:"English"},
]


function setAppTheme(theme:string){
  ThemeModeUtils.setTheme(theme as "system" | "dark" | "light");
  selectedTheme.value=theme as "system" | "dark" | "light";
}

function setAppLanguage(language:string){
  LanguageUtils.setLanguage(language as LanguageType);
  selectedLanguage.value=language as LanguageType;
}

</script>

<template>
  <main>
    <div id="menuHeader">
    </div>
    <Button class="settings" icon="pi pi-cog" v-on:click="isSettingOpen=true" rounded>

    </Button>
    <div v-if="isCanteenFilePresent">
      <h2>{{ t('canteen.available') }}</h2>
      <RouterLink to="/canteen-detail"><Button :label="t('canteen.open')"></Button></RouterLink>
    </div>
    <div v-else>
      <h2>{{t('canteen.unavailable')}}</h2>
      <RouterLink to="/new-canteen"><Button :label="t('canteen.create')"></Button></RouterLink>
    </div>
  </main>
  <Dialog :visible="isSettingOpen" :closable=false v-on:close="isSettingOpen=false">
    <div class="settingsModal">
      <label>{{t('settings.theme')}}</label>
      <Select :default-value="selectedTheme" v-on:change="(event:SelectChangeEvent)=>setAppTheme(event.value)" :v-model="selectedTheme" :options="appTheme" option-label="label" option-value="value" :unselectable="true"></Select>
      <label>{{t('settings.language')}}</label>
      <Select :default-value="selectedLanguage" v-on:change="(event:SelectChangeEvent)=>setAppLanguage(event.value)" :v-model="selectedLanguage" :options="appLanguage" option-label="label" option-value="value" :unselectable="true"></Select>
    </div>
    <Button :label="t('settings.close')" v-on:click="isSettingOpen=false"></Button>
  </Dialog>
</template>

<style scoped>
.result {
  height: 20px;
  line-height: 20px;
  margin: 1.5rem auto;
}

.settings {
  position: absolute;
  top:10%;
  right: 10%;
}

.settingsModal {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 5%;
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
