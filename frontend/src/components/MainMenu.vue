<script lang="ts" setup>
import {onBeforeMount, ref, Ref} from 'vue'
import {CheckCanteenFile} from '../../wailsjs/go/main/App'
import { Button } from 'primevue';

let isCanteenFilePresent:Ref<boolean, boolean>=ref<boolean>(false);

onBeforeMount(async ()=>{
  isCanteenFilePresent.value = await CheckCanteenFile();
  //document.documentElement.classList.toggle('dark-mode');
})

</script>

<template>
  <main>
    <div id="menuHeader">
    </div>
    <div v-if="isCanteenFilePresent">
      <h2>Cantina disponibile!</h2>
      <RouterLink to="/canteen-detail"><Button label="Apri cantina"></Button></RouterLink>
    </div>
    <div v-else>
      <h2>Nessuna cantina disponibile!</h2>
      <RouterLink to="/new-canteen"><Button label="Crea cantina"></Button></RouterLink>
    </div>
  </main>
</template>

<style scoped>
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
