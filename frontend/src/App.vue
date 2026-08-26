<script lang="ts" setup>
  import {ThemeModeUtils} from "./utils/theme-mode.utils";
  import {LanguageType} from "./types/language.type";
  import {useLanguage} from "./utils/language.utils";

  document.addEventListener("DOMContentLoaded", () => {
    const themePreference=localStorage.getItem('themeMode');
    if(themePreference===null){
      ThemeModeUtils.setTheme("system");
    }
    else{
      ThemeModeUtils.setTheme(themePreference as 'system'|'dark'|'light');
    }
    const {setLanguage}=useLanguage();
    const languagePreference=localStorage.getItem('language');
    setLanguage(languagePreference ? languagePreference as LanguageType : 'system');
  }, {once: true});
</script>

<template class="flex-container">
  <div id="logo" alt="Kanteen logo"></div>
  <router-view></router-view>
</template>

<style>
.flex-container{
  display: flex;
  flex-direction: column;
  align-items: center;
}
#logo {
  display: flex;
  flex-direction: column;
  align-items: center;
  align-content: center;
  align-self: center;
  justify-content: center;
  width: 100%;
  height: 30%;
  background-image: url("./assets/images/logo.png");
  background-repeat: no-repeat;
  background-size: 50%;
  background-position: center;
}
</style>
