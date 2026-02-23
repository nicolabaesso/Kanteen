<script lang="ts" setup>
import MainMenu from './components/MainMenu.vue';
import CreateCanteen from './components/CreateCanteen.vue';


import { createMemoryHistory, createRouter } from 'vue-router'


const routes = [
  { path: '/', component: MainMenu },
  { path: '/new-canteen', component: CreateCanteen },
]

const router = createRouter({
  history: createMemoryHistory(),
  routes,
})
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
