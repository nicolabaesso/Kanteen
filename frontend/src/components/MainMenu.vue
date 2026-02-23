<script lang="ts" setup>
import {onBeforeMount} from 'vue'
import {CheckCanteenFile} from '../../wailsjs/go/main/App'

let isCanteenFilePresent: boolean = false;

onBeforeMount(async ()=>{
  isCanteenFilePresent = await CheckCanteenFile();
})

const goToCanteen = ()=>{
  console.log('Move to create canteen component');
}

</script>

<template>
  <main>
    <div id="menuHeader">
      <h1>Kanteen</h1>
    </div>
    <div v-if="isCanteenFilePresent">
      <h2>Cantina disponibile!</h2>
    </div>
    <div v-else>
      <h2>Nessuna cantina disponibile!</h2>
      <button class="btn" v-on:click="goToCanteen()"><RouterLink class="btn" to="/new-canteen">Crea cantina</RouterLink></button>
      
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
