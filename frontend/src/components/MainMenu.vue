<script lang="ts" setup>
import {reactive} from 'vue'
import {Greet, CheckCanteenFile} from '../../wailsjs/go/main/App'

let isCanteenFilePresent: boolean = false;

const data = reactive({
  name: "",
  resultText: "Please enter your name below 👇",
})

function greet() {
  
  Greet(data.name).then(result => {
    data.resultText = result
  });
  CheckCanteenFile().then(result => {
    isCanteenFilePresent=result
  })
}

</script>

<template>
  <main>
    <div id="menuHeader">
      <h1>Kanteen</h1>
    </div>
    <div id="selection">
      <p>WIP</p>
    </div>
    <div id="result" class="result">{{ data.resultText }}</div>
    <div id="input" class="input-box">
      <input id="name" v-model="data.name" autocomplete="off" class="input" type="text"/>
      <button class="btn" @click="greet">Greet</button>
    </div>
    <div v-if="isCanteenFilePresent">
      <h2>Cantina disponibile!</h2>
    </div>
    <div v-else>
      <h2>Nessuna cantina disponibile!</h2>
      <button class="btn">Crea cantina</button>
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
